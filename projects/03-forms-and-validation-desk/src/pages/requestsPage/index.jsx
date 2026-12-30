// index.jsx shows submissions and an optimistic review action for each request.
import { useOptimistic, useTransition } from "react";
import { NavLink } from "react-router-dom";
import { TbCheck, TbClock, TbMail, TbPencil, TbUsers } from "react-icons/tb";

import styles from "./styles.module.css";

const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

const RequestsPage = ({ requests, onUpdateRequestStatus }) => {
    const [isPending, startTransition] = useTransition();
    const [optimisticRequests, setOptimisticRequests] = useOptimistic(
        requests,
        (currentRequests, updatedRequest) =>
            currentRequests.map((request) =>
                request.id === updatedRequest.id
                    ? { ...request, status: updatedRequest.status }
                    : request,
            ),
    );

    const markReviewed = (request) => {
        startTransition(async () => {
            setOptimisticRequests({ id: request.id, status: "Reviewed" });
            await wait(450);
            onUpdateRequestStatus(request.id, "Reviewed");
        });
    };

    const needsReviewCount = optimisticRequests.filter(
        ({ status }) => status === "Needs review",
    ).length;

    return (
        <div className={styles.page}>
            <div className="page-heading">
                <div>
                    <p className="eyebrow">COMMUNITY OPERATIONS</p>
                    <h1>Submissions</h1>
                    <p className="page-intro">
                        Keep volunteer requests organized and move each one through review.
                    </p>
                </div>
                <NavLink className="button-secondary" to="/">
                    New request
                </NavLink>
            </div>

            <div className={styles.summaryGrid}>
                <article className={styles.summaryCard}>
                    <span className={styles.summaryIcon}>
                        <TbUsers aria-hidden="true" />
                    </span>
                    <div>
                        <small>Total submissions</small>
                        <strong>{optimisticRequests.length}</strong>
                    </div>
                </article>
                <article className={styles.summaryCard}>
                    <span className={`${styles.summaryIcon} ${styles.reviewIcon}`}>
                        <TbClock aria-hidden="true" />
                    </span>
                    <div>
                        <small>Waiting for review</small>
                        <strong>{needsReviewCount}</strong>
                    </div>
                </article>
                <article className={styles.summaryCard}>
                    <span className={`${styles.summaryIcon} ${styles.doneIcon}`}>
                        <TbCheck aria-hidden="true" />
                    </span>
                    <div>
                        <small>Reviewed</small>
                        <strong>{optimisticRequests.length - needsReviewCount}</strong>
                    </div>
                </article>
            </div>

            <section className={styles.listPanel} aria-labelledby="queue-title">
                <div className={styles.listHeading}>
                    <div>
                        <h2 id="queue-title">Volunteer request queue</h2>
                        <p>Review sample details and keep the next step visible.</p>
                    </div>
                    <span className={styles.queueCount}>{needsReviewCount} to review</span>
                </div>

                <div className={styles.tableWrap}>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Volunteer</th>
                                <th scope="col">Event and shift</th>
                                <th scope="col">Received</th>
                                <th scope="col">Status</th>
                                <th scope="col">Next step</th>
                            </tr>
                        </thead>
                        <tbody>
                            {optimisticRequests.map((request) => (
                                <tr key={request.id}>
                                    <td>
                                        <div className={styles.personCell}>
                                            <span className={styles.avatar} aria-hidden="true">
                                                {request.name
                                                    .split(" ")
                                                    .map((part) => part[0])
                                                    .join("")}
                                            </span>
                                            <span>
                                                <strong>{request.name}</strong>
                                                <a href={`mailto:${request.email}`}>
                                                    <TbMail aria-hidden="true" />
                                                    {request.email}
                                                </a>
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <strong>{request.opportunity}</strong>
                                        <small>{request.shift}</small>
                                        {request.accessNeeds && (
                                            <small className={styles.accessNote}>
                                                Access follow-up requested
                                            </small>
                                        )}
                                    </td>
                                    <td>{request.submittedAt}</td>
                                    <td>
                                        <span
                                            className={`${styles.status} ${
                                                request.status === "Reviewed"
                                                    ? styles.reviewed
                                                    : styles.waiting
                                            }`}
                                        >
                                            <span /> {request.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className={styles.actionGroup}>
                                            <NavLink
                                                aria-label={`Edit ${request.name}'s request`}
                                                className={styles.reviewButton}
                                                data-title="Edit request"
                                                to={`/requests/${request.id}/edit`}
                                            >
                                                <TbPencil aria-hidden="true" />
                                            </NavLink>
                                            {request.status === "Needs review" ? (
                                                <button
                                                    aria-label={`Mark ${request.name}'s request as reviewed`}
                                                    className={styles.reviewButton}
                                                    data-title="Mark reviewed"
                                                    disabled={isPending}
                                                    onClick={() => markReviewed(request)}
                                                    type="button"
                                                >
                                                    <TbCheck aria-hidden="true" />
                                                </button>
                                            ) : (
                                                <span className={styles.completeText}>Up to date</span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className={styles.demoNote}>
                    New requests and review changes are kept in React state for this session only.
                </p>
            </section>
        </div>
    );
};

export default RequestsPage;
