// App.jsx - composes the shared storefront shell and route content.
import { CartProvider } from "./context/CartProvider";
import StoreHeader from "./components/storeHeader";
import Footer from "./components/footer";
import ScrollToTop from "./components/ScrollToTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";
import styles from "./App.module.css";
const App = () => (
    <CartProvider>
        <div className={styles.wrapper}>
            <ScrollToTop />
            <DocumentTitle />
            <StoreHeader />
            <main className={styles.main}>
                <AppRoutes />
            </main>
            <Footer />
        </div>
    </CartProvider>
);
export default App;
