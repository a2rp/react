// AppRoutes.jsx - lazy route table with a route-keyed Suspense boundary.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Loading from "./components/loading";

const Home = lazy(() => import("./pages/home"));
const ProjectGuide = lazy(() => import("./pages/projectGuide"));
const NotFound = lazy(() => import("./pages/notFound"));

const AppRoutes = () => {
    const { pathname } = useLocation();

    return (
        <Suspense key={pathname} fallback={<Loading />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/guide" element={<ProjectGuide />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;