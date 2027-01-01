// index.jsx - Lets learners switch among safe, fictional demo identities.
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getDemoSessionAction, updateDemoSessionAction } from "@/lib/server/actions.js";
import styles from "./styles.module.css";

export const AccountMenu = ({ users }) => {
    const [state, updateSession, pending] = useActionState(updateDemoSessionAction, { ok: true, user: null, message: "" });
    const [sessionUser, setSessionUser] = useState(null);
    const menuRef = useRef(null);

    useEffect(() => {
        if (state.ok && state.message) menuRef.current?.removeAttribute("open");
    }, [state]);

    useEffect(() => {
        let current = true;
        getDemoSessionAction().then(({ user: savedUser }) => {
            if (current) setSessionUser(savedUser);
        });
        return () => { current = false; };
    }, []);

    const activeUser = state.ok && state.message ? state.user : sessionUser;

    return (
        <details className={styles.menu} ref={menuRef}>
            <summary aria-label={activeUser ? `Demo account: ${activeUser.name}` : "Choose a demo account"}>
                {activeUser ? <><Image src={activeUser.avatar} alt="" width={32} height={32} /><span>{activeUser.name}</span></> : <span>Try a demo account</span>}
            </summary>
            <div className={styles.panel}>
                <p className={styles.panelTitle}>{activeUser ? "Switch demo identity" : "Explore as a fictional member"}</p>
                {users.map((person) => (
                    <form key={person.id} action={updateSession}>
                        <input type="hidden" name="userId" value={person.id} />
                        <input type="hidden" name="intent" value="signIn" />
                        <button className={styles.accountChoice} type="submit" disabled={pending}>
                            <Image src={person.avatar} alt="" width={34} height={34} />
                            <span><strong>{person.name}</strong><small>{person.role}</small></span>
                        </button>
                    </form>
                ))}
                {activeUser && <form action={updateSession}><input type="hidden" name="intent" value="signOut" /><button className={styles.signOut} type="submit">Sign out of demo</button></form>}
                <p className={styles.note} aria-live="polite">{state.message || "No real password or account is used."}</p>
            </div>
        </details>
    );
};
