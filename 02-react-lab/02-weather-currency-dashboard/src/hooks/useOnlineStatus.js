// useOnlineStatus.js - subscribes to the browser's online and offline events.
import { useDebugValue, useSyncExternalStore } from "react";

const subscribe = (onChange) => {
    window.addEventListener("online", onChange);
    window.addEventListener("offline", onChange);
    return () => {
        window.removeEventListener("online", onChange);
        window.removeEventListener("offline", onChange);
    };
};

const getSnapshot = () => navigator.onLine;

export const useOnlineStatus = () => {
    const isOnline = useSyncExternalStore(subscribe, getSnapshot, () => true);
    useDebugValue(isOnline ? "Online" : "Offline");
    return isOnline;
};
