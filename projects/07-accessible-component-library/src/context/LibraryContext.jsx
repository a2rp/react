/**
 * File: LibraryContext.jsx
 * Purpose: Share a small in-memory count of interactions across the library shell.
 */
import { useState } from "react";
import LibraryContext from "./libraryContext.js";

export const LibraryProvider = ({ children }) => {
    const [interactionCount, setInteractionCount] = useState(0);

    // One shared action keeps the header's live demo count in sync with examples.
    const recordInteraction = () => {
        setInteractionCount((currentCount) => currentCount + 1);
    };

    return (
        <LibraryContext.Provider value={{ interactionCount, recordInteraction }}>
            {children}
        </LibraryContext.Provider>
    );
};

export default LibraryProvider;
