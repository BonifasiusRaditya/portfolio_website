export type ExperienceKind = "work" | "organization";

export interface Experience {
  role: string;
  organization: string;
  /** Short qualifier shown next to the period, e.g. "Research" or "Internship". */
  type: string;
  kind: ExperienceKind;
  /** ISO year-month, used for ordering the tree. */
  start: string;
  end: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export const experiences: Experience[] = [
  {
    role: "Research Assistant",
    organization: "Lab. BMW — National Taiwan University of Science and Technology",
    type: "Research",
    kind: "work",
    start: "2026-03",
    end: "2026-08",
    period: "Mar 2026 — Aug 2026",
    highlights: [
      "Architected the core LLM reasoning engine using vLLM on NVIDIA DGX to translate high-level network intents into executable O-RAN actions.",
      "Designed a dual-memory system (LTM & Hybrid RAG) via pgvector and Neo4j to ground LLM context and eliminate domain hallucinations.",
      "Built multi-agent validation pipelines to audit model reasoning and ensure deterministic, contract-compliant AI actions.",
    ],
    tags: ["vLLM", "NVIDIA DGX", "O-RAN", "pgvector", "Neo4j", "Multi-agent"],
  },
  {
    role: "Fullstack & Automation Engineer Intern",
    organization: "Moonlay Technologies",
    type: "Internship",
    kind: "work",
    start: "2026-01",
    end: "2026-06",
    period: "Jan 2026 — Jun 2026",
    highlights: [
      "Created an automation system for finance that parses and classifies financial needs data using an AI agent, orchestrated with n8n workflows.",
      "Created an agentic AI workflow for a project-management pitch-deck system based on reqtest results using OpenAI, integrated via n8n for end-to-end automation.",
      "Built an end-to-end website for the finance system with an AI agent chatbot and connected it to an ERP system.",
    ],
    tags: ["n8n", "OpenAI", "AI Agents", "ERP", "Full-stack"],
  },
  {
    role: "IT — Development Engineer Intern",
    organization: "PT Ceria Nugraha Indotama",
    type: "Internship",
    kind: "work",
    start: "2025-06",
    end: "2025-08",
    period: "Jun 2025 — Aug 2025",
    highlights: [
      "Developed foundational expertise in Odoo and ERP systems within a company environment, contributing to streamlined business operations.",
      "Created clean ERD documentation for the company's virtual machine.",
      "Created a WA-bot chatbot for login and logout processes using Node.js and TypeScript.",
      "Implemented RPC for Odoo access via terminal/code.",
    ],
    tags: ["Odoo", "ERP", "Node.js", "TypeScript", "RPC"],
  },
  {
    role: "Assistant Lecturer — Numeric Computational, Statistics & Data Analytics Fundamentals",
    organization: "University of Indonesia",
    type: "Teaching",
    kind: "work",
    start: "2025-01",
    end: "2026-08",
    period: "Jan 2025 — Aug 2026",
    highlights: [
      "Checked student assignments and quizzes with a custom-built AI bot (Ollama Cloud) for detailed and objective analysis.",
      "Conducted assistance sessions to prepare students for exam week.",
    ],
    tags: ["Ollama Cloud", "AI Grading", "Statistics", "Data Analytics"],
  },
  {
    role: "Head of Hardware Engineer",
    organization: "Exercise FTUI 2025",
    type: "Organization",
    kind: "organization",
    start: "2025-01",
    end: "2025-12",
    period: "Jan 2025 — Dec 2025",
    highlights: [
      "Led a team in a hardware project with a client, achieving a 70% improvement in efficiency.",
      "Managed the team to deliver 4 successful internal and external projects, ensuring on-time completion and alignment with organizational goals.",
      "Programming specialist, especially in network communication and flow-management protocols.",
    ],
    tags: ["Leadership", "Hardware", "Network Protocols", "IoT"],
  },
  {
    role: "Software Engineer Intern",
    organization: "Rafiul's Company",
    type: "Internship",
    kind: "work",
    start: "2024-02",
    end: "2024-03",
    period: "Feb 2024 — Mar 2024",
    highlights: [
      "Debugged several transaction pages.",
      "Developed expertise in backend systems utilizing Node.js and JavaScript.",
      "Created checkout and booking pages.",
    ],
    tags: ["Node.js", "JavaScript", "Backend"],
  },
];

/** The root of the tree: where the timeline begins. */
export const origin = {
  period: "Aug 2023",
  title: "B.S. Computer Engineering",
  organization: "University of Indonesia",
};
