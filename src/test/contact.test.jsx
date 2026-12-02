import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactSection } from "../components/ContactSection";

describe("contact form", () => {
  it("opens a prefilled email draft without clearing the form", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText("Your Name"), {
      target: { value: "Zoë & Co" },
    });
    fireEvent.change(screen.getByLabelText("Your Email"), {
      target: { value: "zoe@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Your Message"), {
      target: { value: "Hello & thanks!\nIs this available?" },
    });
    fireEvent.submit(screen.getByRole("button", { name: "Open Email App" }).closest("form"));

    expect(open).toHaveBeenCalledOnce();
    const [address, target] = open.mock.calls[0];
    const url = new URL(address);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("fadhillah.adit@gmail.com");
    expect(url.searchParams.get("subject")).toBe("Portfolio message from Zoë & Co");
    expect(url.searchParams.get("body")).toBe(
      "Name: Zoë & Co\nEmail: zoe@example.com\n\nHello & thanks!\nIs this available?",
    );
    expect(target).toBe("_self");
    expect(screen.getByLabelText("Your Message")).toHaveValue("Hello & thanks!\nIs this available?");
    expect(screen.getByText(/You will need to send it there/)).toBeInTheDocument();
    open.mockRestore();
  });
});
