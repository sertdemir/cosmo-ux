import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Input } from "./input";

describe("Input", () => {
  it("renders with a placeholder", () => {
    render(<Input placeholder="Search…" />);
    expect(screen.getByPlaceholderText("Search…")).toBeInTheDocument();
  });

  it("accepts typed input", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="name" />);
    const input = screen.getByLabelText("name") as HTMLInputElement;
    await user.type(input, "cosmo");
    expect(input.value).toBe("cosmo");
  });

  it("respects disabled state", () => {
    render(<Input aria-label="name" disabled />);
    expect(screen.getByLabelText("name")).toBeDisabled();
  });

  it("reflects aria-invalid", () => {
    render(<Input aria-label="email" aria-invalid />);
    expect(screen.getByLabelText("email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});
