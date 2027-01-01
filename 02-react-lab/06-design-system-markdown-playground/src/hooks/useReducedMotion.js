// useReducedMotion.js - Tracks the browser's reduced-motion media preference.
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange) => {
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener("change", onChange);

    return () => mediaQuery.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(query).matches;
const getServerSnapshot = () => false;

const useReducedMotion = () =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export default useReducedMotion;
