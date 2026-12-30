/**
 * File: index.jsx
 * Purpose: Present one working pattern example with its interaction and accessibility notes.
 */
import { NavLink, useParams } from "react-router-dom";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";
import ExamplePanel from "../../components/examplePanel/index.jsx";
import PageIntro from "../../components/pageIntro/index.jsx";
import ConfirmationDialogExample from "../../components/confirmationDialogExample/index.jsx";
import ControlledFieldExample from "../../components/controlledFieldExample/index.jsx";
import DisclosureExample from "../../components/disclosureExample/index.jsx";
import KeyboardTabsExample from "../../components/keyboardTabsExample/index.jsx";
import SortableTableExample from "../../components/sortableTableExample/index.jsx";
import StatusMessageExample from "../../components/statusMessageExample/index.jsx";
import UncontrolledFormExample from "../../components/uncontrolledFormExample/index.jsx";
import NotFound from "../notFound/index.jsx";
import { categoryBySlug, patternBySlug, patterns } from "../../data/patterns.js";
import styles from "./styles.module.css";

const exampleComponents = {
    "disclosure-menu": DisclosureExample,
    "keyboard-tabs": KeyboardTabsExample,
    "controlled-field": ControlledFieldExample,
    "uncontrolled-form": UncontrolledFormExample,
    "status-message": StatusMessageExample,
    "confirmation-dialog": ConfirmationDialogExample,
    "sortable-table": SortableTableExample,
};

const PatternDetail = () => {
    const { patternSlug } = useParams();
    const pattern = patternBySlug(patternSlug);

    if (!pattern) {
        return <NotFound />;
    }

    const category = categoryBySlug(pattern.category);
    const Example = exampleComponents[pattern.slug];
    const currentIndex = patterns.findIndex((item) => item.slug === pattern.slug);
    const nextPattern = patterns[(currentIndex + 1) % patterns.length];

    return (
        <div className={styles.page}>
            <NavLink className={styles.backLink} to={`/library/${category.slug}`}>
                <TbArrowLeft aria-hidden="true" /> Back to {category.label}
            </NavLink>
            <PageIntro
                eyebrow={`${category.label} pattern`}
                title={pattern.name}
                description={pattern.summary}
            />

            <div className={styles.contentGrid}>
                <div className={styles.mainColumn}>
                    <ExamplePanel title="Working example">
                        <Example />
                    </ExamplePanel>
                    <section className={styles.conceptSection}>
                        <h2>What to notice</h2>
                        <p>This example keeps the interaction close to the component that owns it. Try every control with a keyboard as well as a pointer.</p>
                        <ul>
                            {pattern.concepts.map((concept) => <li key={concept}>{concept}</li>)}
                        </ul>
                    </section>
                </div>
                <aside className={styles.sideColumn} aria-label="Pattern notes">
                    <section className={styles.noteCard}>
                        <p className={styles.noteEyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Make the state clear</h2>
                        <p>Every action has a visible name, and interactive state is exposed to assistive technology where it matters.</p>
                    </section>
                    <section className={styles.noteCard}>
                        <p className={styles.noteEyebrow}>IN THIS EXAMPLE</p>
                        <ul className={styles.tagList}>
                            {pattern.concepts.map((concept) => <li key={concept}>{concept}</li>)}
                        </ul>
                    </section>
                    <NavLink className={styles.nextLink} to={`/patterns/${nextPattern.slug}`}>
                        <span><small>Next example</small><strong>{nextPattern.name}</strong></span>
                        <TbArrowRight aria-hidden="true" />
                    </NavLink>
                </aside>
            </div>
        </div>
    );
};

export default PatternDetail;
