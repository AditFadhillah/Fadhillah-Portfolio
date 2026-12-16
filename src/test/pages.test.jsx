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

    const card = screen.getByRole("link", { name: /OTOwave: Audio Player/ });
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

  it("links NjordStream to its project page and displays its screenshots", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    window.history.pushState({}, "", "/Fadhillah-Portfolio/");
    render(<App />);

    const card = screen.getByRole("link", { name: /NjordStream: Maritime Data Streaming/ });
    expect(within(card).getByRole("img")).toHaveAttribute(
      "src",
      "/Fadhillah-Portfolio/images/njordstream/showcase2.png",
    );
    fireEvent.click(card);

    expect(screen.getByRole("heading", { name: "NjordStream", level: 1 })).toBeInTheDocument();
    for (const [label, filename] of [
      ["Kibana map showing vessel movements around Denmark", "showcase2.png"],
      ["Swagger interface showing AIS replay API controls", "server.png"],
      ["Kibana map showing three vessels in different colours", "showcase1.png"],
      ["Kafka UI showing the local broker", "apache_kafka.png"],
      ["Flink dashboard showing the running AIS processing job", "apache_flink.png"],
      ["Kibana data view for indexed AIS positions", "NjordStream_data_1.png"],
    ]) {
      expect(screen.getByRole("img", { name: label })).toHaveAttribute(
        "src",
        `/Fadhillah-Portfolio/images/njordstream/${filename}`,
      );
    }
    expect(screen.queryByText("Screenshot Placeholder")).not.toBeInTheDocument();
    expect(screen.getByText(/forBoundedOutOfOrderness/)).toBeInTheDocument();
    expect(screen.getByText(/long replayGapMillis/)).toBeInTheDocument();
    expect(screen.queryByText(/historical/i)).not.toBeInTheDocument();
    scrollTo.mockRestore();
  });
});
