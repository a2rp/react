/**
 * File: main.jsx
 * Purpose: Mount the React application with the router and shared library state.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import LibraryProvider from "./context/LibraryContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <LibraryProvider>
                <App />
            </LibraryProvider>
        </BrowserRouter>
    </StrictMode>,
);
