// index.jsx - hosts accessible portal dialogs for cards and columns.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const PortalDialog = ({ title, descriptionId, onClose, children, danger = false }) => {
    const dialogRef = useRef(null);
    const closeRef = useRef(onClose);
    useEffect(() => {
        closeRef.current = onClose;
    });

    useEffect(() => {
        const previousFocus = document.activeElement;
        const dialog = dialogRef.current;
        const firstControl = dialog?.querySelector("[data-autofocus], button, input, select, textarea");
        firstControl?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeRef.current?.();
            }
            if (event.key !== "Tab" || !dialog) return;

            const controls = [...dialog.querySelectorAll(
                'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
            )];
            if (controls.length === 0) {
                event.preventDefault();
                dialog.focus();
                return;
            }
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                previousFocus.focus();
            } else {
                document.getElementById("board-title")?.focus();
            }
        };
    }, []);

    return createPortal(
        <div
            className={styles.backdrop}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose?.();
            }}
        >
            <section
                ref={dialogRef}
                className={styles.dialog + (danger ? " " + styles.danger : "")}
                role="dialog"
                aria-modal="true"
                aria-labelledby="board-dialog-title"
                aria-describedby={descriptionId}
                tabIndex={-1}
            >
                <header className={styles.dialogHeader}>
                    <h2 id="board-dialog-title">{title}</h2>
                    <button
                        type="button"
                        className={styles.closeButton}
                        aria-label="Close dialog"
                        data-title="Close dialog"
                        onClick={onClose}
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </header>
                {children}
            </section>
        </div>,
        document.body,
    );
};

const TaskFormDialog = ({ card, columns, defaultColumnId, onSave, onClose }) => {
    const [form, setForm] = useState(() => ({
        title: card?.title ?? "",
        description: card?.description ?? "",
        columnId: card?.columnId ?? defaultColumnId,
        label: card?.label ?? "Planning",
        owner: card?.owner ?? "Maya Chen",
        dueDate: card?.dueDate ?? "",
        priority: card?.priority ?? "Medium",
    }));
    const [error, setError] = useState("");

    const update = (key) => (event) =>
        setForm((current) => ({ ...current, [key]: event.target.value }));

    const submit = (event) => {
        event.preventDefault();
        if (!form.title.trim()) {
            setError("Add a short task title before saving.");
            return;
        }
        onSave({ ...form, title: form.title.trim() });
    };

    return (
        <PortalDialog
            title={card ? "Edit task details" : "Add a task"}
            descriptionId="task-form-help"
            onClose={onClose}
        >
            <form className={styles.form} onSubmit={submit}>
                <p id="task-form-help" className={styles.formHelp}>
                    Give the team enough context to take the next step.
                </p>
                <label className={styles.fullField}>
                    Task title
                    <input
                        data-autofocus
                        value={form.title}
                        onChange={update("title")}
                        maxLength={90}
                        placeholder="For example, review the first draft"
                    />
                </label>
                <label className={styles.fullField}>
                    Description
                    <textarea
                        rows="3"
                        value={form.description}
                        onChange={update("description")}
                        maxLength={260}
                        placeholder="What does done look like?"
                    />
                </label>
                <div className={styles.fieldGrid}>
                    {!card && (
                        <label>
                            Column
                            <select value={form.columnId} onChange={update("columnId")}>
                                {columns.map((column) => (
                                    <option key={column.id} value={column.id}>{column.title}</option>
                                ))}
                            </select>
                        </label>
                    )}
                    <label>
                        Label
                        <select value={form.label} onChange={update("label")}>
                            {["Planning", "Research", "Design", "Build", "Quality"].map((label) => (
                                <option key={label} value={label}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Owner
                        <select value={form.owner} onChange={update("owner")}>
                            {["Maya Chen", "Noah Patel", "Leo Martin", "Inez Park"].map((owner) => (
                                <option key={owner} value={owner}>{owner}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Due date
                        <input type="date" value={form.dueDate} onChange={update("dueDate")} />
                    </label>
                    <label>
                        Priority
                        <select value={form.priority} onChange={update("priority")}>
                            {["Low", "Medium", "High"].map((priority) => (
                                <option key={priority} value={priority}>{priority}</option>
                            ))}
                        </select>
                    </label>
                </div>
                {error && <p className={styles.formError} role="alert">{error}</p>}
                <div className={styles.dialogActions}>
                    <button className={styles.secondaryButton} type="button" onClick={onClose}>
                        Cancel
                    </button>
                    <button className={styles.primaryButton} type="submit">
                        {card ? "Save changes" : "Create task"}
                    </button>
                </div>
            </form>
        </PortalDialog>
    );
};

const TaskDetailsDialog = ({ card, columnTitle, onEdit, onDelete, onClose }) => {
    if (!card) return null;

    return (
        <PortalDialog
            title={card.title}
            descriptionId="task-details-copy"
            onClose={onClose}
        >
            <div className={styles.details}>
                <p id="task-details-copy" className={styles.detailsCopy}>
                    {card.description || "No description has been added yet."}
                </p>
                <dl className={styles.detailGrid}>
                    <div><dt>Column</dt><dd>{columnTitle}</dd></div>
                    <div><dt>Owner</dt><dd>{card.owner}</dd></div>
                    <div><dt>Label</dt><dd>{card.label}</dd></div>
                    <div><dt>Priority</dt><dd>{card.priority}</dd></div>
                    <div>
                        <dt>Due date</dt>
                        <dd>{card.dueDate || "No due date"}</dd>
                    </div>
                </dl>
                <div className={styles.dialogActions}>
                    <button className={styles.secondaryButton} type="button" onClick={() => onDelete(card)}>
                        Delete task
                    </button>
                    <button className={styles.primaryButton} type="button" onClick={() => onEdit(card)}>
                        Edit details
                    </button>
                </div>
            </div>
        </PortalDialog>
    );
};

const ConfirmDialog = ({ title, message, confirmLabel = "Delete", onConfirm, onClose }) => (
    <PortalDialog
        title={title}
        descriptionId="confirm-dialog-copy"
        onClose={onClose}
        danger
    >
        <div className={styles.confirmBody}>
            <p id="confirm-dialog-copy">{message}</p>
            <div className={styles.dialogActions}>
                <button className={styles.secondaryButton} type="button" onClick={onClose} data-autofocus>
                    Keep it
                </button>
                <button className={styles.dangerButton} type="button" onClick={onConfirm}>
                    {confirmLabel}
                </button>
            </div>
        </div>
    </PortalDialog>
);

const AddColumnDialog = ({ onSave, onClose }) => {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");

    const submit = (event) => {
        event.preventDefault();
        if (!title.trim()) {
            setError("Give this column a name.");
            return;
        }
        onSave(title.trim());
    };

    return (
        <PortalDialog title="Add a column" descriptionId="column-form-help" onClose={onClose}>
            <form className={styles.form} onSubmit={submit}>
                <p id="column-form-help" className={styles.formHelp}>
                    Add a stage that fits this board's workflow.
                </p>
                <label className={styles.fullField}>
                    Column name
                    <input
                        data-autofocus
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        maxLength={32}
                        placeholder="For example, Waiting for review"
                    />
                </label>
                {error && <p className={styles.formError} role="alert">{error}</p>}
                <div className={styles.dialogActions}>
                    <button className={styles.secondaryButton} type="button" onClick={onClose}>
                        Cancel
                    </button>
                    <button className={styles.primaryButton} type="submit">Add column</button>
                </div>
            </form>
        </PortalDialog>
    );
};

export { AddColumnDialog, ConfirmDialog, TaskDetailsDialog, TaskFormDialog };
