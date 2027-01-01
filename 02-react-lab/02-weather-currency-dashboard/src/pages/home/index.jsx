// home/index.jsx - owns the active location and favorites, then composes dashboard sections.
import { useMemo, useState } from "react";
import { BackToTop } from "../../components/backToTop/index.jsx";
import { CitySearch } from "../../components/citySearch/index.jsx";
import { CurrencyConverter } from "../../components/currencyConverter/index.jsx";
import { FavoritesList } from "../../components/favoritesList/index.jsx";
import { Footer } from "../../components/footer/index.jsx";
import { Header } from "../../components/header/index.jsx";
import { ProjectGuide } from "../../components/projectGuide/index.jsx";
import { WeatherPanel } from "../../components/weatherPanel/index.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useLocalStorage } from "../../hooks/useLocalStorage.js";
import { buildForecastUrl, normalizeForecast } from "../../services/weatherService.js";
import styles from "./styles.module.css";

const DEFAULT_LOCATION = {
    id: "2643743",
    name: "London",
    admin1: "England",
    country: "United Kingdom",
    countryCode: "GB",
    latitude: 51.5072,
    longitude: -0.1276,
    timezone: "Europe/London",
};

const isValidLocation = (location) => (
    location &&
    typeof location.id === "string" &&
    typeof location.name === "string" &&
    Number.isFinite(location.latitude) &&
    Number.isFinite(location.longitude)
);

const isValidFavorites = (value) => Array.isArray(value) && value.length <= 8 && value.every(isValidLocation);
const isLocationSaved = (favorites, id) => favorites.some((location) => location.id === id);

const getLocalDate = () => new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
}).format(new Date());

export const Home = () => {
    const [activeLocation, setActiveLocation] = useState(DEFAULT_LOCATION);
    const [favorites, setFavorites] = useLocalStorage("current.saved-places", [], isValidFavorites);
    const forecastUrl = useMemo(() => buildForecastUrl(activeLocation), [activeLocation]);
    const forecast = useFetch(forecastUrl, true, normalizeForecast);
    const isFavorite = isLocationSaved(favorites, activeLocation.id);
    const favoritesFull = favorites.length >= 8 && !isFavorite;

    const toggleFavorite = () => {
        if (isFavorite) {
            setFavorites((items) => items.filter((location) => location.id !== activeLocation.id));
            return;
        }

        setFavorites((items) => (
            items.length >= 8 || items.some((location) => location.id === activeLocation.id)
                ? items
                : [...items, activeLocation]
        ));
    };

    const removeFavorite = (location) => {
        setFavorites((items) => items.filter((item) => item.id !== location.id));
        if (activeLocation.id === location.id) setActiveLocation(DEFAULT_LOCATION);
    };

    return (
        <div className={styles.page} id="top">
            <Header />
            <main className={styles.content}>
                <section className={styles.intro} aria-labelledby="page-heading">
                    <div className={styles.introCopy}>
                        <span className={styles.eyebrow}>YOUR DAILY SNAPSHOT</span>
                        <h1 id="page-heading">A little more in the clear.</h1>
                        <p>Check the sky, keep your favorite places close, and compare a currency reference rate.</p>
                    </div>
                    <time className={styles.today} dateTime={new Date().toISOString().slice(0, 10)}>{getLocalDate()}</time>
                </section>

                <div className={styles.dashboardGrid}>
                    <aside className={styles.placePanel} aria-label="Location search and saved places">
                        <CitySearch onSelect={setActiveLocation} />
                        <FavoritesList
                            locations={favorites}
                            activeId={activeLocation.id}
                            onSelect={setActiveLocation}
                            onRemove={removeFavorite}
                        />
                    </aside>
                    <WeatherPanel
                        location={activeLocation}
                        status={forecast.status}
                        data={forecast.data}
                        error={forecast.error}
                        onRetry={forecast.retry}
                        isFavorite={isFavorite}
                        favoritesFull={favoritesFull}
                        onToggleFavorite={toggleFavorite}
                    />
                </div>

                <CurrencyConverter />
                <ProjectGuide />
            </main>
            <Footer />
            <BackToTop />
        </div>
    );
};

export default Home;
