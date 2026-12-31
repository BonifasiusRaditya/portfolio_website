export const profile = {
  name: "Bonifasius Raditya Pandu Hendrianto",
  firstName: "Bonifasius Raditya",
  lastName: "Pandu Hendrianto",
  nickname: "Raditya",
  headline: "Computer Engineer · AI & LLM Systems",
  tagline:
    "I build end-to-end LLM systems — grounded reasoning pipelines, multi-agent orchestration, and the backends that ship them to real users.",
  location: "Jakarta, Indonesia",
  education: {
    degree: "B.S. Computer Engineering",
    school: "University of Indonesia",
    period: "Aug 2023 — Present",
  },
  languages: ["Bahasa Indonesia", "English", "Japanese"],
  interests: ["LLM engineering", "Multi-agent systems", "AI automation", "IoT & hardware"],
  email: "radityahendrianto@gmail.com",
  phone: "+62 877-3560-9133",
  phoneHref: "tel:+6287735609133",
  linkedin: "https://www.linkedin.com/in/bonifasius-raditya-pandu-hendrianto-46165927b/",
  github: "https://github.com/BonifasiusRaditya",
  cvUrl: `${import.meta.env.BASE_URL}CV_BonifasiusRadityaPanduHendrianto.pdf`,
} as const;

export const aboutParagraphs: string[] = [
  "I'm Raditya — a Computer Engineering student at the University of Indonesia with hands-on experience building end-to-end LLM systems: context-grounded reasoning pipelines, multi-agent orchestration, low-code automation with n8n, and backend integration in Node.js and Golang.",
  "I've deployed and fine-tuned open-source LLMs (Gemma, Nemotron) via vLLM on NVIDIA DGX, designed dual-memory architectures that ground model context and eliminate hallucinations, and built evaluation pipelines that benchmark LLM reasoning against real-world data.",
  "I enjoy translating business requirements into scalable AI solutions — from financial process automation and intelligent document classification to network intelligence systems.",
];

export type ContactKind = "email" | "linkedin" | "github" | "phone" | "location";

export interface ContactLink {
  kind: ContactKind;
  label: string;
  value: string;
  href?: string;
}

export const contactLinks: ContactLink[] = [
  { kind: "email", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    kind: "linkedin",
    label: "LinkedIn",
    value: "in/bonifasius-raditya-pandu-hendrianto",
    href: profile.linkedin,
  },
  { kind: "github", label: "GitHub", value: "github.com/BonifasiusRaditya", href: profile.github },
  { kind: "phone", label: "Phone", value: profile.phone, href: profile.phoneHref },
  { kind: "location", label: "Location", value: profile.location },
];

export const techTicker: string[] = [
  "Python",
  "Golang",
  "TypeScript",
  "FastAPI",
  "vLLM",
  "LangChain",
  "Hybrid RAG",
  "pgvector",
  "Neo4j",
  "n8n",
  "OpenAI",
  "Gemini API",
  "Ollama",
  "MCP",
  "Supabase",
  "Docker",
  "React",
  "ESP32",
  "MQTT",
  "Power Automate",
];
