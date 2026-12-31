export type PaperStatus = "published" | "accepted" | "under-review" | "preprint";

export interface Paper {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: PaperStatus;
  abstract: string;
  tags: string[];
  links?: { pdf?: string; doi?: string; code?: string };
}

/**
 * Add publications here. While this list is empty the Paper page shows a
 * "Coming Soon" state; once it has entries they render as cards.
 *
 * Example:
 * {
 *   title: "Grounding LLM Reasoning for Intent-Based O-RAN Control",
 *   authors: ["Bonifasius Raditya Pandu Hendrianto", "Co-author"],
 *   venue: "Conference / Journal name",
 *   year: 2027,
 *   status: "under-review",
 *   abstract: "One-paragraph summary…",
 *   tags: ["LLM", "Hybrid RAG", "O-RAN"],
 *   links: { pdf: "https://…", doi: "https://doi.org/…" },
 * }
 */
export const papers: Paper[] = [];

export const researchInterests: string[] = [
  "LLM reasoning & grounding",
  "Hybrid RAG & long-term memory",
  "Intent-based networking (AI-RAN / O-RAN)",
  "Multi-agent validation",
  "LLM evaluation & benchmarking",
];
