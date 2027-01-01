// httpService.test.js - checks successful, empty, failed, retried, and cancelled requests.
import assert from "node:assert/strict";
import test from "node:test";
import { requestJson } from "./httpService.js";

const jsonResponse = (body, ok = true, status = 200) => ({
    ok,
    status,
    json: async () => body,
});

test("requestJson returns parsed JSON from a successful response", async () => {
    const data = await requestJson("/forecast", undefined, async () => jsonResponse({ temperature: 18 }));
    assert.deepEqual(data, { temperature: 18 });
});

test("requestJson keeps an empty JSON response empty", async () => {
    const data = await requestJson("/places", undefined, async () => jsonResponse({ results: [] }));
    assert.deepEqual(data.results, []);
});

test("requestJson reports an HTTP failure", async () => {
    await assert.rejects(
        requestJson("/rates", undefined, async () => jsonResponse({}, false, 503)),
        /status 503/,
    );
});

test("a failed request can be retried and then succeed", async () => {
    let attempts = 0;
    const fetcher = async () => {
        attempts += 1;
        if (attempts === 1) return jsonResponse({}, false, 503);
        return jsonResponse({ rate: 0.92 });
    };

    await assert.rejects(requestJson("/rates", undefined, fetcher), /status 503/);
    assert.deepEqual(await requestJson("/rates", undefined, fetcher), { rate: 0.92 });
    assert.equal(attempts, 2);
});

test("requestJson passes abort signals to the fetcher", async () => {
    const controller = new AbortController();
    let receivedSignal;
    const fetcher = async (_url, options) => {
        receivedSignal = options.signal;
        return jsonResponse({ ok: true });
    };

    await requestJson("/forecast", controller.signal, fetcher);
    assert.equal(receivedSignal, controller.signal);
});

test("an aborted request rejects with AbortError", async () => {
    const controller = new AbortController();
    const fetcher = (_url, { signal }) => new Promise((_resolve, reject) => {
        signal.addEventListener("abort", () => {
            const error = new Error("Request was cancelled.");
            error.name = "AbortError";
            reject(error);
        }, { once: true });
    });
    const pendingRequest = requestJson("/forecast", controller.signal, fetcher);
    controller.abort();

    await assert.rejects(pendingRequest, (error) => error.name === "AbortError");
});
