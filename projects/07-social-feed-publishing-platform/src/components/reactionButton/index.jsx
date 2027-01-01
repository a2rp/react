// index.jsx - Shows a reversible optimistic reaction while a server action runs.
"use client";

import { useActionState, useOptimistic, useTransition } from "react";
import { FiHeart } from "react-icons/fi";
import { toggleLikeAction } from "@/lib/server/actions.js";
import styles from "./styles.module.css";

export const ReactionButton = ({ postId, liked, count }) => {
    const [state, formAction, pending] = useActionState(toggleLikeAction, { ok: true, liked, count, message: "" });
    const [optimistic, setOptimistic] = useOptimistic(state, (_current, next) => next);
    const [, startTransition] = useTransition();

    const submitReaction = (formData) => {
        const next = { ok: true, liked: !optimistic.liked, count: optimistic.count + (optimistic.liked ? -1 : 1), message: "" };
        startTransition(() => {
            setOptimistic(next);
            formAction(formData);
        });
    };

    return (
        <form action={submitReaction} className={styles.form}>
            <input type="hidden" name="postId" value={postId} />
            <button className={optimistic.liked ? styles.liked : styles.button} type="submit" aria-pressed={optimistic.liked} disabled={pending}>
                <FiHeart aria-hidden="true" />
                <span>{optimistic.count}</span>
                <span className={styles.srOnly}>{optimistic.liked ? "Remove reaction" : "Add reaction"}</span>
            </button>
            {state.message && !state.ok && <span className={styles.message} role="status">{state.message}</span>}
        </form>
    );
};
