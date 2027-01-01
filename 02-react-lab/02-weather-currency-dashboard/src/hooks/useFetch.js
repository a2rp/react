// useFetch.js - synchronizes a URL with abortable loading, success, and error state.
import { useCallback, useDebugValue, useEffect, useState } from "react";
import { requestJson } from "../services/httpService.js";

const identity = (value) => value;

export const useFetch = (url, enabled = true, transform = identity) => {
    const [state, setState] = useState({ status: "idle", data: null, error: null });
    const [retryKey, setRetryKey] = useState(0);
    const requestKey = enabled && url ? `${url}#${retryKey}` : null;

    useEffect(() => {
        if (!requestKey) return undefined;

        const controller = new AbortController();
        let active = true;

        const load = async () => {
            try {
                const response = await requestJson(url, controller.signal);
                const data = transform(response);
                if (active) setState({ requestKey, status: "success", data, error: null });
            } catch (error) {
                if (active && error.name !== "AbortError") {
                    setState({ requestKey, status: "error", data: null, error });
                }
            }
        };

        load();

        return () => {
            active = false;
            controller.abort();
        };
    }, [requestKey, transform, url]);

    const retry = useCallback(() => setRetryKey((value) => value + 1), []);
    const currentState = requestKey && state.requestKey === requestKey
        ? state
        : { status: requestKey ? "loading" : "idle", data: null, error: null };
    useDebugValue(`${currentState.status}${url ? `: ${url}` : ""}`);

    return { ...currentState, retry };
};
