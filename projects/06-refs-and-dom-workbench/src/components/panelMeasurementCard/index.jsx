/**
 * File: src/components/panelMeasurementCard/index.jsx
 * Purpose: Measure a real panel through a callback ref and keep its displayed dimensions in state.
 */
import { useCallback, useEffect, useState } from "react";
import { FiMaximize2, FiRefreshCw } from "react-icons/fi";
import styles from "./styles.module.css";

const PanelMeasurementCard = () => {
    const [panelNode, setPanelNode] = useState(null);
    const [dimensions, setDimensions] = useState({ height: 0, width: 0 });
    const [roomy, setRoomy] = useState(false);

    // A stable callback ref stores the measured panel node when React attaches it.
    const attachMeasuredPanel = useCallback((node) => {
        setPanelNode(node);
    }, []);

    useEffect(() => {
        if (!panelNode) {
            return undefined;
        }

        const updateDimensions = () => {
            const panelRect = panelNode.getBoundingClientRect();

            setDimensions({
                height: Math.round(panelRect.height),
                width: Math.round(panelRect.width),
            });
        };

        updateDimensions();

        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(updateDimensions);

            observer.observe(panelNode);

            return () => observer.disconnect();
        }

        window.addEventListener("resize", updateDimensions);

        return () => window.removeEventListener("resize", updateDimensions);
    }, [panelNode]);

    return (
        <article className={styles.card}>
            <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>
                    <FiMaximize2 aria-hidden="true" />
                </span>
                <span className={styles.cardTitleGroup}>
                    <strong>Panel measurement</strong>
                    <small>Callback ref + ResizeObserver</small>
                </span>
            </div>

            <div
                className={`${styles.measureTarget} ${roomy ? styles.measureTargetRoomy : ""}`}
                ref={attachMeasuredPanel}
            >
                <span className={styles.targetLabel}>MEASURED DOM ELEMENT</span>
                <strong>Preview panel</strong>
                <span>Change its spacing and watch the size readout.</span>
            </div>

            <div className={styles.measureFooter}>
                <div className={styles.dimensionGroup} aria-label="Panel dimensions">
                    <div>
                        <span>Width</span>
                        <strong>{dimensions.width}<small> px</small></strong>
                    </div>
                    <div>
                        <span>Height</span>
                        <strong>{dimensions.height}<small> px</small></strong>
                    </div>
                </div>
                <button
                    aria-pressed={roomy}
                    className={styles.secondaryButton}
                    onClick={() => setRoomy((isRoomy) => !isRoomy)}
                    type="button"
                >
                    <FiRefreshCw aria-hidden="true" />
                    {roomy ? "Use compact spacing" : "Change spacing"}
                </button>
            </div>

            <p className={styles.cardNote}>
                The callback ref captures the node. ResizeObserver reads it when the panel changes.
            </p>
        </article>
    );
};

export default PanelMeasurementCard;
