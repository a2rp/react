// useLocalStorage.js - safely initializes and persists browser-local values.
import { useDebugValue, useEffect, useState } from "react";

const readStoredValue = (key, initialValue, validate) => {
    try {
        const stored = window.localStorage.getItem(key);
        if (stored === null) return initialValue;
        const parsed = JSON.parse(stored);
        return validate(parsed) ? parsed : initialValue;
    } catch {
        return initialValue;
    }
};

export const useLocalStorage = (key, initialValue, validate = () => true) => {
    const [value, setValue] = useState(() => readStoredValue(key, initialValue, validate));

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Keep the in-memory state usable when browser storage is blocked or full.
        }
    }, [key, value]);

    useDebugValue(`${key}: ${Array.isArray(value) ? value.length : "saved"}`);
    return [value, setValue];
};
