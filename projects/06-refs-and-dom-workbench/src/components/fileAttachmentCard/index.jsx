/**
 * File: src/components/fileAttachmentCard/index.jsx
 * Purpose: Open the native file picker through a ref and render a local file summary.
 */
import { useRef, useState } from "react";
import { FiFile, FiPaperclip, FiUploadCloud, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const formatFileSize = (bytes) => {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
};

const FileAttachmentCard = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const openFilePicker = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event) => {
        const [nextFile] = event.target.files ?? [];

        if (nextFile) {
            setSelectedFile(nextFile);
        }
    };

    const clearSelectedFile = () => {
        setSelectedFile(null);

        // Reset the native input so the same file can be picked again.
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <article className={styles.card}>
            <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>
                    <FiPaperclip aria-hidden="true" />
                </span>
                <span className={styles.cardTitleGroup}>
                    <strong>File attachment</strong>
                    <small>DOM ref + native file picker</small>
                </span>
            </div>

            <input
                aria-label="Choose a file for the local preview"
                className={styles.hiddenInput}
                onChange={handleFileChange}
                ref={fileInputRef}
                type="file"
            />

            {selectedFile ? (
                <div className={styles.filePreview}>
                    <span className={styles.fileIcon}>
                        <FiFile aria-hidden="true" />
                    </span>
                    <div className={styles.fileDetails}>
                        <strong>{selectedFile.name}</strong>
                        <span>
                            {selectedFile.type || "File type not provided"} · {formatFileSize(selectedFile.size)}
                        </span>
                    </div>
                    <button
                        aria-label="Remove selected file"
                        className={styles.removeButton}
                        onClick={clearSelectedFile}
                        type="button"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>
            ) : (
                <div className={styles.emptyDropArea}>
                    <span className={styles.uploadIcon}>
                        <FiUploadCloud aria-hidden="true" />
                    </span>
                    <strong>No file selected</strong>
                    <span>Pick a file to display its local details.</span>
                </div>
            )}

            <div className={styles.fileActions}>
                <button className={styles.chooseButton} onClick={openFilePicker} type="button">
                    <FiPaperclip aria-hidden="true" />
                    {selectedFile ? "Choose another file" : "Choose a file"}
                </button>
                <span className={styles.localNote}>Stays in this browser tab</span>
            </div>

            <p className={styles.cardNote}>
                The ref calls the input's native click method. Nothing is uploaded or saved.
            </p>
        </article>
    );
};

export default FileAttachmentCard;
