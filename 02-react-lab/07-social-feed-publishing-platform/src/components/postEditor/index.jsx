// index.jsx - Validates a new story through a server action and pending form state.
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPostAction } from "@/lib/server/actions.js";
import { demoTags } from "@/data/topics.js";
import styles from "./styles.module.css";

const PublishButton = () => {
    const { pending } = useFormStatus();
    return <button className={styles.submit} type="submit" disabled={pending}>{pending ? "Saving your note..." : "Publish note"}</button>;
};

export const PostEditor = ({ user }) => {
    const [state, action, pending] = useActionState(createPostAction, { ok: true, message: "" });
    if (!user) {
        return <div className={styles.signInNotice}><h2>Choose a demo account first</h2><p>The account switcher in the header lets you publish as one of the fictional community members.</p></div>;
    }

    return (
        <form className={styles.form} action={action}>
            <label htmlFor="title">A clear title</label>
            <input id="title" name="title" minLength="8" maxLength="120" required placeholder="What have you been noticing?" />
            <div className={styles.row}>
                <label htmlFor="tag">Topic</label>
                <select id="tag" name="tag" defaultValue={demoTags[0]}>
                    {demoTags.map((tag) => <option key={tag} value={tag}>#{tag}</option>)}
                </select>
            </div>
            <label htmlFor="body">Your note</label>
            <textarea id="body" name="body" minLength="30" maxLength="4000" required rows="10" placeholder="Share the useful detail, the question, or the small change that taught you something." />
            <div className={styles.formFooter}>
                <span>Plain text, 30 to 4,000 characters. No HTML is rendered.</span>
                <PublishButton />
            </div>
            {!state.ok && <p className={styles.error} role="alert">{state.message}</p>}
            <span className={styles.srOnly} aria-live="polite">{pending ? "Publishing note" : ""}</span>
        </form>
    );
};
