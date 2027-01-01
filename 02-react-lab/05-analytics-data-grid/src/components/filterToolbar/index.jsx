// index.jsx - keeps query filters, refresh actions, and the deferred search input together.
import { FiDownload, FiRefreshCw, FiSearch, FiSliders, FiBarChart2, FiAlertTriangle } from "react-icons/fi";
import styles from "./styles.module.css";

const FilterToolbar = ({ values, onChange, onReset, onExport, onRefresh, onSimulateError, chartOpen, onToggleChart, isFetching }) => (
    <section className={styles.toolbar} aria-label="Filter analytics records">
        <label className={styles.search}>
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search records</span>
            <input type="search" value={values.search} onChange={(event) => onChange("search", event.target.value)} placeholder="Search campaigns or IDs" />
        </label>
        <label className={styles.field}>
            <span>Category</span>
            <select value={values.category} onChange={(event) => onChange("category", event.target.value)}>
                <option value="all">All categories</option>
                <option>Acquisition</option><option>Engagement</option><option>Revenue</option><option>Retention</option>
            </select>
        </label>
        <label className={styles.field}>
            <span>Status</span>
            <select value={values.status} onChange={(event) => onChange("status", event.target.value)}>
                <option value="all">All statuses</option><option>Healthy</option><option>Watch</option><option>At risk</option>
            </select>
        </label>
        <label className={styles.field}>
            <span>From</span>
            <input type="date" value={values.from} onChange={(event) => onChange("from", event.target.value)} />
        </label>
        <label className={styles.field}>
            <span>To</span>
            <input type="date" value={values.to} onChange={(event) => onChange("to", event.target.value)} />
        </label>
        <div className={styles.actions}>
            <button className={styles.iconButton} type="button" onClick={onReset}><FiSliders /> Reset</button>
            <button className={styles.iconButton} type="button" onClick={onExport}><FiDownload /> Export CSV</button>
            <button className={styles.iconButton} type="button" onClick={onRefresh} disabled={isFetching}><FiRefreshCw /> Refresh</button>
            <button className={styles.iconButton} type="button" onClick={onSimulateError}><FiAlertTriangle /> Test error</button>
            <button className={styles.chartButton} type="button" aria-expanded={chartOpen} onClick={onToggleChart}><FiBarChart2 /> {chartOpen ? "Hide charts" : "Open charts"}</button>
        </div>
    </section>
);

export default FilterToolbar;
