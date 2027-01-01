// page.js - Shows the publishing form and its server-verified author state.
import Link from "next/link";
import { PostEditor } from "@/components/postEditor/index.jsx";
import { getCurrentUser } from "@/lib/server/session.js";
import styles from "./page.module.css";

export const metadata = { title: "Write a note" };

export default async function WritePage() {
    const user = await getCurrentUser();
    return (
        <main className={styles.main}>
            <Link className={styles.back} href="/">← Back to the feed</Link>
            <header className={styles.heading}>
                <p>YOUR SPACE TO THINK OUT LOUD</p>
                <h1>Write a note.</h1>
                <span>Share a useful observation, a question you are sitting with, or a small lesson from the week.</span>
            </header>
            {user && <p className={styles.authorLine}>Publishing as <strong>{user.name}</strong>. The server checks this signed demo session again when you submit.</p>}
            <PostEditor user={user} />
            <p className={styles.disclaimer}>Notes stay on this local development server. They are not uploaded to a social network.</p>
        </main>
    );
}
