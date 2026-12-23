import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("affiche le nom de la boutique", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: "RD Business" }),
    ).toBeInTheDocument();
  });
});
