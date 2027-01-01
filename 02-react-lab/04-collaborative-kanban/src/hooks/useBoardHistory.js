// useBoardHistory.js - gives the board stable history controls and state access.
import { useReducer } from "react";
import { boardReducer, createHistoryState } from "../data/boardReducer";

const useBoardHistory = (initialBoard) => {
    const [history, dispatch] = useReducer(
        boardReducer,
        initialBoard,
        createHistoryState,
    );

    return {
        board: history.present,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
        dispatch,
        undo: () => dispatch({ type: "history/undo" }),
        redo: () => dispatch({ type: "history/redo" }),
    };
};

export default useBoardHistory;