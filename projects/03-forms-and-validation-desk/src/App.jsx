// App.jsx owns the shared sample request records and the site-wide layout.
import { useState } from "react";

import { initialRequests } from "./data/requests.js";
import AppRoutes from "./AppRoutes.jsx";
import Header from "./components/app/header/index.jsx";
import Footer from "./components/app/Footer.jsx";
import BackToTopButton from "./components/app/backToTopButton/index.jsx";
import ScrollToTop from "./components/app/ScrollToTop.jsx";

const App = () => {
    const [requests, setRequests] = useState(initialRequests);

    const addRequest = (request) => {
        setRequests((currentRequests) => [request, ...currentRequests]);
    };

    const updateRequestStatus = (requestId, status) => {
        setRequests((currentRequests) =>
            currentRequests.map((request) =>
                request.id === requestId ? { ...request, status } : request,
            ),
        );
    };

    const saveRequest = (updatedRequest) => {
        setRequests((currentRequests) =>
            currentRequests.map((request) =>
                request.id === updatedRequest.id ? updatedRequest : request,
            ),
        );
    };

    return (
        <div className="app-shell">
            <ScrollToTop />
            <Header />
            <main className="page-main">
                <AppRoutes
                    requests={requests}
                    onCreateRequest={addRequest}
                    onSaveRequest={saveRequest}
                    onUpdateRequestStatus={updateRequestStatus}
                />
            </main>
            <Footer />
            <BackToTopButton />
        </div>
    );
};

export default App;
