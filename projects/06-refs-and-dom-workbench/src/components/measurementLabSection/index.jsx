/**
 * File: src/components/measurementLabSection/index.jsx
 * Purpose: Group the panel measurement and file-picker examples under one section.
 */
import { FiMaximize2 } from "react-icons/fi";
import FileAttachmentCard from "../fileAttachmentCard/index.jsx";
import PanelMeasurementCard from "../panelMeasurementCard/index.jsx";
import SectionHeading from "../sectionHeading/index.jsx";
import styles from "./styles.module.css";

const MeasurementLabSection = () => {
    return (
        <section
            aria-labelledby="measure-lab-title"
            className={styles.section}
            id="measure-lab"
        >
            <SectionHeading
                description="Refs can also give browser APIs the exact element they need. Try a measured panel and a local file picker."
                icon={<FiMaximize2 />}
                id="measure-lab-title"
                label="02 · Work with browser elements"
                title="Measure a panel and attach a file"
            />
            <div className={styles.cardGrid}>
                <PanelMeasurementCard />
                <FileAttachmentCard />
            </div>
        </section>
    );
};

export default MeasurementLabSection;
