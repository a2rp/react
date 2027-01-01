// index.jsx - draws compact category comparisons without an additional chart dependency.
import { getChartSeries } from "../../data/analyticsService";
import styles from "./styles.module.css";

const AnalyticsCharts = () => {
    const series = getChartSeries();
    const maxRevenue = Math.max(...series.map((item) => item.revenue));

    return (
        <section className={styles.panel} aria-labelledby="chart-heading">
            <div className={styles.heading}><div><span>ON-DEMAND ANALYSIS</span><h2 id="chart-heading">Revenue by category</h2></div><p>Local sample, grouped from 480 records</p></div>
            <div className={styles.chart} role="img" aria-label="Horizontal bar chart comparing revenue totals for four categories">
                {series.map((item, index) => <div className={styles.row} key={item.category}>
                    <span>{item.category}</span><div className={styles.track}><div className={styles.bar} style={{ width: `${Math.max(6, (item.revenue / maxRevenue) * 100)}%`, "--bar-hue": `${205 + index * 28}` }} /></div>
                    <strong>${Math.round(item.revenue / 1000)}k</strong>
                </div>)}
            </div>
        </section>
    );
};

export default AnalyticsCharts;
