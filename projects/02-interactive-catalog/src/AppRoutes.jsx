/* AppRoutes.jsx - Matches catalog URLs to lazy-loaded page components. */
import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import RouteLoading from "./components/app/routeLoading/index.jsx";

const CatalogPage = lazy(() => import("./pages/catalogPage/index.jsx"));
const ItemDetailPage = lazy(() => import("./pages/itemDetailPage/index.jsx"));
const SavedItemsPage = lazy(() => import("./pages/savedItemsPage/index.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/projectGuidePage/index.jsx"));
const NotFoundPage = lazy(() => import("./pages/notFoundPage/index.jsx"));

const AppRoutes = ({ onToggleSaved, savedIds }) => {
    const { pathname } = useLocation();

    // Start each new route at the top instead of retaining the previous page's scroll.
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    return (
        <Suspense key={pathname} fallback={<RouteLoading />}>
            <Routes>
                <Route path="/" element={<Navigate replace to="/catalog" />} />
                <Route
                    path="/catalog"
                    element={<CatalogPage onToggleSaved={onToggleSaved} savedIds={savedIds} />}
                />
                <Route
                    path="/items/:itemId"
                    element={<ItemDetailPage onToggleSaved={onToggleSaved} savedIds={savedIds} />}
                />
                <Route
                    path="/saved"
                    element={<SavedItemsPage onToggleSaved={onToggleSaved} savedIds={savedIds} />}
                />
                <Route path="/project-guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
