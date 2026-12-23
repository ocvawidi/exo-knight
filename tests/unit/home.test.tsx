import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "../../app/page";

describe("homepage character preparation", () => {
  it("renders the main heading, changes selection, and shows the preparation notice", async () => {
    const user = userEvent.setup();
    render(<Home />);

    expect(screen.getByRole("heading", { name: /every legend/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Eira/i }));
    expect(screen.getByText("Eira", { selector: ".session-selected strong" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /prepare session/i }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Ruang sesi Eira siap disiapkan. Integrasi AI belum diaktifkan.",
    );
  });
});
