// App.jsx provides shared planner state and renders the single-page workspace.
import PlannerPage from "./pages/plannerPage/index.jsx";
import { PlannerProvider } from "./context/PlannerContext.jsx";

const App = () => (
    <PlannerProvider>
        <PlannerPage />
    </PlannerProvider>
);

export default App;
