// page.js - Shows a writer profile while streaming a use()-read statistics Promise.
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AuthorStats } from "@/components/authorStats/index.jsx";
import { FeedStream } from "@/components/feedStream/index.jsx";
import { demoUsers } from "@/data/seed.js";
import { getCurrentUser } from "@/lib/server/session.js";
import { getAuthorStats } from "@/lib/server/store.js";
import styles from "./page.module.css";

export async function generateMetadata({ params }) {
    const { handle } = await params;
    const author = demoUsers.find((user) => user.handle === handle);
    return { title: author ? `${author.name}'s notes` : "Writer not found" };
}

const StatsFallback = () => <span className={styles.statsSpinner} role="status" aria-label="Loading writer stats" />;

export default async function AuthorPage({ params }) {
    const { handle } = await params;
    const author = demoUsers.find((user) => user.handle === handle);
    if (!author) notFound();
    const statsPromise = getAuthorStats(handle);
    const user = await getCurrentUser();
    return (
        <main className={styles.main}>
            <Link className={styles.back} href="/">← Back to the feed</Link>
            <section className={styles.profile}>
                <Image src={author.avatar} alt={`Portrait of ${author.name}`} width={96} height={96} />
                <div><p className={styles.eyebrow}>A FIELDNOTE WRITER</p><h1>{author.name}</h1><p className={styles.role}>{author.role}</p><p className={styles.bio}>{author.bio}</p><Suspense fallback={<StatsFallback />}><AuthorStats stats={statsPromise} /></Suspense></div>
            </section>
            <section className={styles.notes} aria-labelledby="author-notes"><h2 id="author-notes">Notes from {author.name.split(" ")[0]}</h2><Suspense fallback={<div className={styles.loading} role="status" aria-label="Loading notes" />}><FeedStream authorId={author.id} userId={user?.id} /></Suspense></section>
        </main>
    );
}
