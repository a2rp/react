/* App.jsx - Owns saved-item state and the shared catalog app layout. */
import { useState } from "react";

import AppRoutes from "./AppRoutes.jsx";
import BackToTopButton from "./components/app/backToTopButton/index.jsx";
import Footer from "./components/app/footer/index.jsx";
import Header from "./components/app/header/index.jsx";
import styles from "./app/styles.module.css";

const App = () => {
    const [savedIds, setSavedIds] = useState([]);

    // Use the latest saved IDs and return a new array for each save or remove action.
    const toggleSavedItem = (itemId) => {
        setSavedIds((currentIds) =>
            currentIds.includes(itemId)
                ? currentIds.filter((savedId) => savedId !== itemId)
                : [...currentIds, itemId],
        );
    };

    return (
        <div className={styles.root}>
            <Header savedCount={savedIds.length} />
            <main className={styles.main}>
                <AppRoutes onToggleSaved={toggleSavedItem} savedIds={savedIds} />
            </main>
            <Footer />
            <BackToTopButton />
        </div>
    );
};

export default App;
