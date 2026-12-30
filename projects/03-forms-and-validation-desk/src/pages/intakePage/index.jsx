// index.jsx renders the intake form and its validation, pending, and success states.
import { useActionState, useState } from "react";
import { NavLink } from "react-router-dom";
import { TbArrowRight, TbCheck, TbClipboardText, TbInfoCircle } from "react-icons/tb";

import SubmitButton from "../../components/app/SubmitButton.jsx";
import styles from "./styles.module.css";

const initialFormState = { errors: {}, submitted: null };

const validateRequest = (values) => {
    const errors = {};

    if (values.name.trim().length < 2) {
        errors.name = "Enter your name using at least two characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Enter a valid email address so the coordinator can reply.";
    }

    if (!values.opportunity) {
        errors.opportunity = "Choose the event you would like to join.";
    }

    if (!values.shift) {
        errors.shift = "Choose one shift that works for you.";
    }

    if (values.note.length > 240) {
        errors.note = "Keep your note under 240 characters.";
    }

    return errors;
};

const IntakePage = ({ onCreateRequest, onSaveRequest, request }) => {
    const isEditing = Boolean(request);
    const [accessNeeds, setAccessNeeds] = useState(request?.accessNeeds ?? false);
    const [shift, setShift] = useState(request?.shift ?? "Morning · 9:00 AM");

    const submitRequest = async (_previousState, formData) => {
        const values = {
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? "").trim(),
            opportunity: String(formData.get("opportunity") ?? ""),
            shift: String(formData.get("shift") ?? ""),
            note: String(formData.get("note") ?? "").trim(),
        };
        const errors = validateRequest(values);

        if (Object.keys(errors).length > 0) {
            return { errors, submitted: null };
        }

        // The pause makes the pending state visible; a real app would call its API here.
        await new Promise((resolve) => window.setTimeout(resolve, 650));

        const nextRequest = {
            ...request,
            id: request?.id ?? `request-${Date.now()}`,
            name: values.name.trim(),
            email: values.email,
            opportunity: values.opportunity,
            shift: values.shift,
            accessNeeds,
            note: values.note,
            status: request?.status ?? "Needs review",
            submittedAt: request?.submittedAt ?? "Just now",
        };

        if (isEditing) {
            onSaveRequest(nextRequest);
        } else {
            onCreateRequest(nextRequest);
        }

        return { errors: {}, submitted: nextRequest };
    };

    const [formState, formAction] = useActionState(submitRequest, initialFormState);

    const fieldError = (fieldName) => formState.errors[fieldName];

    return (
        <div className={styles.page}>
            <div className="page-heading">
                <div>
                    <p className="eyebrow">COMMUNITY OPERATIONS</p>
                    <h1>{isEditing ? "Edit volunteer request" : "Volunteer intake"}</h1>
                    <p className="page-intro">
                        {isEditing
                            ? "Update the request details before the coordinator follows up."
                            : "Share a few details and we’ll connect you with the right event team."}
                    </p>
                </div>
                <div className="heading-note">
                    <TbClipboardText aria-hidden="true" />
                    <span>About 2 minutes</span>
                </div>
            </div>

            <div className={styles.layout}>
                <section className={styles.formPanel} aria-labelledby="form-title">
                    <div className={styles.panelHeading}>
                        <div className={styles.stepNumber}>01</div>
                        <div>
                            <h2 id="form-title">
                                {isEditing ? "Update request details" : "Your volunteer details"}
                            </h2>
                            <p>Fields marked with * are required.</p>
                        </div>
                    </div>

                    {formState.submitted && (
                        <div className={styles.successBanner} role="status">
                            <TbCheck aria-hidden="true" />
                            <span>
                                {isEditing
                                    ? "Request updated. The latest details are in Submissions."
                                    : "Request sent. It now appears in Submissions for the coordinator to review."}
                            </span>
                        </div>
                    )}

                    <form action={formAction} noValidate>
                        <div className={styles.fieldGrid}>
                            <div className={styles.field}>
                                <label htmlFor="name">Full name *</label>
                                <input
                                    autoComplete="name"
                                    aria-describedby={fieldError("name") ? "name-error" : undefined}
                                    aria-invalid={Boolean(fieldError("name"))}
                                    defaultValue={request?.name ?? ""}
                                    id="name"
                                    name="name"
                                    placeholder="e.g. Avery Morgan"
                                    required
                                />
                                {fieldError("name") && (
                                    <span className={styles.errorText} id="name-error">
                                        {fieldError("name")}
                                    </span>
                                )}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="email">Email address *</label>
                                <input
                                    autoComplete="email"
                                    aria-describedby={fieldError("email") ? "email-error" : undefined}
                                    aria-invalid={Boolean(fieldError("email"))}
                                    defaultValue={request?.email ?? ""}
                                    id="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    required
                                    type="email"
                                />
                                {fieldError("email") && (
                                    <span className={styles.errorText} id="email-error">
                                        {fieldError("email")}
                                    </span>
                                )}
                            </div>

                            <div className={`${styles.field} ${styles.fullWidth}`}>
                                <label htmlFor="opportunity">Event opportunity *</label>
                                <select
                                    aria-describedby={
                                        fieldError("opportunity") ? "opportunity-error" : undefined
                                    }
                                    aria-invalid={Boolean(fieldError("opportunity"))}
                                    defaultValue={request?.opportunity ?? ""}
                                    id="opportunity"
                                    name="opportunity"
                                    required
                                >
                                    <option value="" disabled>
                                        Choose an upcoming event
                                    </option>
                                    <option>Community garden day</option>
                                    <option>River clean-up</option>
                                    <option>Neighborhood food drive</option>
                                </select>
                                {fieldError("opportunity") && (
                                    <span className={styles.errorText} id="opportunity-error">
                                        {fieldError("opportunity")}
                                    </span>
                                )}
                            </div>

                            <fieldset className={`${styles.fieldset} ${styles.fullWidth}`}>
                                <legend>Preferred shift *</legend>
                                <div className={styles.choiceRow}>
                                    {["Morning · 9:00 AM", "Afternoon · 1:30 PM"].map(
                                        (option) => (
                                            <label
                                                className={
                                                    shift === option ? styles.choiceSelected : styles.choice
                                                }
                                                key={option}
                                            >
                                                <input
                                                    checked={shift === option}
                                                    name="shift"
                                                    onChange={(event) => setShift(event.target.value)}
                                                    type="radio"
                                                    value={option}
                                                />
                                                <span>{option}</span>
                                            </label>
                                        ),
                                    )}
                                </div>
                                {fieldError("shift") && (
                                    <span className={styles.errorText}>{fieldError("shift")}</span>
                                )}
                            </fieldset>

                            <div className={`${styles.field} ${styles.fullWidth}`}>
                                <label htmlFor="note">Anything else we should know?</label>
                                <textarea
                                    aria-describedby={fieldError("note") ? "note-error note-help" : "note-help"}
                                    aria-invalid={Boolean(fieldError("note"))}
                                    id="note"
                                    maxLength={240}
                                    name="note"
                                    placeholder="Share a relevant skill, question, or availability note."
                                    rows="3"
                                    defaultValue={request?.note ?? ""}
                                />
                                <span className={styles.fieldHint} id="note-help">
                                    Optional · up to 240 characters
                                </span>
                                {fieldError("note") && (
                                    <span className={styles.errorText} id="note-error">
                                        {fieldError("note")}
                                    </span>
                                )}
                            </div>

                            <label className={`${styles.checkboxRow} ${styles.fullWidth}`}>
                                <input
                                    checked={accessNeeds}
                                    onChange={(event) => setAccessNeeds(event.target.checked)}
                                    type="checkbox"
                                />
                                <span>
                                    I’d like the coordinator to contact me about access or setup needs.
                                </span>
                            </label>
                        </div>

                        <div className={styles.formActions}>
                            <p>Your contact details stay in this local demo.</p>
                            <SubmitButton label={isEditing ? "Save changes" : "Send request"} />
                        </div>
                    </form>
                </section>

                <aside className={styles.sideColumn}>
                    <section className={styles.sideCard}>
                        <div className={styles.sideIcon}>
                            <TbInfoCircle aria-hidden="true" />
                        </div>
                        <h2>What happens next?</h2>
                        <ol className={styles.steps}>
                            <li>
                                <span>1</span>
                                <div>
                                    <strong>We get your request</strong>
                                    <p>Your event and shift choice are added to the review queue.</p>
                                </div>
                            </li>
                            <li>
                                <span>2</span>
                                <div>
                                    <strong>A coordinator checks it</strong>
                                    <p>The sample desk can mark a request as reviewed.</p>
                                </div>
                            </li>
                            <li>
                                <span>3</span>
                                <div>
                                    <strong>You hear back</strong>
                                    <p>A real organization would contact you outside this demo.</p>
                                </div>
                            </li>
                        </ol>
                        <NavLink className={styles.textLink} to="/requests">
                            View sample submissions <TbArrowRight aria-hidden="true" />
                        </NavLink>
                    </section>

                    <section className={styles.privacyCard}>
                        <span className={styles.privacyMark}>NOTE</span>
                        <p>
                            This is a frontend learning demo. Requests are held in memory and disappear when the page refreshes.
                        </p>
                    </section>
                </aside>
            </div>
        </div>
    );
};

export default IntakePage;
