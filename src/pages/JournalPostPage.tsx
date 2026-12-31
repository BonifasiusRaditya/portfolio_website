import Icon from "../components/Icon";
import Link from "../components/Link";
import { formatDate, journalEntries, readingTime, type JournalBlock, type JournalEntry } from "../data/journal";
import { usePageMeta } from "../hooks/usePageMeta";
import NotFoundPage from "./NotFoundPage";
import "../sections/JournalSection.css";

function Block({ block }: { block: JournalBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre data-lang={block.lang}>
          <code>{block.code}</code>
        </pre>
      );
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{block.text}</p>;
  }
}

function JournalPost({ entry }: { entry: JournalEntry }) {
  const headingRef = usePageMeta(entry.title);

  return (
    <article className="page container journal-post">
      <Link to="/journal" className="journal-back">
        <Icon name="arrow_back" />
        All entries
      </Link>
      <header className="journal-post-header">
        <p className="section-label">
          <time dateTime={entry.date}>
            {formatDate(entry.date, { year: "numeric", month: "long", day: "numeric" })}
          </time>{" "}
          · {readingTime(entry)} min read
        </p>
        <h1 className="page-title journal-post-title" ref={headingRef} tabIndex={-1}>
          {entry.title}
        </h1>
        <p className="journal-tags">
          {entry.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      </header>
      <div className="prose">
        {entry.content.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </article>
  );
}

export default function JournalPostPage({ slug }: { slug: string }) {
  const entry = journalEntries.find((e) => e.slug === slug);
  return entry ? <JournalPost entry={entry} /> : <NotFoundPage />;
}
