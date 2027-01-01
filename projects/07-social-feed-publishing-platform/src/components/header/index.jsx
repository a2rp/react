// index.jsx - Shows the Fieldnote brand, main navigation, and demo identity switch.
import Link from "next/link";
import Image from "next/image";
import { AccountMenu } from "@/components/accountMenu/index.jsx";
import { demoUsers } from "@/data/seed.js";
import styles from "./styles.module.css";

export const Header = () => {
    return (
        <header className={styles.header}>
            <Link className={styles.brand} href="/" aria-label="Fieldnote home">
                <Image src="/logo.png" alt="" width={42} height={42} priority />
                <span>Fieldnote</span>
            </Link>
            <nav className={styles.nav} aria-label="Main navigation">
                <Link href="/">The feed</Link>
                <Link href="/tag/design">Topics</Link>
                <Link href="/guide">Guide</Link>
                <Link className={styles.writeLink} href="/write">Write a note <span aria-hidden="true">↗</span></Link>
            </nav>
            <AccountMenu users={demoUsers} />
        </header>
    );
};
