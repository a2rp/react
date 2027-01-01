// index.jsx - Adds a validated nested reply through a server action.
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { addCommentAction } from "@/lib/server/actions.js";
import styles from "./styles.module.css";

const ReplyButton = () => {
    const { pending } = useFormStatus();
    return <button type="submit" disabled={pending}>{pending ? "Sending..." : "Reply"}</button>;
};

export const CommentForm = ({ postId, parentId = null, user }) => {
    const actionWithContext = addCommentAction.bind(null, postId, parentId);
    const [state, action, pending] = useActionState(actionWithContext, { ok: true, message: "" });
    if (!user) return <p className={styles.signIn}>Choose a demo account to reply.</p>;

    return (
        <form className={styles.form} action={action}>
            <label className={styles.srOnly} htmlFor={`reply-${postId}-${parentId || "new"}`}>Write a reply</label>
            <textarea id={`reply-${postId}-${parentId || "new"}`} name="body" maxLength="800" rows="2" required placeholder="Add a thoughtful reply..." />
            <div className={styles.formFooter}><span aria-live="polite">{state.message}</span><ReplyButton /></div>
            {pending && <span className={styles.srOnly} aria-live="polite">Sending reply</span>}
            {!state.ok && <p className={styles.error} role="alert">{state.message}</p>}
        </form>
    );
};
