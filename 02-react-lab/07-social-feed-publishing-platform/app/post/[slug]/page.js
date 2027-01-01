// page.js - Renders one note, checks its author, and opens the nested conversation.
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CommentThread } from "@/components/commentThread/index.jsx";
import { PostManager } from "@/components/postManager/index.jsx";
import { ReactionButton } from "@/components/reactionButton/index.jsx";
import { getCurrentUser } from "@/lib/server/session.js";
import { getPost } from "@/lib/server/store.js";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const formatDate = (value) => new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(new Date(value));

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = await getPost(slug);
    return post ? { title: post.title, description: post.body.slice(0, 155) } : { title: "Note not found" };
}

export default async function PostPage({ params }) {
    const { slug } = await params;
    const [post, user] = await Promise.all([getPost(slug), getCurrentUser()]);
    if (!post) notFound();
    return (
        <main className={styles.main}>
            <Link className={styles.back} href="/">← Back to the feed</Link>
            <article className={styles.article}>
                <Image className={styles.cover} src={post.image} alt="" width={1200} height={630} />
                <div className={styles.body}>
                    <div className={styles.tags}>{post.tags.map((tag) => <Link key={tag} href={`/tag/${tag}`}>#{tag}</Link>)}</div>
                    <h1>{post.title}</h1>
                    <div className={styles.byline}>
                        <Link href={`/author/${post.author.handle}`}><Image src={post.author.avatar} alt="" width={48} height={48} /><span><strong>{post.author.name}</strong><small>{post.author.role} · {formatDate(post.createdAt)}</small></span></Link>
                    </div>
                    <div className={styles.prose}>{post.body.split("\n\n").map((paragraph, index) => <p key={`${post.id}-${index}`}>{paragraph}</p>)}</div>
                    {post.updatedAt && <p className={styles.edited}>Updated {formatDate(post.updatedAt)}</p>}
                    <div className={styles.reaction}><ReactionButton postId={post.id} liked={post.likedBy.includes(user?.id)} count={post.likedBy.length} /><span>Thoughtful reactions keep a conversation moving.</span></div>
                    {user?.id === post.authorId && <PostManager post={post} />}
                </div>
            </article>
            <CommentThread comments={post.comments} postId={post.id} user={user} />
        </main>
    );
}
