import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import UserList from "./UserList";

const mockEmployees = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@gmail.com",
    company: { name: "Google" },
    website: "google.com",
  },
  {
    id: 2,
    name: "Priya",
    email: "priya@gmail.com",
    company: { name: "Microsoft" },
    website: "microsoft.com",
  },
];

describe("UserList Component", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockEmployees,
      })
    );
  });

  it("should display employees from API", async () => {
    render(<UserList />);

    expect(await screen.findByText("Rahul")).toBeInTheDocument();
    expect(screen.getByText("Priya")).toBeInTheDocument();
  });

  it("should filter employees by search", async () => {
    render(<UserList />);

    const searchInput = await screen.findByPlaceholderText(
      "Search employee..."
    );

    fireEvent.change(searchInput, {
      target: { value: "Rahul" },
    });

    expect(screen.getByText("Rahul")).toBeInTheDocument();
    expect(screen.queryByText("Priya")).not.toBeInTheDocument();
  });

  it("should show message when no employee matches", async () => {
    render(<UserList />);

    const searchInput = await screen.findByPlaceholderText(
      "Search employee..."
    );

    fireEvent.change(searchInput, {
      target: { value: "Unknown" },
    });

    expect(screen.getByText("No employees found.")).toBeInTheDocument();
  });
});