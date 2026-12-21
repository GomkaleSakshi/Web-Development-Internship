import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button Component", () => {
  it("should display button title", () => {
    render(<Button title="Add Employee" onClick={() => {}} />);

    expect(
      screen.getByRole("button", { name: "Add Employee" })
    ).toBeInTheDocument();
  });

  it("should call function when clicked", () => {
    const handleClick = vi.fn();

    render(<Button title="Add Employee" onClick={handleClick} />);

    fireEvent.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});