import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";

const papers = [
  {
    title: "Configurable Interactive Web Interface for the Fabrication Experiment Design Tool",
    authors: "Aditya Fadhillah",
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
    year: 2026,
    type: "University project report",
    institution: "University of Copenhagen",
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
    year: 2025,
    type: "Course project report",
    institution: "University of Copenhagen",
    academicCredit: "Professor: Robert Glück",
    summary:
      "An exploration of classical mechanics in the reversible programming language Janus, using discrete time steps and integer arithmetic to simulate motion, collisions, and drag while preserving logical reversibility.",
    tags: ["Reversible programming", "Program analysis", "Simulation"],
    pdf: "PAT_Project.pdf",
  },
];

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
              <p className="text-sm font-semibold text-primary">
                {paper.type} · {paper.year}
              </p>
              <h2 className="text-2xl font-bold">{paper.title}</h2>
              <p className="text-sm text-muted-foreground">
                {paper.authors} · {paper.institution}
              </p>
              {paper.academicCredit && (
                <p className="text-sm text-muted-foreground">{paper.academicCredit}</p>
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
