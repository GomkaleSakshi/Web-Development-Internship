import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import EmployeeForm from "./EmployeeForm";

describe("EmployeeForm Component", () => {
  it("should show error when fields are empty", () => {
    render(<EmployeeForm onSubmit={() => {}} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Submit Employee" })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please fill all fields"
    );
  });

  it("should submit when valid data is entered", () => {
    const handleSubmit = vi.fn();

    render(<EmployeeForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText("Employee Name"), {
      target: { value: "Rahul" },
    });

    fireEvent.change(screen.getByLabelText("Employee Email"), {
      target: { value: "rahul@gmail.com" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Submit Employee" })
    );

    expect(handleSubmit).toHaveBeenCalledWith(
      "Rahul",
      "rahul@gmail.com"
    );
  });
});