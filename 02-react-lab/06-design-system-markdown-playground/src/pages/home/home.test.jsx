// home.test.jsx - Protects the theme control's visible state and working toggle.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "./index.jsx";

describe("Home theme control", () => {
    it("switches the app theme and updates the button label", async () => {
        const user = userEvent.setup();
        const { container } = render(<Home />);

        expect(container.querySelector("[data-theme]")).toHaveAttribute("data-theme", "light");
        await user.click(screen.getByRole("button", { name: "Switch to dark theme" }));
        expect(container.querySelector("[data-theme]")).toHaveAttribute("data-theme", "dark");
        expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeInTheDocument();
    });
});
