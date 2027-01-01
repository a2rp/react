// index.jsx - Loads the server-rendered feed inside a Suspense boundary.
import Link from "next/link";
import { PostCard } from "@/components/postCard/index.jsx";
import { getFeed, readStore } from "@/lib/server/store.js";
import styles from "./styles.module.css";

export const FeedStream = async ({ userId, tag, authorId }) => {
    const [posts, state] = await Promise.all([getFeed({ tag, authorId }), readStore()]);
    if (!posts.length) {
        return <div className={styles.empty}><p>No notes in this corner yet.</p><Link href="/write">Start the first conversation</Link></div>;
    }

    return (
        <div className={styles.list}>
            {posts.map((post) => (
                <PostCard key={post.id} post={post} userId={userId} commentCount={state.comments.filter((comment) => comment.postId === post.id).length} />
            ))}
        </div>
    );
};
