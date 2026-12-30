/**
 * File: index.jsx
 * Purpose: Demonstrate a semantic data table with a named sort action and aria-sort state.
 */
import { useMemo, useState } from "react";
import { TbArrowsSort } from "react-icons/tb";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const initialRows = [
    { name: "Jordan Lee", role: "Content editor", status: "Ready" },
    { name: "Mina Patel", role: "Access reviewer", status: "In review" },
    { name: "Theo Martin", role: "Workspace owner", status: "Ready" },
];

const SortableTableExample = () => {
    const [sortDirection, setSortDirection] = useState("ascending");
    const { recordInteraction } = useLibrary();
    const rows = useMemo(() => [...initialRows].sort((first, second) => {
        const order = first.name.localeCompare(second.name);
        return sortDirection === "ascending" ? order : -order;
    }), [sortDirection]);

    const toggleSort = () => {
        setSortDirection((direction) => direction === "ascending" ? "descending" : "ascending");
        recordInteraction();
    };

    return (
        <div className={styles.wrapper}>
            <table>
                <caption>Workspace contributors</caption>
                <thead>
                    <tr>
                        <th scope="col" aria-sort={sortDirection}>
                            <button type="button" className={styles.sortButton} onClick={toggleSort}>
                                Name <TbArrowsSort aria-hidden="true" />
                                <span className={styles.srOnly}>, sorted {sortDirection}</span>
                            </button>
                        </th>
                        <th scope="col">Role</th>
                        <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.name}>
                            <th scope="row">{row.name}</th>
                            <td>{row.role}</td>
                            <td><span className={row.status === "Ready" ? styles.ready : styles.review}>{row.status}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className={styles.hint}>Activate the Name heading to change the order.</p>
        </div>
    );
};

export default SortableTableExample;
