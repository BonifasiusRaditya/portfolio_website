import Icon from "../components/Icon";
import Link from "../components/Link";
import SectionHeader from "../components/SectionHeader";
import { formatDate, readingTime, sortedEntries, type JournalEntry } from "../data/journal";
import { sectionIndex } from "../data/navigation";
import { reveal } from "../lib/reveal";
import "./JournalSection.css";

function groupByYear(entries: JournalEntry[]): [string, JournalEntry[]][] {
  const groups = new Map<string, JournalEntry[]>();
  for (const entry of entries) {
    const year = entry.date.slice(0, 4);
    groups.set(year, [...(groups.get(year) ?? []), entry]);
  }
  return [...groups.entries()];
}

const groups = groupByYear(sortedEntries());

export default function JournalSection() {

  return (
    <section id="journal" className="section container journal-page" aria-labelledby="journal-title">
      <SectionHeader
        id="journal"
        index={sectionIndex("/journal")}
        label="Journal"
        title={
          <>
            Notes &amp; <em>write-ups.</em>
          </>
        }
        lede="Technical notes, learning logs and documentation of the systems I build — written down so I (and you) can learn from them."
      />

      {groups.length === 0 ? (
        <p className="journal-empty">No entries yet — the first note is on its way.</p>
      ) : (
        groups.map(([year, entries]) => (
          <section key={year} className="journal-year" aria-labelledby={`journal-${year}`}>
            <h3 id={`journal-${year}`} className="journal-year-label">
              {year}
            </h3>
            <ol className="journal-list">
              {entries.map((entry) => (
                <li key={entry.slug} className="reveal" ref={reveal}>
                  <Link to={`/journal/${entry.slug}`} className="journal-item">
                    <time className="journal-date" dateTime={entry.date}>
                      {formatDate(entry.date, { month: "short", day: "2-digit" })}
                    </time>
                    <span className="journal-main">
                      <span className="journal-title">{entry.title}</span>
                      <span className="journal-summary">{entry.summary}</span>
                      <span className="journal-tags">
                        {entry.tags.map((tag) => (
                          <span key={tag}>#{tag}</span>
                        ))}
                      </span>
                    </span>
                    <span className="journal-read">{readingTime(entry)} min read</span>
                    <Icon name="arrow_outward" className="journal-arrow" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))
      )}
    </section>
  );
}
