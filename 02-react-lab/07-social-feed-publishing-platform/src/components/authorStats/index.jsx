// index.jsx - Unwraps a server-created statistics Promise with React use().
"use client";

import { use } from "react";
import styles from "./styles.module.css";

export const AuthorStats = ({ stats }) => {
    const result = use(stats);
    return <p className={styles.stats}>{result.postCount} notes <span aria-hidden="true">·</span> {result.commentCount} replies</p>;
};
