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
import { existsSync } from "node:fs";
import { resolve } from "node:path";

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

  it("navigates to the papers page and links each report to its PDF and project", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    window.history.pushState({}, "", "/Fadhillah-Portfolio/");
    render(<App />);

    fireEvent.click(screen.getAllByRole("link", { name: "Papers" })[0]);
    expect(screen.getByRole("heading", { name: "Papers & Reports", level: 1 })).toBeInTheDocument();

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(5);
    for (const [index, credit] of [
      [0, "Advisor: Valkyrie Savage"],
      [1, "Supervisor: Thomas Troels Hildebrandt"],
      [2, "Professor: Pernille Bjørn"],
      [3, "Professor: Robert Glück"],
      [4, "Professors: Daniel Ashbrook and Valkyrie Savage"],
    ]) {
      expect(within(articles[index]).getByText(credit)).toBeInTheDocument();
    }
    for (const [index, filename, projectPath] of [
      [0, "Master_s_Thesis%20(12).pdf", "master"],
      [1, "bachelor-report.pdf", "bachelor"],
      [2, "PUK___PyMon_v2.pdf", "puk"],
    ]) {
      const article = within(articles[index]);
      expect(article.getByRole("link", { name: "Read PDF" })).toHaveAttribute(
        "href", `${import.meta.env.BASE_URL}pdfs/${filename}`,
      );
      expect(existsSync(resolve("public", "pdfs", decodeURIComponent(filename)))).toBe(true);
      expect(article.getByRole("link", { name: "View project" })).toHaveAttribute(
        "href", `/Fadhillah-Portfolio/projects/${projectPath}`,
      );
    }

    const patReport = within(articles[3]);
    expect(patReport.getByRole("heading", { name: "Discrete Simulation of Kinematic Motions in Janus" })).toBeInTheDocument();
    expect(patReport.getByText("Course project report · 2025")).toBeInTheDocument();
    expect(patReport.getByText("Course: Program Analysis and Transformation (PAT)")).toBeInTheDocument();
    expect(patReport.getByText("·")).toHaveAttribute("aria-hidden", "true");
    expect(patReport.getByRole("link", { name: "Read PDF" })).toHaveAttribute(
      "href", `${import.meta.env.BASE_URL}pdfs/PAT_Project.pdf`,
    );
    expect(existsSync(resolve("public", "pdfs", "PAT_Project.pdf"))).toBe(true);
    expect(patReport.queryByRole("link", { name: "View project" })).not.toBeInTheDocument();

    expect(within(articles[2]).getByText("Course: Project Outside of Course Scope (PUK)")).toBeInTheDocument();
    const uitReport = within(articles[4]);
    expect(uitReport.getByRole("heading", { name: "Metamaterial Visual Output" })).toBeInTheDocument();
    expect(uitReport.getByText("Course: User Interface Technology")).toBeInTheDocument();
    expect(uitReport.getByText("Course project report · 2025")).toBeInTheDocument();
    expect(uitReport.getByRole("link", { name: "Read PDF" })).toHaveAttribute(
      "href", `${import.meta.env.BASE_URL}pdfs/UITProjekt.pdf`,
    );
    expect(existsSync(resolve("public", "pdfs", "UITProjekt.pdf"))).toBe(true);

    expect(uitReport.queryByRole("dialog")).not.toBeInTheDocument();
    const citeButton = uitReport.getByRole("button", { name: "Cite" });
    expect(citeButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(citeButton);
    expect(citeButton).toHaveAttribute("aria-expanded", "true");
    const uitDialog = within(uitReport.getByRole("dialog", { name: "Cite Metamaterial Visual Output" }));
    const uitCitation = uitDialog.getByRole("textbox", { name: "Citation (select and copy)" });
    expect(uitCitation).toHaveValue(
      "Fadhillah, A., Shannon, D., & Davidsen, N. T. (2025). Metamaterial visual output [Course project report, University of Copenhagen].",
    );
    fireEvent.change(uitDialog.getByRole("combobox", { name: "Citation format" }), { target: { value: "MLA" } });
    expect(uitCitation).toHaveValue(
      'Fadhillah, Aditya, et al. "Metamaterial Visual Output." University of Copenhagen, 2025. Course project report.',
    );
    fireEvent.change(uitDialog.getByRole("combobox", { name: "Citation format" }), { target: { value: "BibTeX" } });
    expect(uitCitation).toHaveValue(
      "@misc{fadhillah2025metamaterial,\n  author = {Fadhillah, Aditya and Shannon, David and Davidsen, Nana Thostrup},\n  title = {Metamaterial Visual Output},\n  year = {2025},\n  note = {Course project report, University of Copenhagen}\n}",
    );
    fireEvent.keyDown(uitCitation, { key: "Escape" });
    expect(uitReport.queryByRole("dialog")).not.toBeInTheDocument();
    expect(citeButton).toHaveFocus();
    fireEvent.click(citeButton);
    expect(uitReport.getByRole("combobox", { name: "Citation format" })).toHaveValue("BibTeX");
    fireEvent.click(uitReport.getByRole("button", { name: "Close" }));
    expect(uitReport.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(patReport.getByRole("button", { name: "Cite" }));
    expect(patReport.getByRole("combobox", { name: "Citation format" })).toHaveValue("APA");
    const bachelorReport = within(articles[1]);
    fireEvent.click(bachelorReport.getByRole("button", { name: "Cite" }));
    expect(bachelorReport.getByRole("textbox", { name: "Citation (select and copy)" })).toHaveValue(
      "Fadhillah, A., & Frølund Schaltz, N. (2024). Development of a task list application for nursing home caregivers using DCR graphs [Bachelor's thesis, University of Copenhagen].",
    );

    fireEvent.click(screen.getByRole("link", { name: "Back to Portfolio" }));
    expect(screen.getByRole("heading", { name: /Featured Projects/i })).toBeInTheDocument();
    scrollTo.mockRestore();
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
