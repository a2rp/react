// src/components/jsxSnippet/index.jsx - Shows the JSX patterns used by the live preview.
import styles from "./styles.module.css";

const JsxSnippet = ({ memberName, isAvailable, showSchedule }) => {
    // JSON.stringify keeps the displayed JavaScript string valid for quotes and line breaks.
    const code = `const memberName = ${JSON.stringify(memberName)};
const isAvailable = ${isAvailable};
const showSchedule = ${showSchedule};
const strengths = ["Planning", "Listening", "Teamwork"];

function MemberCard() {
  return (
    <article className={styles.memberCard}>
      <h3>{memberName || "New member"}</h3>
      <p>{isAvailable ? "Available this week" : "Taking a break"}</p>
      {showSchedule && <p>Next shift: Saturday, 9:00 AM</p>}
      <ul>
        {strengths.map((strength) => (
          <li key={strength}>{strength}</li>
        ))}
      </ul>
    </article>
  );
}`;

    return (
        <section className={styles.section} aria-labelledby="snippet-heading">
            <div className={styles.sectionHeading}>
                <div>
                    <p className={styles.eyebrow}>03 / Read the source</p>
                    <h3 id="snippet-heading">The JSX behind the preview</h3>
                </div>
                <span className={styles.language}>JSX</span>
            </div>

            <p className={styles.description}>
                The values above are plain JavaScript. Braces place expressions inside the JSX tree.
            </p>

            <pre className={styles.codeBlock}>
                <code>{code}</code>
            </pre>
        </section>
    );
};

export default JsxSnippet;
