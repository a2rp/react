// favoritesList/index.jsx - selects saved cities and removes a saved place on request.
import { FiHeart, FiMapPin, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

export const FavoritesList = ({ locations, activeId, onSelect, onRemove }) => (
    <section className={styles.favorites} aria-labelledby="favorites-heading">
        <div className={styles.favoritesHeading}>
            <h2 id="favorites-heading"><FiHeart aria-hidden="true" /> Saved places</h2>
            <span>{locations.length} / 8</span>
        </div>
        {locations.length === 0 ? (
            <p className={styles.emptyState}>Search for a city and save it here for quick access.</p>
        ) : (
            <ul className={styles.locationList}>
                {locations.map((location) => (
                    <li key={location.id}>
                        <button
                            className={`${styles.locationButton} ${location.id === activeId ? styles.activeLocation : ""}`}
                            type="button"
                            aria-current={location.id === activeId ? "location" : undefined}
                            onClick={() => onSelect(location)}
                        >
                            <FiMapPin aria-hidden="true" />
                            <span><strong>{location.name}</strong><small>{location.country}</small></span>
                        </button>
                        <button
                            className={styles.removeButton}
                            type="button"
                            aria-label={`Remove ${location.name} from saved places`}
                            onClick={() => onRemove(location)}
                        >
                            <FiX aria-hidden="true" />
                        </button>
                    </li>
                ))}
            </ul>
        )}
    </section>
);

export default FavoritesList;
