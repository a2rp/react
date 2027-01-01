// index.jsx - coordinates board filters, history, dialogs, and simulated updates.
import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
    FiPlus,
    FiRefreshCw,
    FiRotateCcw,
    FiRotateCw,
    FiSearch,
    FiUsers,
    FiX,
} from "react-icons/fi";
import BoardColumn from "../../components/boardColumn";
import BoardErrorBoundary from "../../components/BoardErrorBoundary";
import {
    AddColumnDialog,
    ConfirmDialog,
    TaskDetailsDialog,
    TaskFormDialog,
} from "../../components/boardDialogs";
import Toast from "../../components/toast";
import { mockRealtime } from "../../data/mockRealtime";
import { seedBoard } from "../../data/seedBoard";
import useBoardHistory from "../../hooks/useBoardHistory";
import styles from "./styles.module.css";

const makeId = (prefix) =>
    prefix + "-" + (crypto.randomUUID?.() ?? Date.now().toString(36));

const Home = () => {
    const { board, canUndo, canRedo, dispatch, undo, redo } =
        useBoardHistory(seedBoard);
    const [query, setQuery] = useState("");
    const [labelFilter, setLabelFilter] = useState("all");
    const [ownerFilter, setOwnerFilter] = useState("all");
    const [dueFilter, setDueFilter] = useState("all");
    const [dialog, setDialog] = useState(null);
    const [toast, setToast] = useState("");
    const [connected, setConnected] = useState(true);
    const [queuedUpdate, setQueuedUpdate] = useState(null);
    const [panelKey, setPanelKey] = useState(0);
    const draggedCardId = useRef(null);

    const labels = [...new Set(Object.values(board.cards).map((card) => card.label))].sort();
    const owners = [...new Set(Object.values(board.cards).map((card) => card.owner))].sort();
    const today = new Date().toISOString().slice(0, 10);
    const filteredByColumn = board.columns.map((column) => ({
        ...column,
        cards: column.cardIds
            .map((id) => board.cards[id])
            .filter(Boolean)
            .filter((card) => {
                const normalized = query.trim().toLowerCase();
                const matchesText = !normalized
                    || (card.title + " " + card.description + " " + card.owner)
                        .toLowerCase()
                        .includes(normalized);
                const matchesLabel = labelFilter === "all" || card.label === labelFilter;
                const matchesOwner = ownerFilter === "all" || card.owner === ownerFilter;
                const matchesDue = dueFilter === "all"
                    || (dueFilter === "none" && !card.dueDate)
                    || (dueFilter === "overdue" && card.dueDate && card.dueDate < today)
                    || (dueFilter === "upcoming" && card.dueDate && card.dueDate >= today);
                return matchesText && matchesLabel && matchesOwner && matchesDue;
            }),
    }));
    const hasFilters = Boolean(query || labelFilter !== "all" || ownerFilter !== "all" || dueFilter !== "all");
    const totalCards = Object.keys(board.cards).length;

    useEffect(() => {
        if (!toast) return undefined;
        const timeoutId = window.setTimeout(() => setToast(""), 3200);
        return () => window.clearTimeout(timeoutId);
    }, [toast]);

    const receiveRemoteUpdate = useEffectEvent((update) => {
        const card = board.cards[update.cardId];
        if (!card || card.columnId !== update.fromColumnId) {
            setToast("A teammate update conflicted with a newer card change. Your board was kept.");
            return;
        }
        if (!connected) {
            setQueuedUpdate(update);
            setToast("A teammate update is waiting until the connection returns.");
            return;
        }

        const target = board.columns.find((column) => column.id === update.toColumnId);
        if (!target) return;
        dispatch({
            type: "card/move",
            cardId: update.cardId,
            toColumnId: target.id,
            toIndex: target.cardIds.length,
        });
        setToast("A simulated teammate moved a card.");
    });

    useEffect(
        () => mockRealtime.subscribe((update) => receiveRemoteUpdate(update)),
        [],
    );

    const announce = (message) => setToast(message);

    const openCreateDialog = (columnId) =>
        setDialog({ type: "create", columnId: columnId ?? board.columns[0]?.id });
    const openEditDialog = (card) => setDialog({ type: "edit", card });
    const openDetailsDialog = (card) => setDialog({ type: "details", card });

    const saveCard = (values) => {
        if (dialog.type === "edit") {
            dispatch({
                type: "card/update",
                cardId: dialog.card.id,
                changes: {
                    title: values.title,
                    description: values.description,
                    label: values.label,
                    owner: values.owner,
                    dueDate: values.dueDate,
                    priority: values.priority,
                },
            });
            announce("Task details updated.");
        } else {
            dispatch({
                type: "card/add",
                card: { id: makeId("task"), ...values },
            });
            announce("Task added to the board.");
        }
        setDialog(null);
    };

    const confirmDelete = (card) => {
        setDialog({ type: "confirm-delete", card });
    };

    const deleteCard = () => {
        const title = dialog.card.title;
        dispatch({ type: "card/delete", cardId: dialog.card.id });
        setDialog(null);
        announce('Deleted "' + title + '". Undo is available.');
    };

    const moveCard = (cardId, direction) => {
        const card = board.cards[cardId];
        const sourceIndex = board.columns.findIndex((column) => column.id === card.columnId);
        const target = board.columns[sourceIndex + direction];
        if (!target) return;
        dispatch({
            type: "card/move",
            cardId,
            toColumnId: target.id,
            toIndex: target.cardIds.length,
        });
        announce("Moved task to " + target.title + ".");
    };

    const reorderCard = (cardId, direction) => {
        const card = board.cards[cardId];
        const column = board.columns.find((item) => item.id === card.columnId);
        const index = column.cardIds.indexOf(cardId);
        const nextIndex = Math.max(0, Math.min(index + direction, column.cardIds.length - 1));
        if (index === nextIndex) return;
        dispatch({
            type: "card/move",
            cardId,
            toColumnId: column.id,
            toIndex: nextIndex,
        });
        announce(direction < 0 ? "Task moved earlier in the column." : "Task moved later in the column.");
    };

    const dropCard = (beforeId, toColumnId, visibleIndex) => {
        const cardId = draggedCardId.current;
        if (!cardId) return;
        const target = board.columns.find((column) => column.id === toColumnId);
        const source = board.columns.find((column) => column.id === board.cards[cardId]?.columnId);
        let toIndex = beforeId ? target.cardIds.indexOf(beforeId) : target.cardIds.length;
        if (source?.id === target.id && beforeId) {
            const sourceIndex = source.cardIds.indexOf(cardId);
            if (sourceIndex < toIndex) toIndex -= 1;
        }
        if (toIndex < 0) toIndex = visibleIndex;
        dispatch({ type: "card/move", cardId, toColumnId, toIndex });
        draggedCardId.current = null;
        announce("Task moved to " + target.title + ".");
    };

    const addColumn = (title) => {
        const id = makeId("column");
        dispatch({ type: "column/add", column: { id, title } });
        setDialog(null);
        announce("Column added.");
    };

    const renameColumn = (columnId, title) => {
        dispatch({ type: "column/rename", columnId, title });
        announce("Column renamed.");
    };

    const clearFilters = () => {
        setQuery("");
        setLabelFilter("all");
        setOwnerFilter("all");
        setDueFilter("all");
    };

    const simulateTeammateMove = () => {
        const card = Object.values(board.cards)[0];
        if (!card || board.columns.length < 2) return;
        const sourceIndex = board.columns.findIndex((column) => column.id === card.columnId);
        const target = board.columns[(sourceIndex + 1) % board.columns.length];
        mockRealtime.publish({
            cardId: card.id,
            fromColumnId: card.columnId,
            toColumnId: target.id,
        });
    };

    const toggleConnection = () => {
        if (connected) {
            setConnected(false);
            announce("Simulation paused. Teammate changes will be queued.");
            return;
        }
        setConnected(true);
        announce("Simulation reconnected.");
        if (queuedUpdate) {
            const update = queuedUpdate;
            setQueuedUpdate(null);
            window.setTimeout(() => mockRealtime.publish(update), 0);
        }
    };

    return (
        <div className={styles.page}>
            <section className={styles.heading}>
                <div>
                    <p className={styles.eyebrow}>TEAM WORKSPACE / PRODUCT LAUNCH</p>
                    <h1 id="board-title" tabIndex="-1">Make the next step clear.</h1>
                    <p className={styles.intro}>
                        A small, shared view of what is moving, what is waiting, and who is taking the next step.
                    </p>
                </div>
                <div className={styles.headingActions}>
                    <button
                        className={styles.secondaryButton}
                        type="button"
                        disabled={!canUndo}
                        onClick={undo}
                        aria-label="Undo last board action"
                        data-title="Undo"
                    >
                        <FiRotateCcw aria-hidden="true" />
                        Undo
                    </button>
                    <button
                        className={styles.secondaryButton}
                        type="button"
                        disabled={!canRedo}
                        onClick={redo}
                        aria-label="Redo board action"
                        data-title="Redo"
                    >
                        <FiRotateCw aria-hidden="true" />
                        Redo
                    </button>
                    <button
                        className={styles.primaryButton}
                        type="button"
                        onClick={() => openCreateDialog()}
                    >
                        <FiPlus aria-hidden="true" />
                        Add task
                    </button>
                </div>
            </section>

            <section className={styles.toolbar} aria-label="Board search and filters">
                <label className={styles.searchField}>
                    <FiSearch aria-hidden="true" />
                    <span className={styles.srOnly}>Search tasks</span>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search cards, notes, or owners"
                    />
                    {query && (
                        <button type="button" aria-label="Clear search" data-title="Clear search" onClick={() => setQuery("")}>
                            <FiX aria-hidden="true" />
                        </button>
                    )}
                </label>
                <div className={styles.filterControls}>
                    <label>
                        <span className={styles.srOnly}>Filter by label</span>
                        <select value={labelFilter} onChange={(event) => setLabelFilter(event.target.value)}>
                            <option value="all">All labels</option>
                            {labels.map((label) => <option key={label} value={label}>{label}</option>)}
                        </select>
                    </label>
                    <label>
                        <span className={styles.srOnly}>Filter by owner</span>
                        <select value={ownerFilter} onChange={(event) => setOwnerFilter(event.target.value)}>
                            <option value="all">All owners</option>
                            {owners.map((owner) => <option key={owner} value={owner}>{owner}</option>)}
                        </select>
                    </label>
                    <label>
                        <span className={styles.srOnly}>Filter by due date</span>
                        <select value={dueFilter} onChange={(event) => setDueFilter(event.target.value)}>
                            <option value="all">Any due date</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="overdue">Overdue</option>
                            <option value="none">No due date</option>
                        </select>
                    </label>
                    {hasFilters && (
                        <button className={styles.clearFilters} type="button" onClick={clearFilters}>
                            Clear filters
                        </button>
                    )}
                </div>
            </section>

            <div className={styles.boardSummary}>
                <span>{totalCards} cards across {board.columns.length} columns</span>
                <div className={styles.collaboration}>
                    <span className={connected ? styles.connectionDot : styles.connectionPaused} />
                    <FiUsers aria-hidden="true" />
                    <span>{connected ? "Local collaboration preview" : "Preview paused"}</span>
                    <button type="button" onClick={simulateTeammateMove} disabled={!totalCards}>
                        Simulate teammate move
                    </button>
                    <button
                        type="button"
                        className={styles.reconnectButton}
                        onClick={toggleConnection}
                    >
                        {connected ? <FiX aria-hidden="true" /> : <FiRefreshCw aria-hidden="true" />}
                        {connected ? "Pause" : "Reconnect"}
                    </button>
                </div>
            </div>

            <BoardErrorBoundary
                key={panelKey}
                className={styles.boardError}
                onRetry={() => setPanelKey((current) => current + 1)}
            >
                <section className={styles.board} aria-label="Kanban board">
                    {filteredByColumn.map((column, columnIndex) => (
                        <BoardColumn
                            key={column.id}
                            column={column}
                            cards={column.cards}
                            columnIndex={columnIndex}
                            columnCount={board.columns.length}
                            onAddCard={openCreateDialog}
                            onRename={renameColumn}
                            onOpenCard={openDetailsDialog}
                            onUpdateTitle={(cardId, title) => {
                                dispatch({ type: "card/update", cardId, changes: { title } });
                                announce("Task title updated.");
                            }}
                            onDeleteCard={confirmDelete}
                            onMoveColumn={moveCard}
                            onReorder={reorderCard}
                            onDragStart={(event, cardId) => {
                                draggedCardId.current = cardId;
                                event.dataTransfer.effectAllowed = "move";
                                event.dataTransfer.setData("text/plain", cardId);
                            }}
                            onDropCard={(beforeId, targetId, index) => dropCard(beforeId, targetId, index)}
                        />
                    ))}
                    <button
                        className={styles.addColumnButton}
                        type="button"
                        onClick={() => setDialog({ type: "add-column" })}
                    >
                        <FiPlus aria-hidden="true" />
                        Add column
                    </button>
                </section>
            </BoardErrorBoundary>

            <p className={styles.localNote}>
                This is a single-browser learning demo. Board changes reset when you refresh the page.
            </p>

            {dialog?.type === "create" && (
                <TaskFormDialog
                    columns={board.columns}
                    defaultColumnId={dialog.columnId}
                    onSave={saveCard}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.type === "edit" && (
                <TaskFormDialog
                    card={dialog.card}
                    columns={board.columns}
                    defaultColumnId={dialog.card.columnId}
                    onSave={saveCard}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.type === "details" && (
                <TaskDetailsDialog
                    card={dialog.card}
                    columnTitle={board.columns.find((column) => column.id === dialog.card.columnId)?.title ?? "Unknown"}
                    onEdit={openEditDialog}
                    onDelete={confirmDelete}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.type === "confirm-delete" && (
                <ConfirmDialog
                    title="Delete this task?"
                    message={'"' + dialog.card.title + '" will be removed from this board. You can restore it with Undo.'}
                    onConfirm={deleteCard}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.type === "add-column" && (
                <AddColumnDialog onSave={addColumn} onClose={() => setDialog(null)} />
            )}
            <Toast message={toast} />
        </div>
    );
};

export default Home;
