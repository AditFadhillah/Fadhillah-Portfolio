import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillsSection } from "../components/SkillsSection";

describe("skills expansion", () => {
  it("reveals and collapses skills beyond four responsive rows", () => {
    render(<SkillsSection />);

    const fifthCard = screen.getByText("F#").closest(".card-hover");
    const thirteenthCard = screen.getByText(".NET MAUI / XAML").closest(".card-hover");
    const seventeenthCard = screen.getByText("FastAPI").closest(".card-hover");
    const button = screen.getByRole("button", { name: "Show more" });

    expect(fifthCard).toHaveClass("hidden", "md:block");
    expect(thirteenthCard).toHaveClass("md:hidden", "lg:block");
    expect(seventeenthCard).toHaveClass("lg:hidden");
    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    expect(button).toHaveTextContent("Show less");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(seventeenthCard).not.toHaveClass("hidden", "md:hidden", "lg:hidden");

    fireEvent.click(button);
    expect(seventeenthCard).toHaveClass("lg:hidden");
    expect(button).toHaveTextContent("Show more");
  });

  it("resets expansion when switching categories and hides the button where skills fit", () => {
    render(<SkillsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Show more" }));
    fireEvent.click(screen.getByRole("button", { name: "language" }));

    const button = screen.getByRole("button", { name: "Show more" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveClass("md:hidden", "lg:hidden");
    expect(screen.getByText("F#").closest(".card-hover")).toHaveClass("hidden");
    expect(screen.queryByText("React")).not.toBeInTheDocument();
  });
});
