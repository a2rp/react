// MarkdownPreview - Renders Markdown with safe HTML sanitization and safe external links.
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import styles from "./styles.module.css";

const MarkdownPreview = ({ markdown }) => (
    <article className={styles.preview} aria-label="Rendered Markdown preview">
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSanitize]}
            components={{
                a: ({ href = "", children, ...props }) => {
                    const external = /^https?:\/\//i.test(href);

                    return (
                        <a
                            href={href}
                            {...props}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                            {children}
                        </a>
                    );
                },
                pre: ({ children }) => <pre className={styles.codeBlock}>{children}</pre>,
                table: ({ children }) => (
                    <div className={styles.tableWrap}>
                        <table>{children}</table>
                    </div>
                ),
            }}
        >
            {markdown}
        </ReactMarkdown>
    </article>
);

export default MarkdownPreview;
