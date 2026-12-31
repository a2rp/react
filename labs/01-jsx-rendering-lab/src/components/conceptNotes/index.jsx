// src/components/conceptNotes/index.jsx - Explains the JSX rules learners can see in the demo.
import styles from "./styles.module.css";

const concepts = [
    {
        number: "01",
        title: "JSX is a JavaScript description of UI",
        body: "A component returns a tree of elements. JSX makes that tree readable, and the build step turns it into JavaScript the browser can run.",
        example: "return <article>...</article>;",
    },
    {
        number: "02",
        title: "Braces insert expressions",
        body: "Use curly braces for values and expressions. JSX attributes use JavaScript naming, such as className and htmlFor.",
        example: "<h3>{memberName || \"New member\"}</h3>",
    },
    {
        number: "03",
        title: "Conditions and lists make output flexible",
        body: "A ternary chooses between two values. The && operator can include optional content, while map() turns each list item into JSX with a stable key.",
        example: "items.map((item) => <li key={item}>{item}</li>)",
    },
];

const ConceptNotes = () => {
    return (
        <section className={styles.section} id="patterns" aria-labelledby="patterns-heading">
            <div className={styles.intro}>
                <p className={styles.eyebrow}>A quick reading guide</p>
                <h2 id="patterns-heading">What to notice in JSX</h2>
                <p>
                    Read the opening and closing tags as structure, then look for the JavaScript expressions that provide the changing content.
                </p>
            </div>

            <div className={styles.conceptGrid}>
                {concepts.map((concept) => (
                    <article className={styles.conceptCard} key={concept.number}>
                        <span className={styles.number}>{concept.number}</span>
                        <h3>{concept.title}</h3>
                        <p>{concept.body}</p>
                        <code>{concept.example}</code>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default ConceptNotes;
