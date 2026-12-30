/**
 * File: AppRoutes.jsx
 * Purpose: Load each route page on demand and reset its loading boundary on navigation.
 */
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { config } from "./config.js";
import Loading from "./components/loading/index.jsx";

const NotFound = lazy(() => import("./pages/notFound/index.jsx"));

const routes = config.routes.map(({ path, load }) => ({
    path,
    Component: lazy(load),
}));

const AppRoutes = () => {
    const { pathname } = useLocation();

    return (
        <Suspense fallback={<Loading />} key={pathname}>
            <Routes>
                {routes.map(({ path, Component }) => (
                    <Route key={path} path={path} element={<Component />} />
                ))}

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
