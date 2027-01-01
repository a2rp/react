// index.jsx - Restricts edit and delete controls to the verified post author.
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { deletePostAction, editPostAction } from "@/lib/server/actions.js";
import { demoTags } from "@/data/topics.js";
import styles from "./styles.module.css";

const SaveButton = () => {
    const { pending } = useFormStatus();
    return <button type="submit" disabled={pending}>{pending ? "Saving..." : "Save changes"}</button>;
};

const DeleteButton = () => {
    const { pending } = useFormStatus();
    return <button className={styles.delete} type="submit" disabled={pending}>{pending ? "Removing..." : "Delete note"}</button>;
};

export const PostManager = ({ post }) => {
    const editActionForPost = editPostAction.bind(null, post.id);
    const [editState, editAction] = useActionState(editActionForPost, { ok: true, message: "" });
    const [deleteState, deleteAction, deleting] = useActionState(deletePostAction, { ok: true, message: "" });

    return (
        <section className={styles.manage} aria-label="Manage your note">
            <details>
                <summary>Edit this note</summary>
                <form className={styles.form} action={editAction}>
                    <label htmlFor="edit-title">Title</label>
                    <input id="edit-title" name="title" defaultValue={post.title} minLength="8" maxLength="120" required />
                    <label htmlFor="edit-tag">Topic</label>
                    <select id="edit-tag" name="tag" defaultValue={post.tags[0]}>
                        {demoTags.map((tag) => <option key={tag} value={tag}>#{tag}</option>)}
                    </select>
                    <label htmlFor="edit-body">Note</label>
                    <textarea id="edit-body" name="body" defaultValue={post.body} minLength="30" maxLength="4000" rows="7" required />
                    {editState.message && <p className={editState.ok ? styles.success : styles.error} role={editState.ok ? "status" : "alert"}>{editState.message}</p>}
                    <SaveButton />
                </form>
            </details>
            <form className={styles.deleteForm} action={deleteAction}>
                <input type="hidden" name="postId" value={post.id} />
                {deleteState.message && <span role="alert">{deleteState.message}</span>}
                {deleting && <span className={styles.srOnly} aria-live="polite">Removing note</span>}
                <DeleteButton />
            </form>
        </section>
    );
};
