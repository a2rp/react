/**
 * File: src/components/portalLabSection/index.jsx
 * Purpose: Render an accessible dialog into the separate portal mount point.
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiLayers, FiX } from "react-icons/fi";
import SectionHeading from "../sectionHeading/index.jsx";
import styles from "./styles.module.css";

const PortalLabSection = () => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const triggerRef = useRef(null);
    const closeButtonRef = useRef(null);
    const actionButtonRef = useRef(null);

    useEffect(() => {
        if (!dialogOpen) {
            return undefined;
        }

        const triggerButton = triggerRef.current;
        const handleDialogKeys = (event) => {
            if (event.key === "Escape") {
                setDialogOpen(false);
                return;
            }

            if (event.key === "Tab") {
                const firstButton = closeButtonRef.current;
                const lastButton = actionButtonRef.current;

                if (event.shiftKey && document.activeElement === firstButton) {
                    event.preventDefault();
                    lastButton?.focus();
                } else if (!event.shiftKey && document.activeElement === lastButton) {
                    event.preventDefault();
                    firstButton?.focus();
                }
            }
        };

        document.addEventListener("keydown", handleDialogKeys);
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", handleDialogKeys);
            triggerButton?.focus();
        };
    }, [dialogOpen]);

    const portalTarget = document.getElementById("portal-root");
    const dialog = dialogOpen && portalTarget
        ? createPortal(
              <div
                  className={styles.backdrop}
                  onMouseDown={(event) => {
                      if (event.target === event.currentTarget) {
                          setDialogOpen(false);
                      }
                  }}
              >
                  <section
                      aria-labelledby="portal-dialog-title"
                      aria-modal="true"
                      className={styles.dialog}
                      role="dialog"
                  >
                      <div className={styles.dialogHeader}>
                          <span className={styles.dialogIcon}>
                              <FiLayers aria-hidden="true" />
                          </span>
                          <button
                              aria-label="Close dialog"
                              className={styles.closeButton}
                              onClick={() => setDialogOpen(false)}
                              ref={closeButtonRef}
                              type="button"
                          >
                              <FiX aria-hidden="true" />
                          </button>
                      </div>
                      <p className={styles.dialogEyebrow}>PORTAL NOTICE</p>
                      <h3 id="portal-dialog-title">This layer lives outside the page layout.</h3>
                      <p className={styles.dialogCopy}>
                          React rendered this dialog into <code>#portal-root</code>. It stays part
                          of the React tree, so its events and state still work normally.
                      </p>
                      <div className={styles.dialogCallout}>
                          <span className={styles.calloutMark} aria-hidden="true">i</span>
                          <p>
                              The portal changes where the element is placed in the DOM. It does
                              not replace React state or event handling.
                          </p>
                      </div>
                      <div className={styles.dialogActions}>
                          <button
                              className={styles.dialogDone}
                              onClick={() => setDialogOpen(false)}
                              ref={actionButtonRef}
                              type="button"
                          >
                              Got it
                          </button>
                      </div>
                  </section>
              </div>,
              portalTarget,
          )
        : null;

    return (
        <section
            aria-labelledby="portal-lab-title"
            className={styles.section}
            id="portal-lab"
        >
            <SectionHeading
                description="Portals place overlays near the document root, away from clipping and stacking contexts inside the page layout."
                icon={<FiLayers />}
                id="portal-lab-title"
                label="04 · Render outside a parent"
                title="Open a portal dialog"
            />

            <div className={styles.portalCard}>
                <div className={styles.portalPreview}>
                    <span className={styles.previewTag}>OVERLAY EXAMPLE</span>
                    <div className={styles.previewPanel}>
                        <div className={styles.previewPanelTop}>
                            <span className={styles.previewDot} />
                            <span className={styles.previewDot} />
                            <span className={styles.previewDot} />
                            <span className={styles.previewBar} />
                        </div>
                        <div className={styles.previewPanelBody}>
                            <span className={styles.previewLineWide} />
                            <span className={styles.previewLineShort} />
                            <span className={styles.previewButton} />
                        </div>
                        <div className={styles.previewDialog}>
                            <span className={styles.previewDialogIcon} />
                            <span className={styles.previewDialogLine} />
                            <span className={styles.previewDialogLineShort} />
                        </div>
                    </div>
                </div>
                <div className={styles.portalCopy}>
                    <span className={styles.portalEyebrow}>createPortal</span>
                    <h3>Keep overlays clear of their container.</h3>
                    <p>
                        Open the sample to see a dialog rendered into the dedicated portal mount
                        point. Close it with Escape, the close control, the action button, or the
                        backdrop.
                    </p>
                    <button
                        className={styles.openButton}
                        onClick={() => setDialogOpen(true)}
                        ref={triggerRef}
                        type="button"
                    >
                        Open portal dialog
                        <FiLayers aria-hidden="true" />
                    </button>
                    <span className={styles.focusNote}>
                        Focus moves into the dialog and returns to this button when it closes.
                    </span>
                </div>
            </div>
            {dialog}
        </section>
    );
};

export default PortalLabSection;
