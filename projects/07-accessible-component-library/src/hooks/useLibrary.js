/**
 * File: useLibrary.js
 * Purpose: Read library-wide interaction state and validate its provider boundary.
 */
import { useContext } from "react";
import LibraryContext from "../context/libraryContext.js";

const useLibrary = () => {
    const context = useContext(LibraryContext);

    if (!context) {
        throw new Error("useLibrary must be used inside LibraryProvider.");
    }

    return context;
};

export default useLibrary;
