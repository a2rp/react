// useDebounce.js - delays fast-changing values and clears its timer on cleanup.
import { useDebugValue, useEffect, useState } from "react";

export const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => setDebouncedValue(value), delay);
        return () => window.clearTimeout(timeoutId);
    }, [delay, value]);

    useDebugValue(debouncedValue);
    return debouncedValue;
};
