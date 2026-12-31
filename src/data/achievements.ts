export interface Award {
  rank: string;
  title: string;
  event: string;
  year: number;
  category: string;
  icon: string;
}

export const awards: Award[] = [
  {
    rank: "2nd Runner Up",
    title: "Hackathon Microsoft AI for Accessibility",
    event: "Microsoft AI for Accessibility",
    year: 2026,
    category: "AI · Hackathon",
    icon: "emoji_events",
  },
  {
    rank: "Top 1",
    title: "Hardware Project",
    event: "Exercise FTUI 2024",
    year: 2024,
    category: "Hardware · IoT",
    icon: "military_tech",
  },
];

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
  source: string;
}

export const impactMetrics: ImpactMetric[] = [
  {
    value: "94.8%",
    label: "Intent-translation accuracy",
    detail:
      "Up from 22.5% after building a dual-storage LTM and Hybrid RAG pipeline with pgvector and Neo4j.",
    source: "LLM for AI-RAN",
  },
  {
    value: "<1.0%",
    label: "MAPE vs. live telemetry",
    detail:
      "Automated evaluation pipelines benchmarking LLM reasoning against real-time telemetry data.",
    source: "LLM for AI-RAN",
  },
  {
    value: "70%",
    label: "Efficiency improvement",
    detail: "Delivered on a client hardware project while leading the hardware engineering team.",
    source: "Exercise FTUI 2025",
  },
  {
    value: "4",
    label: "Projects delivered",
    detail: "Internal and external projects shipped on time and aligned with organizational goals.",
    source: "Exercise FTUI 2025",
  },
];
