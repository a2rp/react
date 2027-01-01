// weatherPanel/index.jsx - shows the active city, current conditions, and five-day forecast.
import { FiDroplet, FiHeart, FiSunrise, FiSunset, FiWind } from "react-icons/fi";
import { getWeatherLabel } from "../../services/weatherService.js";
import WeatherIcon from "../WeatherIcon.jsx";
import styles from "./styles.module.css";

const formatDay = (value) => new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(new Date(`${value}T12:00:00`));
const formatClock = (value) => value?.slice(11, 16) ?? "--:--";
const placeDetail = (location) => [location.admin1, location.country].filter(Boolean).join(", ");

const ForecastDay = ({ day }) => (
    <li className={styles.forecastDay}>
        <span className={styles.forecastName}>{formatDay(day.date)}</span>
        <WeatherIcon className={styles.forecastIcon} code={day.weatherCode} label={getWeatherLabel(day.weatherCode)} />
        <span className={styles.forecastTemps}>
            <strong>{Math.round(day.high)}°</strong>
            <span>{Math.round(day.low)}°</span>
        </span>
        <span className={styles.rainChance}>{day.precipitationChance ?? 0}% rain</span>
    </li>
);

export const WeatherPanel = ({ location, status, data, error, onRetry, isFavorite, favoritesFull, onToggleFavorite }) => (
    <section className={styles.weatherSection} id="weather" aria-labelledby="weather-heading">
        <div className={styles.sectionHeading}>
            <div>
                <span className={styles.eyebrow}>LOCAL CONDITIONS</span>
                <h2 id="weather-heading">Weather around you</h2>
            </div>
            {location && (
                <button
                    className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ""}`}
                    type="button"
                    aria-pressed={isFavorite}
                    disabled={favoritesFull}
                    onClick={onToggleFavorite}
                >
                    <FiHeart aria-hidden="true" />
                    {isFavorite ? "Saved place" : favoritesFull ? "Save limit reached" : "Save place"}
                </button>
            )}
        </div>

        {status === "loading" && (
            <div className={styles.loadingCard} role="status" aria-live="polite">
                <span className={styles.loadingOrb} aria-hidden="true" />
                <strong>Updating the forecast</strong>
                <span>Getting current conditions and the five-day outlook.</span>
            </div>
        )}

        {status === "error" && (
            <div className={styles.errorCard} role="alert">
                <div>
                    <strong>Weather is unavailable right now</strong>
                    <p>{error.message} Check your connection, then retry the forecast.</p>
                </div>
                <button type="button" onClick={onRetry}>Try again</button>
            </div>
        )}

        {status === "success" && data && (
            <div className={styles.weatherContent}>
                <article className={styles.currentCard}>
                    <div className={styles.currentTop}>
                        <div className={styles.placeName}>
                            <span className={styles.placeMarker} aria-hidden="true">{location.countryCode || "•"}</span>
                            <div>
                                <h3>{location.name}</h3>
                                <p>{placeDetail(location) || "Saved location"}</p>
                            </div>
                        </div>
                        <span className={styles.updatedAt}>Updated {formatClock(data.current.updatedAt)}</span>
                    </div>

                    <div className={styles.currentMain}>
                        <WeatherIcon
                            className={styles.currentIcon}
                            code={data.current.weatherCode}
                            isDay={data.current.isDay}
                            label={getWeatherLabel(data.current.weatherCode)}
                        />
                        <div className={styles.temperatureBlock}>
                            <p className={styles.temperature}>{Math.round(data.current.temperature)}<span>{data.temperatureUnit}</span></p>
                            <p className={styles.condition}>{getWeatherLabel(data.current.weatherCode)}</p>
                        </div>
                        <p className={styles.feelsLike}>Feels like <strong>{Math.round(data.current.feelsLike)}{data.temperatureUnit}</strong></p>
                    </div>

                    <dl className={styles.weatherMetrics}>
                        <div>
                            <dt><FiDroplet aria-hidden="true" /> Humidity</dt>
                            <dd>{Math.round(data.current.humidity)}%</dd>
                        </div>
                        <div>
                            <dt><FiWind aria-hidden="true" /> Wind</dt>
                            <dd>{Math.round(data.current.windSpeed)} {data.windUnit}</dd>
                        </div>
                        <div>
                            <dt><FiSunrise aria-hidden="true" /> Sunrise</dt>
                            <dd>{formatClock(data.daily[0]?.sunrise)}</dd>
                        </div>
                        <div>
                            <dt><FiSunset aria-hidden="true" /> Sunset</dt>
                            <dd>{formatClock(data.daily[0]?.sunset)}</dd>
                        </div>
                    </dl>
                </article>

                <article className={styles.forecastCard} aria-labelledby="forecast-heading">
                    <div className={styles.forecastHeading}>
                        <div>
                            <h3 id="forecast-heading">Five-day outlook</h3>
                            <p>High and low temperatures by local day</p>
                        </div>
                        <span className={styles.forecastTimezone}>{data.timezone}</span>
                    </div>
                    <ul className={styles.forecastList}>
                        {data.daily.map((day) => <ForecastDay key={day.date} day={day} />)}
                    </ul>
                </article>
            </div>
        )}
    </section>
);

export default WeatherPanel;
