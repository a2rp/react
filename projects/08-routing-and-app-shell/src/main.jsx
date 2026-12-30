// main.jsx — creates the browser router and mounts the app's route hierarchy.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App.jsx";
import AppRoutes, { routeDefinitions, RouteError } from "./AppRoutes.jsx";

import "./index.css";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <App />,
            errorElement: <RouteError />,
            children: [
                {
                    element: <AppRoutes />,
                    errorElement: <RouteError />,
                    children: routeDefinitions,
                },
            ],
        },
    ],
    { basename: import.meta.env.BASE_URL },
);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
);
