// index.jsx - coordinates URL state, cached sample queries, exports, and the analytics workspace.
import { lazy, Profiler, Suspense, useDeferredValue, useState, useTransition } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FiActivity, FiDollarSign, FiUsers, FiTrendingUp, FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import StatCard from "../../components/statCard";
import FilterToolbar from "../../components/filterToolbar";
import DataGrid from "../../components/dataGrid";
import RecordDetails from "../../components/recordDetails";
import ErrorBoundary from "../../components/errorBoundary";
import QueryActivity from "../../components/QueryActivity";
import { fetchAnalytics, findRecord, getSummary, scheduleNextFailure } from "../../data/analyticsService";
import styles from "./styles.module.css";

const AnalyticsCharts = lazy(() => import("../../components/analyticsCharts"));
const summary = getSummary();
const allowedPageSizes = [8, 16, 32];
const reportGridRender = (id, phase, actualDuration) => {
    if (import.meta.env.DEV) console.debug(`${id} ${phase}: ${actualDuration.toFixed(1)} ms`);
};

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [chartOpen, setChartOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    const values = {
        page: Math.max(1, Number(searchParams.get("page")) || 1),
        pageSize: allowedPageSizes.includes(Number(searchParams.get("size"))) ? Number(searchParams.get("size")) : 8,
        sortBy: searchParams.get("sort") || "date",
        sortDirection: searchParams.get("direction") === "asc" ? "asc" : "desc",
        category: searchParams.get("category") || "all",
        status: searchParams.get("status") || "all",
        from: searchParams.get("from") || "",
        to: searchParams.get("to") || "",
        search: searchParams.get("q") || "",
    };
    const deferredSearch = useDeferredValue(values.search);
    const selectedId = searchParams.get("record");
    const query = useQuery({
        queryKey: ["analytics", { ...values, search: deferredSearch }],
        queryFn: ({ signal }) => fetchAnalytics({ ...values, search: deferredSearch }, signal),
        placeholderData: (previousData) => previousData,
    });

    const update = (changes, replace = false) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(changes).forEach(([key, value]) => {
            if (value === "" || value === "all" || value === null || value === undefined) next.delete(key);
            else next.set(key, String(value));
        });
        if (Object.keys(changes).some((key) => ["category", "status", "from", "to", "q"].includes(key))) next.delete("page");
        startTransition(() => setSearchParams(next, { replace }));
    };
    const changeFilter = (key, value) => update({ [({ search: "q", pageSize: "size" })[key] || key]: value }, key === "search");
    const resetFilters = () => setSearchParams(new URLSearchParams({ page: "1", size: String(values.pageSize) }));
    const visibleRows = query.data?.rows ?? [];

    const exportCsv = () => {
        const headings = ["ID", "Date", "Campaign", "Category", "Status", "Sessions", "Conversions", "Conversion rate", "Revenue"];
        const rows = visibleRows.map((row) => [row.id, row.date, row.campaign, row.category, row.status, row.sessions, row.conversions, row.conversionRate.toFixed(2), row.revenue]);
        const csv = [headings, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `signal-analytics-page-${values.page}.csv`;
        anchor.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
    };

    const refreshWithFailure = () => {
        scheduleNextFailure();
        query.refetch();
    };
    const selectedRecord = selectedId ? findRecord(selectedId) : null;

    return <div className={styles.page}>
        <section className={styles.intro}>
            <div><div className={styles.eyebrow}><FiActivity /> ANALYTICS WORKSPACE</div><h1>Performance at a glance</h1><p>Explore campaign activity, spot changes, and share a precise view with your team.</p></div>
            <div className={styles.period}><span className={styles.liveDot} /> Sample data · last 90 days</div>
        </section>
        <section className={styles.stats} aria-label="Overview metrics">
            <StatCard label="Tracked records" value={summary.records.toLocaleString()} note="Across four analytics areas" icon={FiActivity} />
            <StatCard label="Sample revenue" value={`$${Math.round(summary.revenue / 1000)}k`} note="Total generated sample revenue" icon={FiDollarSign} tone="green" />
            <StatCard label="Sessions" value={`${(summary.sessions / 1000).toFixed(1)}k`} note="Recorded in the sample period" icon={FiUsers} tone="purple" />
            <StatCard label="Avg. conversion" value={`${summary.averageRate.toFixed(1)}%`} note="Across all generated records" icon={FiTrendingUp} tone="orange" />
        </section>
        <FilterToolbar values={values} onChange={changeFilter} onReset={resetFilters} onExport={exportCsv} onRefresh={() => query.refetch()} onSimulateError={refreshWithFailure} chartOpen={chartOpen} onToggleChart={() => setChartOpen((open) => !open)} isFetching={query.isFetching} />
        {query.isError && <div className={styles.error} role="alert"><FiAlertCircle /><div><strong>Refresh did not finish</strong><span>{query.error.message} Your previous results are still available.</span></div><button type="button" onClick={() => query.refetch()}><FiRefreshCw /> Retry</button></div>}
        {query.isLoading ? <div className={styles.loading} role="status"><span className={styles.spinner} /> Loading analytics records…</div> : query.data && <Profiler id="AnalyticsGrid" onRender={reportGridRender}><DataGrid data={query.data} page={values.page} pageSize={values.pageSize} sortBy={values.sortBy} sortDirection={values.sortDirection} isFetching={query.isFetching} onSort={(key) => update({ sort: key, direction: values.sortBy === key && values.sortDirection === "asc" ? "desc" : "asc" })} onPage={(page) => update({ page })} onPageSize={(size) => update({ size, page: 1 })} onOpenRecord={(id) => update({ record: id })} /></Profiler>}
        {query.data?.generatedAt && <QueryActivity isFetching={query.isFetching} isPending={isPending} generatedAt={query.data.generatedAt}>{({ message, updating }) => <p className={styles.cacheNote}>{message} {updating && <span>Updating shareable view…</span>}</p>}</QueryActivity>}
        {chartOpen && <ErrorBoundary><Suspense fallback={<div className={styles.chartFallback} role="status"><span className={styles.spinner} /> Loading visualization…</div>}><AnalyticsCharts /></Suspense></ErrorBoundary>}
        <RecordDetails record={selectedRecord} onClose={() => update({ record: null })} />
    </div>;
};

export default Home;
