import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NewSession } from "../../components/sessions/SessionScreens";

const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace }) }));

describe("session creation form", () => {
  beforeEach(() => replace.mockReset());

  it("requires a non-empty title", async () => {
    const user = userEvent.setup();
    render(<NewSession />);
    await user.click(screen.getByRole("button", { name: /create session/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Judul sesi wajib diisi");
    expect(replace).not.toHaveBeenCalled();
  });
});
