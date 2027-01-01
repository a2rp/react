// index.jsx - renders sortable records, pagination controls, and accessible row actions.
import { FiArrowDown, FiArrowUp, FiEye, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./styles.module.css";

const columns = [
    { key: "date", label: "Date" }, { key: "campaign", label: "Campaign" },
    { key: "category", label: "Category" }, { key: "sessions", label: "Sessions" },
    { key: "conversions", label: "Conversions" }, { key: "conversionRate", label: "Conv. rate" },
    { key: "revenue", label: "Revenue" }, { key: "status", label: "Status" },
];
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-US");

const GridPagination = ({ page, pageCount, onPage }) => <div className={styles.pagination}>
    <span>Page {page} of {pageCount}</span>
    <div><button type="button" onClick={() => onPage(page - 1)} disabled={page <= 1} aria-label="Previous page"><FiChevronLeft /></button><button type="button" onClick={() => onPage(page + 1)} disabled={page >= pageCount} aria-label="Next page"><FiChevronRight /></button></div>
</div>;

const DataGrid = ({ data, page, pageSize, sortBy, sortDirection, onSort, onPage, onPageSize, onOpenRecord, isFetching }) => {
    const pageCount = Math.max(1, Math.ceil(data.total / pageSize));
    return (
        <section className={`${styles.panel} ${isFetching ? styles.fetching : ""}`} aria-label="Analytics records">
            <div className={styles.tableHeader}>
                <div><h2>Performance records</h2><p>{number.format(data.total)} matching records</p></div>
                <label>Rows per page <select value={pageSize} onChange={(event) => onPageSize(Number(event.target.value))}><option value="8">8</option><option value="16">16</option><option value="32">32</option></select></label>
            </div>
            {data.rows.length ? <div className={styles.scrollArea}>
                <table>
                    <thead><tr>{columns.map((column) => <th key={column.key} scope="col" aria-sort={sortBy === column.key ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}><button type="button" onClick={() => onSort(column.key)} aria-label={`Sort by ${column.label}`}>{column.label}{sortBy === column.key && (sortDirection === "asc" ? <FiArrowUp /> : <FiArrowDown />)}</button></th>)}<th scope="col"><span className="sr-only">Record details</span></th></tr></thead>
                    <tbody>{data.rows.map((record) => <tr key={record.id}>
                        <td className={styles.date}>{record.date.slice(5)}</td>
                        <td><strong>{record.campaign}</strong><small>{record.id}</small></td>
                        <td>{record.category}</td><td>{number.format(record.sessions)}</td><td>{number.format(record.conversions)}</td>
                        <td>{record.conversionRate.toFixed(1)}%</td><td>{currency.format(record.revenue)}</td>
                        <td><span className={`${styles.status} ${styles[record.status.toLowerCase().replace(" ", "-")]}`}>{record.status}</span></td>
                        <td><button className={styles.viewButton} type="button" aria-label={`View ${record.id} details`} data-title="View details" onClick={() => onOpenRecord(record.id)}><FiEye /></button></td>
                    </tr>)}</tbody>
                </table>
            </div> : <div className={styles.empty}><span>No records match these filters.</span><small>Clear a filter or broaden your date range to see more results.</small></div>}
            <DataGrid.Pagination page={page} pageCount={pageCount} onPage={onPage} />
        </section>
    );
};

// The root owns table data; consumers can compose its exposed pagination part when needed.
DataGrid.Pagination = GridPagination;

export default DataGrid;
