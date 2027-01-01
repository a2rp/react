// currencyService.test.js - checks reference-rate mapping and conversion math.
import assert from "node:assert/strict";
import test from "node:test";
import { buildRateUrl, convertAmount, formatCurrency, normalizeRate } from "./currencyService.js";

test("rate URL requests the selected base and quote currencies", () => {
    const url = new URL(buildRateUrl("USD", "INR"));
    assert.equal(url.searchParams.get("base"), "USD");
    assert.equal(url.searchParams.get("quotes"), "INR");
});

test("rate mapping selects the matching quote and rejects missing data", () => {
    const result = normalizeRate([{ base: "USD", quote: "INR", rate: 83.2, date: "2026-12-31" }], "USD", "INR");
    assert.equal(result.value, 83.2);
    assert.equal(result.date, "2026-12-31");
    assert.throws(() => normalizeRate([], "USD", "INR"), /not available/);
});

test("conversion and currency formatting handle valid values", () => {
    assert.equal(convertAmount("10", 83.2), 832);
    assert.equal(convertAmount("bad", 83.2), null);
    assert.match(formatCurrency(832, "INR"), /832/);
});
