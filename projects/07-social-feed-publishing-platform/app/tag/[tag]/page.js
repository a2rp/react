// page.js - Lists matching notes for one approved topic.
import Link from "next/link";
import { Suspense } from "react";
import { FeedStream } from "@/components/feedStream/index.jsx";
import { demoTags } from "@/data/seed.js";
import { getCurrentUser } from "@/lib/server/session.js";
import styles from "./page.module.css";

export async function generateMetadata({ params }) {
    const { tag } = await params;
    return { title: demoTags.includes(tag) ? `#${tag}` : "Topic not found" };
}

const TopicFallback = () => <div className={styles.spinner} role="status" aria-label="Loading topic notes" />;

export default async function TopicPage({ params }) {
    const { tag } = await params;
    const user = await getCurrentUser();
    if (!demoTags.includes(tag)) return <main className={styles.main}><h1>That topic is not part of this demo.</h1><Link href="/tag/design">Browse design notes</Link></main>;
    return (
        <main className={styles.main}>
            <Link className={styles.back} href="/">← Back to the feed</Link>
            <header className={styles.heading}><p>FOLLOW A THREAD</p><h1>#{tag}</h1><span>Notes and conversations filed under this topic.</span></header>
            <Suspense fallback={<TopicFallback />}><FeedStream userId={user?.id} tag={tag} /></Suspense>
        </main>
    );
}
