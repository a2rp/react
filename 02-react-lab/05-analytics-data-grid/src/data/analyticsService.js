// analyticsService.js - creates stable sample events and simulates an API response.
const categories = ["Acquisition", "Engagement", "Revenue", "Retention"];
const statuses = ["Healthy", "Watch", "At risk"];
const campaigns = ["Spring launch", "Partner referrals", "Search refresh", "Product digest", "Direct traffic"];

// A fixed seed keeps IDs, dates, and totals stable between reloads and URL shares.
const records = Array.from({ length: 480 }, (_, index) => {
    const dayOffset = index % 90;
    const date = new Date(Date.UTC(2026, 9, 1 + dayOffset));
    const amount = 640 + ((index * 173) % 12400);
    const sessions = 420 + ((index * 97) % 6800);
    const conversions = 18 + ((index * 19) % 420);
    const category = categories[index % categories.length];

    return {
        id: `EVT-${String(index + 1).padStart(4, "0")}`,
        date: date.toISOString().slice(0, 10),
        campaign: campaigns[index % campaigns.length],
        category,
        status: statuses[(index * 3 + Math.floor(index / 7)) % statuses.length],
        sessions,
        conversions,
        conversionRate: (conversions / sessions) * 100,
        revenue: amount,
        change: ((index % 17) - 7) * 1.35,
    };
});

let failNextRequest = false;

export const scheduleNextFailure = () => {
    failNextRequest = true;
};

const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

export const fetchAnalytics = async (parameters, signal) => {
    await wait(700);
    if (signal?.aborted) throw new DOMException("Request cancelled", "AbortError");

    if (failNextRequest) {
        failNextRequest = false;
        throw new Error("The sample analytics service could not refresh. Try again.");
    }

    const {
        page = 1,
        pageSize = 8,
        sortBy = "date",
        sortDirection = "desc",
        category = "all",
        status = "all",
        from = "",
        to = "",
        search = "",
    } = parameters;
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = records.filter((record) => {
        const matchesCategory = category === "all" || record.category === category;
        const matchesStatus = status === "all" || record.status === status;
        const matchesFrom = !from || record.date >= from;
        const matchesTo = !to || record.date <= to;
        const matchesSearch = !normalizedSearch
            || `${record.id} ${record.campaign} ${record.category}`.toLowerCase().includes(normalizedSearch);
        return matchesCategory && matchesStatus && matchesFrom && matchesTo && matchesSearch;
    });

    const sorted = [...filtered].sort((left, right) => {
        const leftValue = left[sortBy];
        const rightValue = right[sortBy];
        const comparison = typeof leftValue === "string"
            ? leftValue.localeCompare(rightValue)
            : leftValue - rightValue;
        return sortDirection === "asc" ? comparison : -comparison;
    });
    const start = (page - 1) * pageSize;

    return {
        rows: sorted.slice(start, start + pageSize),
        total: sorted.length,
        generatedAt: new Date().toISOString(),
        page,
        pageSize,
    };
};

export const getSummary = () => ({
    records: records.length,
    revenue: records.reduce((total, record) => total + record.revenue, 0),
    sessions: records.reduce((total, record) => total + record.sessions, 0),
    averageRate: records.reduce((total, record) => total + record.conversionRate, 0) / records.length,
});

export const findRecord = (id) => records.find((record) => record.id === id) ?? null;

export const getChartSeries = () => categories.map((category) => {
    const matching = records.filter((record) => record.category === category);
    return {
        category,
        revenue: matching.reduce((total, record) => total + record.revenue, 0),
        sessions: matching.reduce((total, record) => total + record.sessions, 0),
    };
});
