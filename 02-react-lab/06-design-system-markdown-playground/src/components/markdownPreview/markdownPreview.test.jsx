// markdownPreview.test.jsx - Checks Markdown safety and external-link behavior.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MarkdownPreview from "./index.jsx";

describe("MarkdownPreview", () => {
    it("renders ordinary Markdown but ignores raw HTML", () => {
        const unsafe = '<script>alert("bad")</script>\n\n<img src="x" onerror="alert(1)" />\n\n**Safe text**';

        const { container } = render(<MarkdownPreview markdown={unsafe} />);

        expect(screen.getByText("Safe text")).toBeInTheDocument();
        expect(container.querySelector("script")).toBeNull();
        expect(container.querySelector("img")).toBeNull();
    });

    it("opens external web links in a safe new tab", () => {
        render(<MarkdownPreview markdown="Visit [React](https://react.dev/)." />);

        const link = screen.getByRole("link", { name: "React" });
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
});
