// index.jsx explains the product purpose, form workflow, React APIs, and demo limits.
import {
    TbCircleCheck,
    TbCode,
    TbForms,
    TbInfoCircle,
    TbServer,
} from "react-icons/tb";

import styles from "./styles.module.css";

const sourceMap = [
    {
        api: "useActionState",
        source: "src/pages/intakePage/index.jsx",
        detail: "Connects the form action to validation and its success or error result. The action reads FormData and returns errors so the visitor can correct them.",
    },
    {
        api: "useFormStatus",
        source: "src/components/app/SubmitButton.jsx",
        detail: "Reads the nearest form's pending state. The nested submit button disables itself and changes its label while the async demo action runs.",
    },
    {
        api: "useOptimistic",
        source: "src/pages/requestsPage/index.jsx",
        detail: "Shows a request as Reviewed immediately while a small simulated save is pending, then syncs the shared request state.",
    },
    {
        api: "Route parameters",
        source: "src/AppRoutes.jsx",
        detail: "Read the selected request ID from the edit URL and load that request into the shared intake form.",
    },
    {
        api: "Controlled and uncontrolled inputs",
        source: "src/pages/intakePage/index.jsx",
        detail: "Name, email, event, and note use native form values. The shift radio group and access checkbox are controlled React state examples.",
    },
    {
        api: "FormData and validation state",
        source: "src/pages/intakePage/index.jsx",
        detail: "The action reads submitted values, checks required fields and email format, and returns field-level messages connected with aria-describedby.",
    },
];

const ProjectGuidePage = () => (
    <div className={styles.page}>
        <div className="page-heading">
            <div>
                <p className="eyebrow">PROJECT GUIDE</p>
                <h1>Forms that make the next step clear</h1>
                <p className="page-intro">
                    How Fieldnote helps a community team collect and review volunteer interest.
                </p>
            </div>
        </div>

        <section className={styles.introCard}>
            <span className={styles.largeIcon}>
                <TbForms aria-hidden="true" />
            </span>
            <div>
                <p className="eyebrow">WHAT THIS PROJECT IS</p>
                <h2>A small volunteer intake and review workspace</h2>
                <p>
                    Fieldnote is for community organizers who need to collect a volunteer’s contact details, event choice, schedule preference, and access follow-up in one clear flow. It addresses the uncertainty of a long, unstructured sign-up by validating the important fields, confirming submission, and giving coordinators a compact review queue.
                </p>
                <p>
                    This browser-only demo uses fictional records. It does not send email, save data to a server, or provide a real volunteer registration service. Requests reset after a refresh.
                </p>
            </div>
        </section>

        <div className={styles.guideGrid}>
            <section className={styles.guideCard}>
                <div className={styles.cardTitle}>
                    <TbCircleCheck aria-hidden="true" />
                    <h2>Workflow</h2>
                </div>
                <ol className={styles.workflow}>
                    <li>
                        <strong>Submit interest</strong>
                        <span>Enter contact details, select an event and shift, then send the form.</span>
                    </li>
                    <li>
                        <strong>Get field feedback</strong>
                        <span>Missing or malformed values return next to the field that needs attention.</span>
                    </li>
                    <li>
                        <strong>Review the queue</strong>
                        <span>Open Submissions and mark an incoming request as reviewed.</span>
                    </li>
                    <li>
                        <strong>Update a request</strong>
                        <span>Choose Edit on a queue row to load that request into the same validated form.</span>
                    </li>
                </ol>
            </section>

            <section className={styles.guideCard}>
                <div className={styles.cardTitle}>
                    <TbInfoCircle aria-hidden="true" />
                    <h2>What works in this demo</h2>
                </div>
                <ul className={styles.featureList}>
                    <li>Required name, email, event, and shift validation</li>
                    <li>Controlled radio and checkbox choices alongside uncontrolled fields</li>
                    <li>Pending, field-error, and success states for submission</li>
                    <li>Optimistic review status updates in the queue</li>
                    <li>Accessible labels, status announcements, and keyboard focus</li>
                </ul>
            </section>
        </div>

        <section className={styles.apiSection}>
            <div className={styles.sectionHeading}>
                <div className={styles.cardTitle}>
                    <TbCode aria-hidden="true" />
                    <h2>React APIs and where they appear</h2>
                </div>
                <p>Each API supports a real part of the form and review flow.</p>
            </div>
            <div className={styles.apiList}>
                {sourceMap.map(({ api, source, detail }) => (
                    <article className={styles.apiRow} key={api}>
                        <div>
                            <h3>{api}</h3>
                            <code>{source}</code>
                        </div>
                        <p>{detail}</p>
                    </article>
                ))}
            </div>
        </section>

        <section className={styles.serverNote}>
            <TbServer aria-hidden="true" />
            <div>
                <h2>About server actions</h2>
                <p>
                    The form uses React 19’s <code>useActionState</code> with a client-side async action so the example runs in Vite. A real Server Function needs a framework or server runtime that supports server actions, a server-side validation boundary, and persistent storage. Vite’s static client build alone does not provide that server runtime.
                </p>
            </div>
        </section>
    </div>
);

export default ProjectGuidePage;
