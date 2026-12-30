// usePlanner.js provides a checked, reusable entry point to planner state.
import { useContext } from "react";
import { PlannerContext } from "../context/plannerContext.js";

const usePlanner = () => {
    const context = useContext(PlannerContext);

    if (!context) {
        throw new Error("usePlanner must be used inside PlannerProvider.");
    }

    return context;
};

export default usePlanner;
