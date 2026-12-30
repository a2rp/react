// index.jsx — filters one workspace activity list with search parameters stored in the URL.
import { useMemo } from "react";
import { TbFilter, TbSearch } from "react-icons/tb";
import { NavLink, useOutletContext, useSearchParams } from "react-router-dom";

import styles from "./styles.module.css";

const statusOptions = [
    { value: "all", label: "All statuses" },
    { value: "open", label: "Open" },
    { value: "in-progress", label: "In progress" },
    { value: "done", label: "Done" },
];

const WorkspaceActivity = () => {
    const { workspace } = useOutletContext();
    // The URL is the single source of truth for filters, including after reload.
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const status = searchParams.get("status") ?? "all";

    // Recompute visible rows only when the search text, status, or workspace changes.
    const filteredActivity = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return workspace.activity.filter((item) => {
            const matchesText = [item.title, item.owner, item.date]
                .join(" ")
                .toLowerCase()
                .includes(normalizedQuery);
            const matchesStatus =
                status === "all" || item.status.toLowerCase().replace(" ", "-") === status;

            return matchesText && matchesStatus;
        });
    }, [query, status, workspace.activity]);

    const updateSearch = (event) => {
        // Preserve the other filter while replacing the edited query parameter.
        const nextParams = new URLSearchParams(searchParams);
        const value = event.target.value;

        if (value) {
            nextParams.set("q", value);
        } else {
            nextParams.delete("q");
        }

        setSearchParams(nextParams, { replace: true });
    };

    const updateStatus = (event) => {
        // Remove the default value so the clean URL stays short.
        const nextParams = new URLSearchParams(searchParams);
        const value = event.target.value;

        if (value === "all") {
            nextParams.delete("status");
        } else {
            nextParams.set("status", value);
        }

        setSearchParams(nextParams, { replace: true });
    };

    const clearFilters = () => setSearchParams(new URLSearchParams());

    return (
        <section className={styles.panel} aria-labelledby="activity-title">
            <div className={styles.heading}>
                <div>
                    <span className={styles.eyebrow}>Workspace feed</span>
                    <h2 id="activity-title">Activity</h2>
                    <p>Search and filter updates for {workspace.name}.</p>
                </div>
                <span className={styles.resultCount}>
                    {filteredActivity.length} of {workspace.activity.length} updates
                </span>
            </div>

            <div className={styles.filters}>
                <label className={styles.searchField}>
                    <span className={styles.srOnly}>Search activity</span>
                    <TbSearch aria-hidden="true" />
                    <input
                        type="search"
                        value={query}
                        onChange={updateSearch}
                        placeholder="Search title, owner, or date"
                    />
                </label>

                <label className={styles.statusField}>
                    <TbFilter aria-hidden="true" />
                    <span className={styles.srOnly}>Filter by status</span>
                    <select value={status} onChange={updateStatus}>
                        {statusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>

                {(query || status !== "all") && (
                    <button className={styles.clearButton} type="button" onClick={clearFilters}>
                        Clear filters
                    </button>
                )}
            </div>

            {filteredActivity.length ? (
                <ul className={styles.activityList}>
                    {filteredActivity.map((item) => (
                        <li key={item.id}>
                            <span className={styles.activityMark} aria-hidden="true" />
                            <div className={styles.activityInfo}>
                                <strong>{item.title}</strong>
                                <span>{item.owner} · {item.date}</span>
                            </div>
                            <span className={styles.statusBadge}>{item.status}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className={styles.emptyState}>
                    <h3>No updates match those filters</h3>
                    <p>Try another search or clear the filters to see all activity.</p>
                    <button type="button" onClick={clearFilters}>Show all updates</button>
                </div>
            )}

            <div className={styles.bottomNote}>
                <span>Search state is part of this page URL.</span>
                <NavLink to={`/workspaces/${workspace.slug}`} data-title="Return to workspace overview">
                    Back to overview
                </NavLink>
            </div>
        </section>
    );
};

export default WorkspaceActivity;
