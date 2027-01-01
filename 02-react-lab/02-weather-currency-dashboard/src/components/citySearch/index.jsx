// citySearch/index.jsx - debounces city lookup and lets a visitor choose a result.
import { useMemo, useState } from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";
import { useDebounce } from "../../hooks/useDebounce.js";
import { useFetch } from "../../hooks/useFetch.js";
import { buildLocationSearchUrl, normalizeLocations } from "../../services/weatherService.js";
import styles from "./styles.module.css";

const formatPlace = (place) => [place.admin1, place.country].filter(Boolean).join(", ");

export const CitySearch = ({ onSelect }) => {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 350);
    const enabled = debouncedQuery.trim().length >= 2;
    const isCurrentQuery = enabled && query.trim() === debouncedQuery.trim();
    const requestUrl = enabled ? buildLocationSearchUrl(debouncedQuery) : "";
    const { status, data, error, retry } = useFetch(requestUrl, enabled);
    const locations = useMemo(() => normalizeLocations(data), [data]);

    const chooseLocation = (location) => {
        onSelect(location);
        setQuery("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (isCurrentQuery && locations[0]) chooseLocation(locations[0]);
    };

    return (
        <section className={styles.searchSection} aria-labelledby="city-search-heading">
            <div className={styles.searchHeading}>
                <span className={styles.searchIcon}><FiMapPin aria-hidden="true" /></span>
                <div>
                    <h2 id="city-search-heading">Find a place</h2>
                    <p>Search a city to see its local forecast.</p>
                </div>
            </div>
            <form className={styles.searchForm} onSubmit={handleSubmit} role="search">
                <label className={styles.visuallyHidden} htmlFor="city-search">City or postal code</label>
                <FiSearch className={styles.inputIcon} aria-hidden="true" />
                <input
                    id="city-search"
                    type="search"
                    autoComplete="off"
                    aria-controls="city-search-results"
                    aria-expanded={query.trim().length >= 2}
                    placeholder="Search city or postal code"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                {query && (
                    <button className={styles.clearButton} type="button" onClick={() => setQuery("")}>
                        Clear
                    </button>
                )}
            </form>
            <div className={styles.results} id="city-search-results" aria-live="polite">
                {query.trim().length === 1 && <p className={styles.message}>Type one more character to search.</p>}
                {enabled && (!isCurrentQuery || status === "loading") && <p className={styles.message}>Finding locations…</p>}
                {status === "error" && isCurrentQuery && (
                    <div className={styles.messageError} role="alert">
                        <span>{error.message} Check your connection and try again.</span>
                        <button type="button" onClick={retry}>Retry</button>
                    </div>
                )}
                {status === "success" && isCurrentQuery && locations.length === 0 && (
                    <p className={styles.message}>No matching places. Try a city name and country.</p>
                )}
                {status === "success" && isCurrentQuery && locations.length > 0 && (
                    <ul className={styles.resultList}>
                        {locations.map((place) => (
                            <li key={place.id}>
                                <button type="button" onClick={() => chooseLocation(place)}>
                                    <FiMapPin aria-hidden="true" />
                                    <span><strong>{place.name}</strong><small>{formatPlace(place)}</small></span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
};

export default CitySearch;
