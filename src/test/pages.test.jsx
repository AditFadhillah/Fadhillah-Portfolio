import { createElement } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import { Home } from "../pages/Home";
import { NotFound } from "../pages/NotFound";
import { MasterProject } from "../pages/MasterProject";
import { BachelorProject } from "../pages/BachelorProject";
import { PukProject } from "../pages/PukProject";
import { SecoProject } from "../pages/SecoProject";
import { PartyGamesProject } from "../pages/PartyGamesProject";
import { ChibotProject } from "../pages/ChibotProject";
import { ShelfGuardProject } from "../pages/ShelfGuard";

const pages = [
  ["Home", Home],
  ["Master project", MasterProject],
  ["Bachelor project", BachelorProject],
  ["PUK project", PukProject],
  ["SECO project", SecoProject],
  ["Party Games project", PartyGamesProject],
  ["Chibot project", ChibotProject],
  ["ShelfGuard project", ShelfGuardProject],
  ["Not found", NotFound],
];

describe("pages render", () => {
  pages.forEach(([label, Page]) => {
    it(`${label} renders content`, () => {
      const { container } = render(
        createElement(MemoryRouter, null, createElement(Page)),
      );
      expect(container.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  it("links the OTOwave card to its project page and displays its screenshots", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    window.history.pushState({}, "", "/Fadhillah-Portfolio/");
    render(<App />);

    const card = screen.getByRole("link", { name: /OTOwave: Offline Audio Player/ });
    expect(within(card).getByRole("img")).toHaveAttribute(
      "src",
      "/Fadhillah-Portfolio/images/otowave/playerpage.png",
    );
    fireEvent.click(card);

    expect(screen.getByRole("heading", { name: "OTOwave", level: 1 })).toBeInTheDocument();
    for (const [label, filename] of [
      ["now playing", "playerpage.png"],
      ["Home", "homepage.png"],
      ["Library", "librarypage.png"],
      ["Queue and Playlists", "playlistpage.png"],
      ["Playlist", "example_playlist.png"],
    ]) {
      expect(screen.getByRole("img", { name: `OTOwave ${label} screen` })).toHaveAttribute(
        "src",
        `/Fadhillah-Portfolio/images/otowave/${filename}`,
      );
    }
    scrollTo.mockRestore();
  });
});
