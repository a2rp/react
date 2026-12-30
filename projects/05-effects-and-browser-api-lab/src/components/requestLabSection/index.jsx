// index.jsx shows loading, success, failure, and cancellation states.
import { FiCheck, FiRefreshCw, FiX } from "react-icons/fi";
import SectionHeader from "../sectionHeader/index.jsx";
import styles from "./styles.module.css";

const RequestLabSection = ({ request, requestCancelled, onCancel, onRetry }) => (
    <section className={styles.requestSection} id="request-lab">
        <SectionHeader
            eyebrow="02 / REQUEST LIFECYCLE"
            title="A request with an exit plan"
            hint="Same-origin sample JSON / no backend required"
        />
        <div className={styles.requestPanel}>
            <div className={styles.requestIntro}>
                <div className={styles.requestIcon}>
                    <FiRefreshCw />
                </div>
                <div>
                    <h3>Service status feed</h3>
                    <p>
                        Fetch starts after a short delay so you can try cancelling before the
                        response arrives.
                    </p>
                </div>
                <div className={styles.requestControls}>
                    <button
                        className={styles.secondaryButton}
                        type="button"
                        onClick={onCancel}
                        disabled={request.status !== "loading" || requestCancelled}
                    >
                        Cancel request
                    </button>
                    <button className={styles.primaryButton} type="button" onClick={onRetry}>
                        <FiRefreshCw /> Run again
                    </button>
                </div>
            </div>
            <div className={styles.requestBody} aria-live="polite">
                {request.status === "loading" && !requestCancelled && (
                    <div className={styles.loadingState}>
                        <span className={styles.spinner} />
                        <div>
                            <strong>Checking service feed...</strong>
                            <small>Effect owns this request and its AbortController.</small>
                        </div>
                    </div>
                )}
                {requestCancelled && (
                    <div className={styles.emptyState}>
                        <span className={styles.cancelMark}>
                            <FiX />
                        </span>
                        <div>
                            <strong>Request cancelled</strong>
                            <small>
                                Cleanup cleared the pending delay and aborted fetch safely.
                            </small>
                        </div>
                    </div>
                )}
                {request.status === "error" && !requestCancelled && (
                    <div className={styles.errorState}>
                        <strong>Could not load the feed</strong>
                        <span>{request.error}</span>
                    </div>
                )}
                {request.status === "success" && request.data && !requestCancelled && (
                    <>
                        <div className={styles.feedMeta}>
                            <span>
                                <FiCheck /> All sample services operational
                            </span>
                            <small>
                                Feed updated {new Date(request.data.updatedAt).toLocaleString()}
                            </small>
                        </div>
                        <div className={styles.serviceList}>
                            {request.data.services.map((service) => (
                                <div className={styles.serviceRow} key={service.name}>
                                    <span className={styles.serviceDot} />
                                    <strong>{service.name}</strong>
                                    <span>{service.latency}</span>
                                    <b>{service.state}</b>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    </section>
);

export default RequestLabSection;
