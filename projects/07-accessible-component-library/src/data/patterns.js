/**
 * File: patterns.js
 * Purpose: Describe the library categories and the working examples shown in routes.
 */
import {
    TbArrowsSort,
    TbBell,
    TbForms,
    TbLayoutNavbar,
    TbMessageCircle,
} from "react-icons/tb";

export const categories = [
    {
        slug: "navigation",
        label: "Navigation",
        description: "Help people move through choices and sections with clear focus.",
        icon: TbLayoutNavbar,
        patternCount: 2,
    },
    {
        slug: "forms",
        label: "Forms",
        description: "Make labels, instructions, validation, and submission understandable.",
        icon: TbForms,
        patternCount: 2,
    },
    {
        slug: "feedback",
        label: "Feedback",
        description: "Announce changes and keep status messages useful to everyone.",
        icon: TbMessageCircle,
        patternCount: 1,
    },
    {
        slug: "overlays",
        label: "Overlays",
        description: "Open focused tasks without losing keyboard or page context.",
        icon: TbBell,
        patternCount: 1,
    },
    {
        slug: "data-display",
        label: "Data display",
        description: "Present structured information with meaningful names and actions.",
        icon: TbArrowsSort,
        patternCount: 1,
    },
];

export const patterns = [
    {
        slug: "disclosure-menu",
        category: "navigation",
        name: "Disclosure menu",
        kind: "Navigation",
        summary: "A small menu that opens and closes from a button and reports its state.",
        concepts: ["button semantics", "aria-expanded", "children composition"],
    },
    {
        slug: "keyboard-tabs",
        category: "navigation",
        name: "Keyboard tabs",
        kind: "Navigation",
        summary: "A tab set with one active panel and arrow-key movement between tabs.",
        concepts: ["controlled selection", "refs", "keyboard events"],
    },
    {
        slug: "controlled-field",
        category: "forms",
        name: "Controlled field",
        kind: "Form",
        summary: "A labeled field whose value and helper message are owned by React state.",
        concepts: ["controlled input", "useId", "live context"],
    },
    {
        slug: "uncontrolled-form",
        category: "forms",
        name: "Uncontrolled form",
        kind: "Form",
        summary: "A native form that reads values on submit without mirroring every keystroke.",
        concepts: ["uncontrolled input", "FormData", "submit events"],
    },
    {
        slug: "status-message",
        category: "feedback",
        name: "Status message",
        kind: "Feedback",
        summary: "A polite live region that reports a saved change and can be dismissed.",
        concepts: ["role=status", "event handling", "conditional rendering"],
    },
    {
        slug: "confirmation-dialog",
        category: "overlays",
        name: "Confirmation dialog",
        kind: "Overlay",
        summary: "A portal dialog that supports Escape, focus placement, and focus return.",
        concepts: ["createPortal", "refs", "custom hook", "focus management"],
    },
    {
        slug: "sortable-table",
        category: "data-display",
        name: "Sortable table",
        kind: "Data display",
        summary: "A semantic table whose labeled sort control updates the row order.",
        concepts: ["semantic HTML", "derived data", "aria-sort"],
    },
];

export const categoryBySlug = (slug) =>
    categories.find((category) => category.slug === slug);

export const patternBySlug = (slug) =>
    patterns.find((pattern) => pattern.slug === slug);

export const patternsForCategory = (slug) =>
    patterns.filter((pattern) => pattern.category === slug);
