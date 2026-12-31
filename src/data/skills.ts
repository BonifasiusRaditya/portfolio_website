export interface Skill {
  name: string;
  /** Where or how the skill is used — keeps the list grounded in real work. */
  note?: string;
}

export interface SkillSet {
  label?: string;
  skills: Skill[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  description: string;
  sets: SkillSet[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI & LLM Engineering",
    icon: "psychology",
    description: "Designing, grounding and evaluating LLM systems end to end.",
    sets: [
      {
        skills: [
          { name: "LLM Engineering", note: "RAG · LTM · prompt engineering" },
          { name: "LangChain", note: "AI Assignment Checking Bot" },
          { name: "vLLM serving", note: "Gemma · Nemotron on NVIDIA DGX" },
          { name: "Hybrid RAG & long-term memory", note: "pgvector · Neo4j" },
          { name: "Multi-agent orchestration", note: "validation & revision loops" },
          { name: "Model Context Protocol (MCP)", note: "TrendForge × FastAPI" },
          { name: "LLM evaluation pipelines", note: "benchmarks vs. real-world data" },
          { name: "Structured output & JSON schema", note: "guardrails · citation checks" },
          { name: "OpenAI · Gemini API · Ollama", note: "agents & classification" },
        ],
      },
    ],
  },
  {
    id: "ai-tools",
    title: "AI Coding & Agent Tools",
    icon: "smart_toy",
    description: "Agentic tools I use daily to plan, build and review software faster.",
    sets: [
      {
        skills: [
          { name: "Claude Code", note: "agentic coding" },
          { name: "Codex", note: "agentic coding" },
          { name: "OpenCode", note: "agentic coding" },
          { name: "9Router", note: "model routing" },
          { name: "Antigravity", note: "agentic IDE" },
          { name: "Tencent WorkBuddy", note: "Planner · Writer · Reviewer agents" },
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    icon: "dns",
    description: "APIs, gateways and data stores behind AI products.",
    sets: [
      {
        skills: [
          { name: "FastAPI", note: "AI services" },
          { name: "REST API design" },
          { name: "Golang API gateway" },
          { name: "Node.js", note: "WA-bot · backend systems" },
          { name: "PostgreSQL · pgvector", note: "vector search" },
          { name: "Neo4j", note: "knowledge graphs" },
          { name: "ERP integration", note: "Odoo RPC · finance ERP" },
        ],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "web",
    description: "Interfaces that make AI and data usable.",
    sets: [
      {
        skills: [
          { name: "React", note: "this site · dashboards" },
          { name: "TypeScript" },
          { name: "JavaScript" },
          { name: "End-to-end web apps", note: "finance system · AI chatbot" },
          { name: "Interactive web experiences", note: "MAKNA" },
        ],
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Low-Code",
    icon: "cloud",
    description: "Deploying, automating and operating systems in production.",
    sets: [
      {
        skills: [
          { name: "Docker", note: "containerized WA-bot" },
          { name: "Linux server operations" },
          { name: "NVIDIA DGX", note: "LLM serving" },
          { name: "Supabase · Neon", note: "managed Postgres" },
          { name: "Alibaba Cloud" },
          { name: "n8n", note: "AI workflow orchestration" },
          { name: "Power Automate · Power BI" },
          { name: "Microsoft SharePoint", note: "document routing" },
        ],
      },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & IoT",
    icon: "memory",
    description: "Microcontrollers, sensors and the networks that connect them.",
    sets: [
      {
        skills: [
          { name: "ESP32 · ESP-CAM", note: "robotics · on-device ML" },
          { name: "Arduino", note: "Pro Micro · QR systems" },
          { name: "MQTT · HTTP", note: "device ↔ web communication" },
          { name: "Network communication protocols", note: "flow management" },
          { name: "Hardware–cloud synchronization" },
          { name: "Soldering & custom wiring" },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Networking & Cybersecurity",
    icon: "shield",
    description: "Network design, monitoring and intent-based networking.",
    sets: [
      {
        skills: [
          { name: "Cisco Packet Tracer", note: "network simulation" },
          { name: "IDS", note: "intrusion detection systems" },
          { name: "O-RAN / AI-RAN", note: "intent-based networking" },
        ],
      },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    icon: "translate",
    description: "Programming languages I build with and languages I speak.",
    sets: [
      {
        label: "Programming",
        skills: [
          { name: "Python" },
          { name: "Golang" },
          { name: "JavaScript / TypeScript" },
          { name: "C / C++" },
          { name: "C#" },
        ],
      },
      {
        label: "Spoken",
        skills: [{ name: "Bahasa Indonesia" }, { name: "English" }, { name: "Japanese" }],
      },
    ],
  },
];
