// MeasuredPopover - Uses a layout effect to position a small accessible help panel.
import { useId, useLayoutEffect, useRef, useState } from "react";
import { FiHelpCircle } from "react-icons/fi";
import styles from "./styles.module.css";

const MeasuredPopover = () => {
    const triggerRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const popoverId = useId();

    // Measure before paint so the panel appears beside the trigger instead of jumping into place.
    useLayoutEffect(() => {
        if (!open || !triggerRef.current) return undefined;

        const measure = () => {
            const bounds = triggerRef.current.getBoundingClientRect();
            const panelWidth = Math.min(280, window.innerWidth - 32);
            setPosition({
                top: bounds.bottom + 10,
                left: Math.min(bounds.left, window.innerWidth - panelWidth - 16),
            });
        };

        measure();
        window.addEventListener("resize", measure);
        window.addEventListener("scroll", measure, true);

        return () => {
            window.removeEventListener("resize", measure);
            window.removeEventListener("scroll", measure, true);
        };
    }, [open]);

    return (
        <div className={styles.root}>
            <button
                ref={triggerRef}
                type="button"
                className={styles.trigger}
                aria-label="What does measured positioning mean?"
                aria-expanded={open}
                aria-controls={popoverId}
                onClick={() => setOpen((value) => !value)}
                onKeyDown={(event) => {
                    if (event.key === "Escape") setOpen(false);
                }}
            >
                <FiHelpCircle aria-hidden="true" />
                <span>Measured help</span>
            </button>
            {open && (
                <div
                    id={popoverId}
                    className={styles.popover}
                    role="region"
                    aria-label="Measured positioning explanation"
                    style={{ top: position.top, left: position.left }}
                >
                    <strong>Measured before paint</strong>
                    <p>
                        <code>useLayoutEffect</code> reads the trigger's bounds and places this panel
                        beside it. The effect cleans up its resize and scroll subscriptions.
                    </p>
                </div>
            )}
        </div>
    );
};

export default MeasuredPopover;
