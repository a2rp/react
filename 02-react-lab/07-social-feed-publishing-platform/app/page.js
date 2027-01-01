// page.js - Streams the server-rendered feed and introduces the Fieldnote workflow.
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { CommunityRail } from "@/components/communityRail/index.jsx";
import { ConnectivityBadge } from "@/components/connectivityBadge/index.jsx";
import { FeedStream } from "@/components/feedStream/index.jsx";
import { getCurrentUser } from "@/lib/server/session.js";
import styles from "./page.module.css";

const FeedFallback = () => <div className={styles.spinner} role="status" aria-label="Loading feed" />;

export default async function HomePage() {
    const user = await getCurrentUser();
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>A SMALL SPACE FOR GOOD IDEAS</p>
                    <h1>Share what you are <em>noticing.</em></h1>
                    <p className={styles.lead}>Fieldnote is a thoughtful corner for useful work, honest questions, and the people behind them.</p>
                    <div className={styles.heroActions}>
                        <Link href="/write">Write a note <span aria-hidden="true">↗</span></Link>
                        <span>{user ? `Reading as ${user.name}` : "A fictional demo community"}</span>
                    </div>
                    <div className={styles.connection}><ConnectivityBadge /></div>
                </div>
                <div className={styles.heroArt} aria-label="Illustration of a writer's desk">
                    <Image src="/covers/desk.svg" alt="A notebook, leaf, and pen on a warm desk" width={900} height={620} priority />
                    <span>Ideas grow when we share them.</span>
                </div>
            </section>
            <div className={styles.columns}>
                <section className={styles.feed} aria-labelledby="feed-heading">
                    <div className={styles.feedHeading}>
                        <div><p className={styles.eyebrow}>THE COMMONPLACE</p><h2 id="feed-heading">Latest notes</h2></div>
                        <span>Fresh thoughts from the community</span>
                    </div>
                    <Suspense fallback={<FeedFallback />}>
                        <FeedStream userId={user?.id} />
                    </Suspense>
                </section>
                <CommunityRail />
            </div>
        </main>
    );
}
