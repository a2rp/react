/**
 * File: index.jsx
 * Purpose: Demonstrate a portal dialog with Escape, focus placement, focus return, and a small focus loop.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TbX } from "react-icons/tb";
import useEscapeKey from "../../hooks/useEscapeKey.js";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const ConfirmationDialogExample = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [result, setResult] = useState("");
    const triggerRef = useRef(null);
    const dialogRef = useRef(null);
    const { recordInteraction } = useLibrary();

    const closeDialog = useCallback(() => setIsOpen(false), []);

    useEscapeKey(isOpen, closeDialog);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const dialogElement = dialogRef.current;
        const appRoot = document.getElementById("root");
        const rootWasInert = appRoot?.inert ?? false;
        const focusableElements = dialogElement?.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        focusableElements?.[0]?.focus();
        if (appRoot) {
            appRoot.inert = true;
        }

        const returnFocus = () => {
            if (appRoot) {
                appRoot.inert = rootWasInert;
            }
            triggerRef.current?.focus();
        };
        return returnFocus;
    }, [isOpen]);

    const handleDialogKeyDown = (event) => {
        if (event.key !== "Tab") {
            return;
        }

        const focusableElements = dialogRef.current?.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusableElements?.length) {
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    };

    const confirmAction = () => {
        setResult("The sample workspace was archived.");
        recordInteraction();
        closeDialog();
    };

    return (
        <div className={styles.example}>
            <button
                ref={triggerRef}
                type="button"
                className={styles.openButton}
                onClick={() => {
                    setResult("");
                    setIsOpen(true);
                    recordInteraction();
                }}
            >
                Archive sample workspace
            </button>
            {result && <p className={styles.result} role="status">{result}</p>}
            {isOpen && createPortal(
                <div className={styles.backdrop} onMouseDown={(event) => {
                    if (event.target === event.currentTarget) closeDialog();
                }}>
                    <section
                        ref={dialogRef}
                        className={styles.dialog}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="archive-dialog-title"
                        aria-describedby="archive-dialog-description"
                        onKeyDown={handleDialogKeyDown}
                    >
                        <div className={styles.dialogHeading}>
                            <h3 id="archive-dialog-title">Archive this workspace?</h3>
                            <button type="button" className={styles.closeButton} aria-label="Close dialog" onClick={closeDialog}>
                                <TbX aria-hidden="true" />
                            </button>
                        </div>
                        <p id="archive-dialog-description">
                            This example will show how confirmation feedback works. No real workspace data will change.
                        </p>
                        <div className={styles.dialogActions}>
                            <button type="button" className={styles.cancelButton} onClick={closeDialog}>Keep workspace</button>
                            <button type="button" className={styles.confirmButton} onClick={confirmAction}>Archive sample</button>
                        </div>
                    </section>
                </div>,
                document.body,
            )}
            <p className={styles.hint}>Try Escape, Tab, and Shift + Tab while the dialog is open.</p>
        </div>
    );
};

export default ConfirmationDialogExample;
