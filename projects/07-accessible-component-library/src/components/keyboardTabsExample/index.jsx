/**
 * File: index.jsx
 * Purpose: Demonstrate an accessible tab set with roving focus and arrow-key navigation.
 */
import { useRef, useState } from "react";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const tabItems = [
    { id: "overview", label: "Overview", content: "The overview panel keeps the current task and its next step together." },
    { id: "activity", label: "Activity", content: "The activity panel can show the recent actions for this workspace." },
    { id: "settings", label: "Settings", content: "The settings panel groups choices that change this workspace." },
];

const KeyboardTabsExample = () => {
    const [activeTab, setActiveTab] = useState(0);
    const tabRefs = useRef([]);
    const { recordInteraction } = useLibrary();

    const selectTab = (nextIndex, shouldFocus = false) => {
        setActiveTab(nextIndex);
        recordInteraction();

        if (shouldFocus) {
            tabRefs.current[nextIndex]?.focus();
        }
    };

    const handleKeyDown = (event, currentIndex) => {
        const keyTargets = {
            ArrowRight: (currentIndex + 1) % tabItems.length,
            ArrowLeft: (currentIndex - 1 + tabItems.length) % tabItems.length,
            Home: 0,
            End: tabItems.length - 1,
        };
        const nextIndex = keyTargets[event.key];

        if (nextIndex === undefined) {
            return;
        }

        event.preventDefault();
        selectTab(nextIndex, true);
    };

    return (
        <div className={styles.example}>
            <div className={styles.tabList} role="tablist" aria-label="Workspace panels">
                {tabItems.map((tab, index) => (
                    <button
                        key={tab.id}
                        ref={(element) => { tabRefs.current[index] = element; }}
                        id={`tab-${tab.id}`}
                        className={index === activeTab ? styles.active : ""}
                        type="button"
                        role="tab"
                        aria-selected={index === activeTab}
                        aria-controls={`panel-${tab.id}`}
                        tabIndex={index === activeTab ? 0 : -1}
                        onClick={() => selectTab(index)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            {tabItems.map((tab, index) => (
                index === activeTab && (
                    <div
                        key={tab.id}
                        id={`panel-${tab.id}`}
                        className={styles.panel}
                        role="tabpanel"
                        aria-labelledby={`tab-${tab.id}`}
                        tabIndex={0}
                    >
                        <strong>{tab.label}</strong>
                        <p>{tab.content}</p>
                    </div>
                )
            ))}
            <p className={styles.hint}>Use Left or Right Arrow, Home, or End while focus is on a tab.</p>
        </div>
    );
};

export default KeyboardTabsExample;
