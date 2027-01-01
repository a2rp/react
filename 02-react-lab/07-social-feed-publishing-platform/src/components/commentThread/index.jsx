// index.jsx - Builds a nested conversation tree from flat server-owned comments.
import Link from "next/link";
import Image from "next/image";
import { demoUsers } from "@/data/seed.js";
import { CommentForm } from "@/components/commentForm/index.jsx";
import styles from "./styles.module.css";

const formatDate = (value) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value));

const CommentNode = ({ comment, replies, postId, user, depth = 0 }) => {
    const author = demoUsers.find((person) => person.id === comment.authorId);
    return (
        <li className={styles.comment} style={{ "--depth": Math.min(depth, 3) }}>
            <article>
                <div className={styles.meta}>
                    <Link href={`/author/${author.handle}`}><Image src={author.avatar} alt="" width={34} height={34} /><strong>{author.name}</strong></Link>
                    <time dateTime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
                </div>
                <p>{comment.body}</p>
                <details className={styles.reply}>
                    <summary>Reply</summary>
                    <CommentForm postId={postId} parentId={comment.id} user={user} />
                </details>
            </article>
            {replies.length > 0 && <ol>{replies.map((child) => <CommentNode key={child.id} comment={child} postId={postId} user={user} depth={depth + 1} replies={child.children} />)}</ol>}
        </li>
    );
};

export const CommentThread = ({ comments, postId, user }) => {
    const byParent = new Map();
    for (const comment of comments) {
        const parentKey = comment.parentId || "root";
        byParent.set(parentKey, [...(byParent.get(parentKey) || []), { ...comment, children: [] }]);
    }

    const root = byParent.get("root") || [];
    const attachChildren = (items) => items.map((item) => ({ ...item, children: attachChildren(byParent.get(item.id) || []) }));
    const tree = attachChildren(root);
    return (
        <section className={styles.thread} id="conversation" aria-labelledby="conversation-title">
            <div className={styles.heading}><p className={styles.eyebrow}>THE CONVERSATION</p><h2 id="conversation-title">Replies <span>{comments.length}</span></h2></div>
            <CommentForm postId={postId} user={user} />
            {tree.length ? <ol>{tree.map((comment) => <CommentNode key={comment.id} comment={comment} postId={postId} user={user} replies={comment.children} />)}</ol> : <p className={styles.empty}>No replies yet. Offer the first useful thought.</p>}
        </section>
    );
};
