// useStatusFeed.js owns sample-feed requests, cancellation, and their visible states.
import { useEffect, useState } from "react";

const initialRequest = { status: "loading", data: null, error: "" };

const useStatusFeed = () => {
    const [requestKey, setRequestKey] = useState(0);
    const [requestCancelled, setRequestCancelled] = useState(false);
    const [request, setRequest] = useState(initialRequest);

    useEffect(() => {
        if (requestCancelled) {
            return undefined;
        }

        const controller = new AbortController();
        let active = true;
        const timerId = window.setTimeout(async () => {
            try {
                const response = await fetch("/status-feed.json", { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Status feed returned ${response.status}`);
                }

                const data = await response.json();
                if (active) {
                    setRequest({ status: "success", data, error: "" });
                }
            } catch (error) {
                if (error.name !== "AbortError" && active) {
                    setRequest({
                        status: "error",
                        data: null,
                        error: error.message || "Could not load the sample feed.",
                    });
                }
            }
        }, 650);

        return () => {
            active = false;
            window.clearTimeout(timerId);
            controller.abort();
        };
    }, [requestCancelled, requestKey]);

    function cancelRequest() {
        setRequestCancelled(true);
    }

    function retryRequest() {
        setRequest(initialRequest);
        setRequestCancelled(false);
        setRequestKey((key) => key + 1);
    }

    return { request, requestCancelled, cancelRequest, retryRequest };
};

export default useStatusFeed;
