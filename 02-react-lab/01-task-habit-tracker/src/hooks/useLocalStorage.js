// useLocalStorage.js - stores a value locally and safely falls back on bad data.
import { useRef, useState } from "react";

const readStoredValue = (key, fallbackValue, validateValue) => {
    try {
        const storedValue = window.localStorage.getItem(key);
        if (storedValue === null) return fallbackValue;
        const parsedValue = JSON.parse(storedValue);
        return validateValue(parsedValue) ? parsedValue : fallbackValue;
    } catch {
        return fallbackValue;
    }
};

const useLocalStorage = (key, fallbackValue, validateValue = () => true) => {
    const [value, setValue] = useState(() => readStoredValue(key, fallbackValue, validateValue));
    const valueRef = useRef(value);

    const updateValue = (nextValue) => {
        const resolvedValue =
            typeof nextValue === "function" ? nextValue(valueRef.current) : nextValue;
        valueRef.current = resolvedValue;

        setValue(resolvedValue);

        try {
            window.localStorage.setItem(key, JSON.stringify(resolvedValue));
        } catch {
            // The UI remains usable when browser storage is disabled or full.
        }
    };

    return [value, updateValue];
};

export default useLocalStorage;
