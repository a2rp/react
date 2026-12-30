// Tracks viewport dimensions without leaving a resize listener behind.
import { useEffect, useState } from "react";

function readViewport() {
    return { width: window.innerWidth, height: window.innerHeight };
}

export function useViewportSize() {
    const [viewport, setViewport] = useState(readViewport);

    useEffect(() => {
        function updateViewport() {
            setViewport(readViewport());
        }

        window.addEventListener("resize", updateViewport);
        return () => window.removeEventListener("resize", updateViewport);
    }, []);

    return viewport;
}
