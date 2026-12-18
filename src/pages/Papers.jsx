import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";

const papers = [
  {
    title: "Configurable Interactive Web Interface for the Fabrication Experiment Design Tool",
    authors: "Aditya Fadhillah",
    citationAuthors: [{ given: "Aditya", family: "Fadhillah" }],
    citationTitle: "Configurable interactive web interface for the Fabrication Experiment Design Tool",
    citationKey: "fadhillah2026fabrication",
    year: 2026,
    type: "Master's thesis",
    institution: "University of Copenhagen",
    academicCredit: "Advisor: Valkyrie Savage",
    summary:
      "A block-based visual editor for planning and executing reproducible fabrication experiments. The thesis explores how visual programming can make the Fabrication Experiment Design Tool more accessible while generating executable Python.",
    tags: ["Visual programming", "Digital fabrication", "Human-computer interaction"],
    pdf: "Master_s_Thesis%20(12).pdf",
    projectPath: "/projects/master",
  },
  {
    title: "Development of a Task List Application for Nursing Home Caregivers Using DCR Graphs",
    authors: "Aditya Fadhillah and Nikolaj Frølund Schaltz",
    citationAuthors: [
      { given: "Aditya", family: "Fadhillah" },
      { given: "Nikolaj", family: "Frølund Schaltz" },
    ],
    citationTitle: "Development of a task list application for nursing home caregivers using DCR graphs",
    citationKey: "fadhillah2024tasklist",
    year: 2024,
    type: "Bachelor's thesis",
    institution: "University of Copenhagen",
    academicCredit: "Supervisor: Thomas Troels Hildebrandt",
    summary:
      "A process-aware task management application for nursing home caregivers, developed with participatory design and Dynamic Condition Response graphs to support detailed, shift-specific workflows.",
    tags: ["Healthcare", "DCR graphs", "Participatory design"],
    pdf: "bachelor-report.pdf",
    projectPath: "/projects/bachelor",
  },
  {
    title: "Potential of Serious Games to Support Hyperfocus or Flow Experience in Programming Exercises",
    authors: "Aditya Fadhillah and Qianqian Fang",
    citationAuthors: [
      { given: "Aditya", family: "Fadhillah" },
      { given: "Qianqian", family: "Fang" },
    ],
    citationTitle: "Potential of serious games to support hyperfocus or flow experience in programming exercises",
    citationKey: "fadhillah2026pymon",
    year: 2026,
    type: "University project report",
    institution: "University of Copenhagen",
    course: "Project Outside of Course Scope (PUK)",
    academicCredit: "Professor: Pernille Bjørn",
    summary:
      "An investigation into game-based programming practice through PyMon, a browser-based learning platform that combines Python exercises with an adventure game.",
    tags: ["Serious games", "Programming education", "Flow"],
    pdf: "PUK___PyMon_v2.pdf",
    projectPath: "/projects/puk",
  },
  {
    title: "Discrete Simulation of Kinematic Motions in Janus",
    authors: "Aditya Fadhillah",
    citationAuthors: [{ given: "Aditya", family: "Fadhillah" }],
    citationTitle: "Discrete simulation of kinematic motions in Janus",
    citationKey: "fadhillah2025janus",
    year: 2025,
    type: "Course project report",
    institution: "University of Copenhagen",
    course: "Program Analysis and Transformation (PAT)",
    academicCredit: "Professor: Robert Glück",
    summary:
      "An exploration of classical mechanics in the reversible programming language Janus, using discrete time steps and integer arithmetic to simulate motion, collisions, and drag while preserving logical reversibility.",
    tags: ["Reversible programming", "Program analysis", "Simulation"],
    pdf: "PAT_Project.pdf",
  },
  {
    title: "Metamaterial Visual Output",
    authors: "Aditya Fadhillah, David Shannon, and Nana Thostrup Davidsen",
    citationAuthors: [
      { given: "Aditya", family: "Fadhillah" },
      { given: "David", family: "Shannon" },
      { given: "Nana Thostrup", family: "Davidsen" },
    ],
    citationTitle: "Metamaterial visual output",
    citationKey: "fadhillah2025metamaterial",
    year: 2025,
    type: "Course project report",
    institution: "University of Copenhagen",
    course: "User Interface Technology",
    academicCredit: "Professors: Daniel Ashbrook and Valkyrie Savage",
    summary:
      "A study of 3D-printed flexible metamaterial cells that reveal colours under compression or shear, exploring and evaluating different cell configurations.",
    tags: ["Metamaterials", "Digital fabrication", "User interface technology"],
    pdf: "UITProjekt.pdf",
  },
];

const citationFor = (paper, format) => {
  const { citationAuthors, citationTitle, citationKey, year, type, institution } = paper;
  if (format === "BibTeX") {
    const authors = citationAuthors.map(({ given, family }) => `${family}, ${given}`).join(" and ");
    return `@misc{${citationKey},\n  author = {${authors}},\n  title = {${paper.title}},\n  year = {${year}},\n  note = {${type}, ${institution}}\n}`;
  }
  if (format === "MLA") {
    const [first, ...others] = citationAuthors;
    const author = others.length > 1
      ? `${first.family}, ${first.given}, et al`
      : `${first.family}, ${first.given}${others.map(({ given, family }) => `, and ${given} ${family}`).join("")}`;
    return `${author}. "${paper.title}." ${institution}, ${year}. ${type}.`;
  }
  const authors = citationAuthors.map(({ given, family }) =>
    `${family}, ${given.split(" ").map((name) => `${name[0]}.`).join(" ")}`,
  );
  const authorText = authors.length === 1
    ? authors[0]
    : `${authors.slice(0, -1).join(", ")}, & ${authors[authors.length - 1]}`;
  return `${authorText} (${year}). ${citationTitle} [${type}, ${institution}].`;
};

const PaperCitation = ({ paper }) => {
  const [format, setFormat] = useState("APA");
  const [open, setOpen] = useState(false);
  const popupId = useId();
  const buttonRef = useRef(null);

  return (
    <div
      className="relative z-20 shrink-0"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? popupId : undefined}
        onClick={() => setOpen(!open)}
        className="text-sm italic text-primary hover:opacity-80"
      >
        Cite
      </button>
      {open && (
        <div
          id={popupId}
          role="dialog"
          aria-label={`Cite ${paper.title}`}
          className="absolute right-0 top-full mt-2 w-[min(20rem,calc(100vw-4rem))] space-y-3 rounded-lg border border-border bg-card p-4 shadow-lg"
        >
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium">
              Citation format
              <select
                value={format}
                onChange={(event) => setFormat(event.target.value)}
                className="ml-3 rounded border border-border bg-background px-2 py-1 text-foreground"
              >
                <option>APA</option>
                <option>MLA</option>
                <option>BibTeX</option>
              </select>
            </label>
            <button type="button" onClick={() => { setOpen(false); buttonRef.current?.focus(); }} className="text-sm text-primary hover:opacity-80">
              Close
            </button>
          </div>
          <label className="block text-sm font-medium">
            Citation (select and copy)
            <textarea
              readOnly
              value={citationFor(paper, format)}
              rows={format === "BibTeX" ? 6 : 3}
              onFocus={(event) => event.target.select()}
              className="mt-2 block w-full rounded border border-border bg-background p-3 text-sm text-foreground"
            />
          </label>
        </div>
      )}
    </div>
  );
};

export const Papers = () => {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-12">
      <ThemeToggle />
      <main className="container max-w-4xl mx-auto space-y-10 text-left">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>

        <header className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-primary font-semibold">
            Research and academic work
          </p>
          <h1 className="text-4xl md:text-5xl font-bold">Papers &amp; Reports</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A selection of theses and project reports exploring software, design, and learning.
          </p>
        </header>

        <div className="space-y-6">
          {papers.map((paper) => (
            <article key={paper.title} className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-semibold text-primary">
                  {paper.type} · {paper.year}
                </p>
                <PaperCitation paper={paper} />
              </div>
              <h2 className="text-2xl font-bold">{paper.title}</h2>
              <p className="text-sm text-muted-foreground">
                {paper.authors} · {paper.institution}
              </p>
              {(paper.academicCredit || paper.course) && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  {paper.academicCredit && <p>{paper.academicCredit}</p>}
                  {paper.course && (
                    <p>
                      {paper.academicCredit && <span aria-hidden="true" className="mr-4">·</span>}
                      Course: {paper.course}
                    </p>
                  )}
                </div>
              )}
              <p className="text-muted-foreground leading-relaxed">{paper.summary}</p>
              <div className="flex flex-wrap gap-2">
                {paper.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 text-xs border border-border font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={`${import.meta.env.BASE_URL}pdfs/${paper.pdf}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cosmic-button inline-flex items-center gap-2"
                >
                  <FileText size={18} /> Read PDF
                </a>
                {paper.projectPath && (
                  <Link
                    to={paper.projectPath}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:opacity-80 transition-opacity"
                  >
                    View project <ArrowRight size={18} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};
