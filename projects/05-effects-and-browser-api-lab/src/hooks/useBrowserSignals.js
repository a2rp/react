// Subscribes to browser signals and releases each listener on cleanup.
import { useEffect, useEffectEvent, useState } from "react";

function getBrowserSnapshot() {
    return {
        online: navigator.onLine,
        visible: document.visibilityState === "visible",
    };
}

export function useBrowserSignals(showNotices, onNotice) {
    const [signals, setSignals] = useState(getBrowserSnapshot);

    const notify = useEffectEvent((message) => {
        if (showNotices) {
            onNotice(message);
        }
    });

    useEffect(() => {
        function updateOnline() {
            const online = navigator.onLine;
            setSignals((current) => ({ ...current, online }));
            notify(online ? "Connection restored" : "Browser is offline");
        }

        function updateVisibility() {
            const visible = document.visibilityState === "visible";
            setSignals((current) => ({ ...current, visible }));
            notify(visible ? "Tab is active again" : "Tab moved to the background");
        }

        window.addEventListener("online", updateOnline);
        window.addEventListener("offline", updateOnline);
        document.addEventListener("visibilitychange", updateVisibility);

        return () => {
            window.removeEventListener("online", updateOnline);
            window.removeEventListener("offline", updateOnline);
            document.removeEventListener("visibilitychange", updateVisibility);
        };
    }, []);

    return signals;
}
