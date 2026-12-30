/* index.jsx - Draws a CSS illustration for a catalog item. */
import styles from "./styles.module.css";

const ProductArt = ({ art, color, index, large = false, caption }) => (
    <div
        aria-hidden="true"
        className={`${styles.root} ${large ? styles.large : ""}`}
        style={{ "--item-color": color }}
    >
        <span className={styles.stamp}>NORTHLINE / FIELD 02</span>
        <span className={`${styles.object} ${styles[art] || ""}`} />
        {index && <span className={styles.index}>{index}</span>}
        {caption && <span className={styles.caption}>{caption}</span>}
    </div>
);

export default ProductArt;
