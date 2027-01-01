// error.js - Gives readers a small, accessible recovery path when a route fails.
"use client";

import Link from "next/link";
import styles from "./error.module.css";

export default function ErrorPage({ reset }) {
    return (
        <main className={styles.main}>
            <p className={styles.eyebrow}>A MOMENTARY PAUSE</p>
            <h1>This page could not load just now.</h1>
            <p>Your local notes are still safe. Try the request again or return to the feed.</p>
            <div><button type="button" onClick={() => reset()}>Try again</button><Link href="/">Back to the feed</Link></div>
        </main>
    );
}
