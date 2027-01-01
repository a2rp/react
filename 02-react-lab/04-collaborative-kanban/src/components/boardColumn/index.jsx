// index.jsx - renders one editable column and its reorderable task cards.
import { useEffect, useRef, useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiArrowUp,
    FiEdit2,
    FiExternalLink,
    FiPlus,
    FiTrash2,
} from "react-icons/fi";
import styles from "./styles.module.css";

const IconButton = ({ label, onClick, disabled, icon }) => (
    <button
        type="button"
        className={styles.iconButton}
        aria-label={label}
        data-title={label}
        onClick={onClick}
        disabled={disabled}
    >
        {icon}
    </button>
);

const TaskCard = ({
    card,
    position,
    visibleCount,
    columnIndex,
    columnCount,
    onOpen,
    onUpdateTitle,
    onDelete,
    onMoveColumn,
    onReorder,
    onDragStart,
    onDrop,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(card.title);
    const inputRef = useRef(null);
    const cancelInlineEdit = useRef(false);

    useEffect(() => {
        if (isEditing) inputRef.current?.focus();
    }, [isEditing]);

    const saveTitle = () => {
        const nextTitle = title.trim();
        if (cancelInlineEdit.current) {
            cancelInlineEdit.current = false;
            setIsEditing(false);
            return;
        }
        if (nextTitle) onUpdateTitle(card.id, nextTitle);
        else setTitle(card.title);
        setIsEditing(false);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            saveTitle();
        }
        if (event.key === "Escape") {
            setTitle(card.title);
            setIsEditing(false);
        }
    };

    const initials = card.owner
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <article
            className={styles.card}
            draggable={!isEditing}
            onDragStart={(event) => onDragStart(event, card.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onDrop(card.id, position);
            }}
        >
            <div className={styles.cardTopline}>
                <span className={styles.label}>{card.label}</span>
                <span className={styles.priority + " " + styles[card.priority.toLowerCase()]}>
                    {card.priority}
                </span>
            </div>
            <div className={styles.titleRow}>
                {isEditing ? (
                    <input
                        ref={inputRef}
                        className={styles.inlineInput}
                        value={title}
                        aria-label={"Edit task title: " + card.title}
                        onChange={(event) => setTitle(event.target.value)}
                        onBlur={saveTitle}
                        onKeyDown={handleKeyDown}
                        maxLength={90}
                    />
                ) : (
                    <button
                        className={styles.titleButton}
                        type="button"
                        onClick={() => onOpen(card)}
                    >
                        {card.title}
                    </button>
                )}
            </div>
            <p className={styles.description}>{card.description}</p>
            <div className={styles.cardMeta}>
                <span className={styles.owner}>
                    <span className={styles.avatar} aria-hidden="true">{initials}</span>
                    {card.owner}
                </span>
                <span className={styles.dueDate}>
                    {card.dueDate
                        ? new Date(card.dueDate + "T12:00:00").toLocaleDateString("en", { month: "short", day: "numeric" })
                        : "No date"}
                </span>
            </div>
            <div className={styles.cardActions}>
                <div className={styles.moveActions} aria-label="Move task">
                    <IconButton label="Move to earlier column" icon={<FiArrowLeft aria-hidden="true" />} disabled={columnIndex === 0} onClick={() => onMoveColumn(card.id, -1)} />
                    <IconButton label="Move to later column" icon={<FiArrowRight aria-hidden="true" />} disabled={columnIndex === columnCount - 1} onClick={() => onMoveColumn(card.id, 1)} />
                    <IconButton label="Move earlier in this column" icon={<FiArrowUp aria-hidden="true" />} disabled={position === 0} onClick={() => onReorder(card.id, -1)} />
                    <IconButton label="Move later in this column" icon={<FiArrowDown aria-hidden="true" />} disabled={position === visibleCount - 1} onClick={() => onReorder(card.id, 1)} />
                </div>
                <div className={styles.editActions}>
                    <IconButton
                        label="Edit title inline"
                        icon={<FiEdit2 aria-hidden="true" />}
                        onClick={() => {
                            setTitle(card.title);
                            setIsEditing(true);
                        }}
                    />
                    <IconButton label={"Open details for " + card.title} icon={<FiExternalLink aria-hidden="true" />} onClick={() => onOpen(card)} />
                    <IconButton label={"Delete " + card.title} icon={<FiTrash2 aria-hidden="true" />} onClick={() => onDelete(card)} />
                </div>
            </div>
        </article>
    );
};

const BoardColumn = ({
    column,
    cards,
    columnIndex,
    columnCount,
    onAddCard,
    onRename,
    onOpenCard,
    onUpdateTitle,
    onDeleteCard,
    onMoveColumn,
    onReorder,
    onDragStart,
    onDropCard,
}) => {
    const [isRenaming, setIsRenaming] = useState(false);
    const [title, setTitle] = useState(column.title);
    const renameRef = useRef(null);

    useEffect(() => {
        if (isRenaming) renameRef.current?.focus();
    }, [isRenaming]);

    const saveColumn = () => {
        const nextTitle = title.trim();
        if (nextTitle) onRename(column.id, nextTitle);
        else setTitle(column.title);
        setIsRenaming(false);
    };

    return (
        <section
            className={styles.column}
            aria-labelledby={"column-title-" + column.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                if (event.target !== event.currentTarget) return;
                event.preventDefault();
                onDropCard(null, column.id, cards.length);
            }}
        >
            <header className={styles.columnHeader}>
                <div className={styles.columnName}>
                    <span className={styles.columnDot} />
                    {isRenaming ? (
                        <input
                            ref={renameRef}
                            className={styles.renameInput}
                            value={title}
                            aria-label="Rename column"
                            onChange={(event) => setTitle(event.target.value)}
                            onBlur={saveColumn}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") saveColumn();
                                if (event.key === "Escape") {
                                    setTitle(column.title);
                                    setIsRenaming(false);
                                }
                            }}
                            maxLength={32}
                        />
                    ) : (
                        <button
                            type="button"
                            className={styles.columnTitle}
                            id={"column-title-" + column.id}
                            onClick={() => {
                                setTitle(column.title);
                                setIsRenaming(true);
                            }}
                            aria-label={"Rename " + column.title + " column"}
                        >
                            {column.title}
                        </button>
                    )}
                    <span className={styles.cardCount}>{cards.length}</span>
                </div>
                <button
                    type="button"
                    className={styles.addButton}
                    data-title={"Add card to " + column.title}
                    aria-label={"Add card to " + column.title}
                    onClick={() => onAddCard(column.id)}
                >
                    <FiPlus aria-hidden="true" />
                </button>
            </header>
            <div
                className={styles.cardList}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                    event.preventDefault();
                    if (event.target === event.currentTarget) {
                        onDropCard(null, column.id, cards.length);
                    }
                }}
            >
                {cards.length > 0 ? (
                    cards.map((card, position) => (
                        <TaskCard
                            key={card.id}
                            card={card}
                            position={position}
                            visibleCount={cards.length}
                            columnIndex={columnIndex}
                            columnCount={columnCount}
                            onOpen={onOpenCard}
                            onUpdateTitle={onUpdateTitle}
                            onDelete={onDeleteCard}
                            onMoveColumn={onMoveColumn}
                            onReorder={onReorder}
                            onDragStart={onDragStart}
                            onDrop={(beforeId, index) => onDropCard(beforeId, column.id, index)}
                        />
                    ))
                ) : (
                    <div className={styles.emptyColumn}>
                        <span>No matching cards.</span>
                        <span>Drop work here or add a card.</span>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BoardColumn;