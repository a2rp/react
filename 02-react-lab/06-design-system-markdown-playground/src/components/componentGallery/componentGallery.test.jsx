// componentGallery.test.jsx - Checks label relationships and keyboard-operable state.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ComponentGallery from "./index.jsx";

describe("ComponentGallery", () => {
    it("connects form labels to controls and lets a checkbox change by keyboard", async () => {
        const user = userEvent.setup();
        const { container } = render(<ComponentGallery />);
        const nameInput = screen.getByRole("textbox", { name: "Workspace name" });
        const helpText = container.querySelector(`#${nameInput.getAttribute("aria-describedby")}`);
        const checkbox = screen.getByRole("checkbox", { name: "Show helper labels" });

        expect(nameInput).toHaveAccessibleName("Workspace name");
        expect(helpText).toHaveTextContent("only shown in this local preview");
        expect(checkbox).toBeChecked();

        checkbox.focus();
        await user.keyboard(" ");

        expect(checkbox).not.toBeChecked();
    });
});
