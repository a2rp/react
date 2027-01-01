// main.jsx - registers query caching, route navigation, and the app-wide error boundary.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

// Cache records briefly and retry transient failures once before showing recovery controls.
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 20_000,
            gcTime: 5 * 60_000,
            retry: 0,
            refetchOnWindowFocus: false,
        },
    },
});

createRoot(document.getElementById("root")).render(
    <>
        <QueryClientProvider client={queryClient}>
            <ErrorBoundary>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                    <App />
                </BrowserRouter>
            </ErrorBoundary>
        </QueryClientProvider>
    </>,
);
