// index.jsx - presents one selected analytics record in an accessible dialog.
import { useEffect } from "react";
import { FiX, FiCalendar, FiActivity, FiDollarSign } from "react-icons/fi";
import styles from "./styles.module.css";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const RecordDetails = ({ record, onClose }) => {
    useEffect(() => {
        const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    if (!record) return null;
    return <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="record-title">
            <div className={styles.header}><div><span>RECORD DETAILS · {record.id}</span><h2 id="record-title">{record.campaign}</h2></div><button type="button" onClick={onClose} aria-label="Close record details"><FiX /></button></div>
            <p className={styles.intro}>A closer look at this sample campaign's performance snapshot.</p>
            <dl className={styles.metrics}>
                <div><dt><FiCalendar /> Date</dt><dd>{record.date}</dd></div>
                <div><dt><FiActivity /> Category and status</dt><dd>{record.category} · {record.status}</dd></div>
                <div><dt>Sessions</dt><dd>{record.sessions.toLocaleString()}</dd></div>
                <div><dt>Conversions</dt><dd>{record.conversions.toLocaleString()} ({record.conversionRate.toFixed(1)}%)</dd></div>
                <div><dt><FiDollarSign /> Revenue</dt><dd>{currency.format(record.revenue)}</dd></div>
            </dl>
            <button className={styles.close} type="button" onClick={onClose}>Done</button>
        </section>
    </div>;
};

export default RecordDetails;
