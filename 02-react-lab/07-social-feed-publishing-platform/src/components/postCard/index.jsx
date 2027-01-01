// index.jsx - Presents one author, story, topic, and reaction from the feed.
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";
import { ReactionButton } from "@/components/reactionButton/index.jsx";
import styles from "./styles.module.css";

const formatDate = (value) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(value));

export const PostCard = ({ post, userId, commentCount = 0 }) => (
    <article className={styles.card}>
        <Link className={styles.coverLink} href={`/post/${post.slug}`} aria-label={`Read ${post.title}`}>
            <Image className={styles.cover} src={post.image} alt="" width={1200} height={630} />
        </Link>
        <div className={styles.content}>
            <div className={styles.meta}>
                <Link className={styles.author} href={`/author/${post.author.handle}`}>
                    <Image src={post.author.avatar} alt="" width={40} height={40} />
                    <span><strong>{post.author.name}</strong><small>{post.author.role} · {formatDate(post.createdAt)}</small></span>
                </Link>
                <Link className={styles.tag} href={`/tag/${post.tags[0]}`}>#{post.tags[0]}</Link>
            </div>
            <h2><Link href={`/post/${post.slug}`}>{post.title}<FiArrowUpRight aria-hidden="true" /></Link></h2>
            <p className={styles.excerpt}>{post.body.split("\n\n")[0]}</p>
            <div className={styles.actions}>
                <ReactionButton postId={post.id} liked={post.likedBy.includes(userId)} count={post.likedBy.length} />
                <Link className={styles.comments} href={`/post/${post.slug}#conversation`}><FiMessageCircle aria-hidden="true" /> {commentCount} replies</Link>
                <Link className={styles.readLink} href={`/post/${post.slug}`}>Read note</Link>
            </div>
        </div>
    </article>
);
