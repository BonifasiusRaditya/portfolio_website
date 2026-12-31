/**
 * Journal entries. To publish a new note, add an object to `journalEntries`:
 * - `slug` becomes the URL (`#/journal/<slug>`), use lowercase-with-dashes.
 * - `date` is ISO `YYYY-MM-DD`; entries are sorted newest first automatically.
 * - `content` is a list of blocks: paragraph, heading, list, code or quote.
 */

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; lang?: string }
  | { type: "quote"; text: string };

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  content: JournalBlock[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "hello-journal",
    title: "Hello, Journal — why this space exists",
    date: "2027-01-01",
    summary:
      "A short note on what this journal is for: technical write-ups, learning logs and documentation of the systems I build.",
    tags: ["meta", "learning"],
    content: [
      {
        type: "p",
        text: "This journal is a working notebook. It is where I document what I learn while building LLM systems, automation workflows and hardware projects — the decisions, the dead ends, and the things I would do differently next time.",
      },
      { type: "h2", text: "What to expect" },
      {
        type: "list",
        items: [
          "Technical notes on LLM engineering: grounding, RAG, memory and evaluation.",
          "Write-ups of multi-agent and n8n automation workflows.",
          "Hardware and IoT build logs — ESP32, MQTT and everything in between.",
          "Short learning logs on tools I am picking up.",
        ],
      },
      { type: "h2", text: "How entries are structured" },
      {
        type: "p",
        text: "Each entry lives in a single data file, so publishing a note is as simple as adding an object with a title, date, tags and content blocks:",
      },
      {
        type: "code",
        lang: "ts",
        code: `{
  slug: "my-new-note",
  title: "My new note",
  date: "2027-01-15",
  summary: "One-line summary shown in the list.",
  tags: ["llm"],
  content: [{ type: "p", text: "…" }],
}`,
      },
      { type: "quote", text: "Write it down — future me will thank present me." },
    ],
  },
];

function blockText(block: JournalBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "code":
      return block.code;
    default:
      return block.text;
  }
}

export function readingTime(entry: JournalEntry): number {
  const words = entry.content.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", options);
}

export function sortedEntries(): JournalEntry[] {
  return [...journalEntries].sort((a, b) => b.date.localeCompare(a.date));
}
