// DemoPlayer - Shows controlled media state plus a small imperative ref API.
import { useImperativeHandle, useId, useState } from "react";
import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";
import styles from "./styles.module.css";

const DemoPlayer = ({ ref }) => {
    const [playing, setPlaying] = useState(false);
    const statusId = useId();

    // Expose only the controls that a parent component needs for this demo.
    useImperativeHandle(ref, () => ({
        play: () => setPlaying(true),
        pause: () => setPlaying(false),
        reset: () => setPlaying(false),
    }), []);

    return (
        <div className={styles.player}>
            <span className={styles.disc} aria-hidden="true">{playing ? "Ⅱ" : "♪"}</span>
            <div className={styles.details}>
                <strong>Focus session</strong>
                <span id={statusId} aria-live="polite">{playing ? "Playing preview" : "Paused"}</span>
            </div>
            <div className={styles.controls}>
                <button type="button" aria-label={playing ? "Pause preview" : "Play preview"} onClick={() => setPlaying((value) => !value)}>
                    {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                </button>
                <button type="button" aria-label="Reset preview" onClick={() => setPlaying(false)}>
                    <FiRotateCcw aria-hidden="true" />
                </button>
            </div>
        </div>
    );
};

export default DemoPlayer;
