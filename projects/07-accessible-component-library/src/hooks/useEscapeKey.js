/**
 * File: useEscapeKey.js
 * Purpose: Run a supplied close action when Escape is pressed while a layer is open.
 */
import { useEffect } from "react";

const useEscapeKey = (isActive, onEscape) => {
    useEffect(() => {
        if (!isActive) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onEscape();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isActive, onEscape]);
};

export default useEscapeKey;
