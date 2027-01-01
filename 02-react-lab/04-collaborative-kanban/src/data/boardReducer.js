// boardReducer.js - immutable board transitions and bounded undo/redo history.
export const createHistoryState = (board) => ({
    past: [],
    present: board,
    future: [],
});

const findColumn = (board, columnId) =>
    board.columns.find((column) => column.id === columnId);

export const applyBoardAction = (board, action) => {
    switch (action.type) {
        case "card/add": {
            const column = findColumn(board, action.card.columnId);
            if (!column || board.cards[action.card.id]) return board;

            return {
                ...board,
                columns: board.columns.map((item) =>
                    item.id === column.id
                        ? { ...item, cardIds: [...item.cardIds, action.card.id] }
                        : item,
                ),
                cards: { ...board.cards, [action.card.id]: action.card },
            };
        }
        case "card/update": {
            const current = board.cards[action.cardId];
            if (!current) return board;

            return {
                ...board,
                cards: {
                    ...board.cards,
                    [action.cardId]: { ...current, ...action.changes },
                },
            };
        }
        case "card/delete": {
            const card = board.cards[action.cardId];
            if (!card) return board;
            const cards = { ...board.cards };
            delete cards[action.cardId];

            return {
                ...board,
                cards,
                columns: board.columns.map((column) =>
                    column.id === card.columnId
                        ? {
                              ...column,
                              cardIds: column.cardIds.filter((id) => id !== card.id),
                          }
                        : column,
                ),
            };
        }
        case "card/move": {
            const card = board.cards[action.cardId];
            const target = findColumn(board, action.toColumnId);
            if (!card || !target) return board;

            const source = findColumn(board, card.columnId);
            const sourceIds = source.cardIds.filter((id) => id !== card.id);
            const targetIds = source.id === target.id
                ? sourceIds
                : target.cardIds.filter((id) => id !== card.id);
            const insertionIndex = Math.max(
                0,
                Math.min(action.toIndex ?? targetIds.length, targetIds.length),
            );
            const nextTargetIds = [
                ...targetIds.slice(0, insertionIndex),
                card.id,
                ...targetIds.slice(insertionIndex),
            ];

            return {
                ...board,
                columns: board.columns.map((column) => {
                    if (column.id === source.id && column.id === target.id) {
                        return { ...column, cardIds: nextTargetIds };
                    }
                    if (column.id === source.id) {
                        return { ...column, cardIds: sourceIds };
                    }
                    if (column.id === target.id) {
                        return { ...column, cardIds: nextTargetIds };
                    }
                    return column;
                }),
                cards: {
                    ...board.cards,
                    [card.id]: { ...card, columnId: target.id },
                },
            };
        }
        case "column/add":
            return {
                ...board,
                columns: [
                    ...board.columns,
                    { id: action.column.id, title: action.column.title, cardIds: [] },
                ],
            };
        case "column/rename":
            return {
                ...board,
                columns: board.columns.map((column) =>
                    column.id === action.columnId
                        ? { ...column, title: action.title }
                        : column,
                ),
            };
        default:
            return board;
    }
};

export const boardReducer = (state, action) => {
    if (action.type === "history/undo") {
        if (state.past.length === 0) return state;
        const previous = state.past[state.past.length - 1];
        return {
            past: state.past.slice(0, -1),
            present: previous,
            future: [state.present, ...state.future],
        };
    }

    if (action.type === "history/redo") {
        if (state.future.length === 0) return state;
        const [next, ...future] = state.future;
        return {
            past: [...state.past, state.present].slice(-30),
            present: next,
            future,
        };
    }

    const present = applyBoardAction(state.present, action);
    if (present === state.present) return state;

    return {
        past: [...state.past, state.present].slice(-30),
        present,
        future: [],
    };
};