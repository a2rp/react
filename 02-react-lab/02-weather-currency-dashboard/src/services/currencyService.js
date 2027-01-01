// currencyService.js - prepares exchange-rate requests and safe conversion values.
const CURRENCY_URL = "https://api.frankfurter.dev/v2/rates";

export const CURRENCIES = [
    { code: "USD", name: "US dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British pound", symbol: "£" },
    { code: "INR", name: "Indian rupee", symbol: "₹" },
    { code: "JPY", name: "Japanese yen", symbol: "¥" },
    { code: "CAD", name: "Canadian dollar", symbol: "CA$" },
    { code: "AUD", name: "Australian dollar", symbol: "A$" },
    { code: "CHF", name: "Swiss franc", symbol: "CHF" },
    { code: "CNY", name: "Chinese yuan", symbol: "CN¥" },
];

export const buildRateUrl = (base, quote) => {
    const url = new URL(CURRENCY_URL);
    url.search = new URLSearchParams({ base, quotes: quote }).toString();
    return url.toString();
};

export const normalizeRate = (payload, base, quote) => {
    const rate = Array.isArray(payload)
        ? payload.find((item) => item.base === base && item.quote === quote)
        : null;

    if (!rate || !Number.isFinite(Number(rate.rate))) {
        throw new Error(`A reference rate for ${base} to ${quote} is not available.`);
    }

    return { base, quote, value: Number(rate.rate), date: rate.date };
};

export const convertAmount = (amount, rate) => {
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || !Number.isFinite(rate)) return null;
    return parsedAmount * rate;
};

export const formatCurrency = (amount, code) => {
    if (!Number.isFinite(amount)) return "";

    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: code,
        maximumFractionDigits: 2,
    }).format(amount);
};
