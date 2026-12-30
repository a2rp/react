// PlannerContext.jsx owns shared planner data and exposes focused actions to the UI.
import { useReducer } from "react";
import { PlannerContext } from "./plannerContext.js";
import { initialPlannerState } from "../data/plannerData.js";

const plannerReducer = (state, action) => {
    switch (action.type) {
        case "task/added":
            return {
                ...state,
                tasks: [action.task, ...state.tasks],
            };
        case "task/statusChanged":
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.taskId
                        ? { ...task, status: action.status }
                        : task
                ),
            };
        case "task/updated":
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.task.id ? action.task : task
                ),
            };
        case "task/removed":
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.taskId),
            };
        case "workspace/renamed":
            return {
                ...state,
                workspaceName: action.name,
            };
        case "workspace/cycleChanged":
            return {
                ...state,
                cycle: action.cycle,
            };
        default:
            return state;
    }
};

export const PlannerProvider = ({ children }) => {
    const [state, dispatch] = useReducer(plannerReducer, initialPlannerState);

    return (
        <PlannerContext.Provider value={{ state, dispatch }}>
            {children}
        </PlannerContext.Provider>
    );
};
