// index.jsx - Introduces a few fictional writers and topics beside the feed.
import Link from "next/link";
import Image from "next/image";
import { demoTags } from "@/data/seed.js";
import { getUsers } from "@/lib/server/store.js";
import styles from "./styles.module.css";

export const CommunityRail = async () => {
    const users = await getUsers();
    return (
        <aside className={styles.rail} aria-label="Community">
            <section className={styles.panel}>
                <div className={styles.panelHeading}><p className={styles.eyebrow}>GOOD COMPANY</p><h2>People to read</h2></div>
                <div className={styles.people}>
                    {users.map((user) => (
                        <Link className={styles.person} href={`/author/${user.handle}`} key={user.id}>
                            <Image src={user.avatar} alt="" width={42} height={42} />
                            <span><strong>{user.name}</strong><small>{user.role}</small></span>
                        </Link>
                    ))}
                </div>
            </section>
            <section className={styles.panel}>
                <div className={styles.panelHeading}><p className={styles.eyebrow}>FIND YOUR THREAD</p><h2>Topics</h2></div>
                <div className={styles.tags}>
                    {demoTags.map((tag) => <Link key={tag} href={`/tag/${tag}`}>#{tag}</Link>)}
                </div>
            </section>
            <p className={styles.notice}>A private-feeling demo space with fictional members and local-only notes.</p>
        </aside>
    );
};
