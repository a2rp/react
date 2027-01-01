// not-found.js - Handles unknown stories, writers, and routes with a clear return path.
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
    return (
        <main className={styles.main}>
            <p>THIS NOTE GOT LOST</p>
            <h1>The page is not here.</h1>
            <span>It may have been removed, or the link may be a little off.</span>
            <Link href="/">Return to the feed</Link>
        </main>
    );
}
