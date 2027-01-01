// index.jsx - Tracks the browser online signal with a current Effect Event handler.
"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { FiWifi, FiWifiOff } from "react-icons/fi";
import styles from "./styles.module.css";

export const ConnectivityBadge = () => {
    const [online, setOnline] = useState(true);
    const syncStatus = useEffectEvent(() => setOnline(navigator.onLine));

    useEffect(() => {
        const initialCheck = window.setTimeout(syncStatus, 0);
        window.addEventListener("online", syncStatus);
        window.addEventListener("offline", syncStatus);
        return () => {
            window.clearTimeout(initialCheck);
            window.removeEventListener("online", syncStatus);
            window.removeEventListener("offline", syncStatus);
        };
    }, []);

    return <span className={online ? styles.online : styles.offline} role="status">{online ? <FiWifi aria-hidden="true" /> : <FiWifiOff aria-hidden="true" />}{online ? "Connection available" : "Offline: local notes still work"}</span>;
};
