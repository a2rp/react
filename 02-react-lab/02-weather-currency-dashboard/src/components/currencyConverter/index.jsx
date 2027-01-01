// currencyConverter/index.jsx - fetches a reference rate and converts the chosen amount.
import { useMemo, useState } from "react";
import { FiArrowRight, FiRefreshCw, FiShuffle } from "react-icons/fi";
import { useFetch } from "../../hooks/useFetch.js";
import { buildRateUrl, convertAmount, CURRENCIES, formatCurrency, normalizeRate } from "../../services/currencyService.js";
import styles from "./styles.module.css";

const CurrencySelect = ({ id, label, value, onChange }) => (
    <label className={styles.currencyField} htmlFor={id}>
        <span>{label}</span>
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
            {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                    {currency.code} · {currency.name}
                </option>
            ))}
        </select>
    </label>
);

export const CurrencyConverter = () => {
    const [amount, setAmount] = useState("100");
    const [base, setBase] = useState("USD");
    const [quote, setQuote] = useState("INR");
    const sameCurrency = base === quote;
    const rateUrl = sameCurrency ? "" : buildRateUrl(base, quote);
    const { status, data, error, retry } = useFetch(rateUrl, !sameCurrency);
    const rateResult = useMemo(() => {
        if (sameCurrency) return { value: 1, date: null };
        if (status !== "success" || !data) return null;
        try {
            return normalizeRate(data, base, quote);
        } catch (rateError) {
            return { error: rateError };
        }
    }, [base, data, quote, sameCurrency, status]);

    const validAmount = amount.trim() !== "" && Number.isFinite(Number(amount)) && Number(amount) >= 0;
    const convertedAmount = validAmount && rateResult?.value !== undefined
        ? convertAmount(amount, rateResult.value)
        : null;

    const swapCurrencies = () => {
        setBase(quote);
        setQuote(base);
    };

    return (
        <section className={styles.converterSection} id="currency" aria-labelledby="currency-heading">
            <div className={styles.sectionHeading}>
                <div>
                    <span className={styles.eyebrow}>REFERENCE RATES</span>
                    <h2 id="currency-heading">Currency converter</h2>
                    <p>Compare a recent reference rate between supported currencies.</p>
                </div>
                <span className={styles.liveLabel}><span />No key required</span>
            </div>

            <div className={styles.converterCard}>
                <label className={styles.amountField} htmlFor="currency-amount">
                    <span>Amount</span>
                    <input
                        id="currency-amount"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="any"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                    />
                </label>

                <CurrencySelect id="currency-base" label="From" value={base} onChange={setBase} />
                <button className={styles.swapButton} type="button" onClick={swapCurrencies} aria-label="Swap currencies">
                    <FiShuffle aria-hidden="true" />
                </button>
                <CurrencySelect id="currency-quote" label="To" value={quote} onChange={setQuote} />

                <div className={styles.result} aria-live="polite">
                    <div className={styles.resultLabel}>Converted amount</div>
                    {sameCurrency && validAmount ? (
                        <strong className={styles.resultValue}>{formatCurrency(Number(amount), quote)}</strong>
                    ) : status === "loading" ? (
                        <strong className={styles.resultPending} role="status">Checking current reference rate…</strong>
                    ) : status === "error" ? (
                        <div className={styles.resultError} role="alert">
                            <span>{error.message} Retry when the service is available.</span>
                            <button type="button" onClick={retry}>Retry</button>
                        </div>
                    ) : rateResult?.error ? (
                        <div className={styles.resultError} role="alert">
                            <span>{rateResult.error.message}</span>
                            <button type="button" onClick={retry}>Retry</button>
                        </div>
                    ) : validAmount && convertedAmount !== null ? (
                        <strong className={styles.resultValue}>{formatCurrency(convertedAmount, quote)}</strong>
                    ) : (
                        <strong className={styles.resultPending}>Enter a valid amount</strong>
                    )}
                    {rateResult?.value !== undefined && (
                        <p className={styles.rateNote}>
                            1 {base} <FiArrowRight aria-hidden="true" /> {rateResult.value.toLocaleString(undefined, { maximumFractionDigits: 5 })} {quote}
                            {rateResult.date && <span> · Rate date {rateResult.date}</span>}
                        </p>
                    )}
                </div>

                {status === "success" && rateResult?.value !== undefined && (
                    <p className={styles.sourceNote}>
                        Reference rates from Frankfurter. Rates are published by central banks and may not update on weekends or holidays.
                        <FiRefreshCw aria-hidden="true" />
                    </p>
                )}
            </div>
        </section>
    );
};

export default CurrencyConverter;
