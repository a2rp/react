// AppRoutes.jsx lazy-loads the three workflows and resets its fallback per route.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation, useParams } from "react-router-dom";

const IntakePage = lazy(() => import("./pages/intakePage/index.jsx"));
const RequestsPage = lazy(() => import("./pages/requestsPage/index.jsx"));
const ProjectGuidePage = lazy(
    () => import("./pages/projectGuidePage/index.jsx"),
);
const NotFoundPage = lazy(() => import("./pages/notFoundPage.jsx"));

const EditIntakeRoute = ({ requests, onSaveRequest }) => {
    const { requestId } = useParams();
    const request = requests.find((item) => item.id === requestId);

    if (!request) {
        return <NotFoundPage />;
    }

    return <IntakePage onSaveRequest={onSaveRequest} request={request} />;
};

const AppRoutes = ({
    requests,
    onCreateRequest,
    onSaveRequest,
    onUpdateRequestStatus,
}) => {
    const { pathname } = useLocation();

    return (
        <Suspense
            fallback={<div className="route-loader" aria-hidden="true" />}
            key={pathname}
        >
            <Routes>
                <Route
                    path="/"
                    element={<IntakePage onCreateRequest={onCreateRequest} />}
                />
                <Route
                    path="/requests/:requestId/edit"
                    element={
                        <EditIntakeRoute
                            onSaveRequest={onSaveRequest}
                            requests={requests}
                        />
                    }
                />
                <Route
                    path="/requests"
                    element={
                        <RequestsPage
                            requests={requests}
                            onUpdateRequestStatus={onUpdateRequestStatus}
                        />
                    }
                />
                <Route path="/project-guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
