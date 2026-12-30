// AppRoutes.jsx — registers lazy screens and resets their loading boundary on path changes.
import { lazy, Suspense } from "react";
import { Outlet, useLocation, useOutletContext } from "react-router-dom";

import Loading from "./components/loading";
import RouteError from "./pages/routeError";
import { getWorkspace } from "./data/workspaces.js";

const Home = lazy(() => import("./pages/home"));
const Workspaces = lazy(() => import("./pages/workspaces"));
const WorkspaceLayout = lazy(() => import("./pages/workspaceLayout"));
const WorkspaceOverview = lazy(() => import("./pages/workspaceOverview"));
const WorkspaceActivity = lazy(() => import("./pages/workspaceActivity"));
const ProjectGuide = lazy(() => import("./pages/projectGuide"));
const NotFound = lazy(() => import("./pages/notFound"));

const validateWorkspace = ({ params }) => {
    // A bad slug becomes a route error before the nested workspace view renders.
    if (!getWorkspace(params.workspaceSlug)) {
        throw new Response("This workspace could not be found.", {
            status: 404,
            statusText: "Workspace not found",
        });
    }

    return null;
};

// Keep the router tree beside lazy registrations, as required by the selected starter.
// This one non-component export is consumed by main.jsx when it creates the data router.
// eslint-disable-next-line react-refresh/only-export-components
export const routeDefinitions = [
    { index: true, element: <Home /> },
    { path: "workspaces", element: <Workspaces /> },
    {
        path: "workspaces/:workspaceSlug",
        loader: validateWorkspace,
        element: <WorkspaceLayout />,
        children: [
            { index: true, element: <WorkspaceOverview /> },
            { path: "activity", element: <WorkspaceActivity /> },
        ],
    },
    { path: "guide", element: <ProjectGuide /> },
    { path: "*", element: <NotFound /> },
];

const AppRoutes = () => {
    const { pathname } = useLocation();
    const appContext = useOutletContext();

    // Pass the app-owned state through this route layer to each direct child screen.
    return (
        <Suspense fallback={<Loading />} key={pathname}>
            <Outlet context={appContext} />
        </Suspense>
    );
};

export { RouteError };
export default AppRoutes;
