import Icon from "../components/Icon";
import Link from "../components/Link";
import SectionHeader from "../components/SectionHeader";
import { sectionIndex } from "../data/navigation";
import { papers, researchInterests, type PaperStatus } from "../data/papers";
import { reveal } from "../lib/reveal";
import "./PaperSection.css";

const STATUS_LABEL: Record<PaperStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  "under-review": "Under Review",
  preprint: "Preprint",
};

function ComingSoon() {
  return (
    <div className="paper-soon reveal" ref={reveal}>
      <div className="paper-soon-copy">
        <p className="paper-soon-status">
          <span className="status-dot" aria-hidden="true" />
          status: coming soon
        </p>
        <h3 className="paper-soon-title">
          Coming <em>soon.</em>
        </h3>
        <p className="paper-soon-text">
          Publications and scientific writing will be listed here as they are released. Meanwhile, the
          research behind them lives in my projects and journal.
        </p>
        <div className="paper-soon-actions">
          <Link to="/projects" className="btn">
            Browse Projects
            <Icon name="arrow_forward" />
          </Link>
          <Link to="/journal" className="btn btn--ghost">
            Read the Journal
            <Icon name="arrow_forward" />
          </Link>
        </div>
      </div>

      <ul className="paper-skeletons" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <li key={i} className="paper-skeleton">
            <span className="sk sk--meta" />
            <span className="sk sk--title" />
            <span className="sk sk--title sk--short" />
            <span className="sk sk--line" />
            <span className="sk sk--line" />
            <span className="sk sk--line sk--short" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PaperSection() {

  return (
    <section id="paper" className="section container" aria-labelledby="paper-title">
      <SectionHeader
        id="paper"
        index={sectionIndex("/paper")}
        label="Paper"
        title={
          <>
            Papers &amp; <em>publications.</em>
          </>
        }
        lede="Peer-reviewed publications, preprints and scientific writing."
      />

      <div className="paper-interests">
        <div className="paper-interests-label">
          <Icon name="science" />
          <span>Research focus:</span>
        </div>
        <ul className="paper-interests-list">
          {researchInterests.map((interest) => (
            <li key={interest} className="chip chip--static">
              {interest}
            </li>
          ))}
        </ul>
      </div>

      {papers.length === 0 ? (
        <ComingSoon />
      ) : (
        <ul className="paper-grid">
          {papers.map((paper) => (
            <li key={paper.title} className="paper-card reveal" ref={reveal}>
              <p className="paper-meta">
                <span>{paper.year}</span>
                <span>{paper.venue}</span>
                <span className="paper-status">{STATUS_LABEL[paper.status]}</span>
              </p>
              <h3 className="paper-title">{paper.title}</h3>
              <p className="paper-authors">{paper.authors.join(", ")}</p>
              <p className="paper-abstract">{paper.abstract}</p>
              <ul className="tag-list" aria-label="Topics">
                {paper.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              {paper.links && (
                <div className="paper-links">
                  {paper.links.pdf && (
                    <a href={paper.links.pdf} target="_blank" rel="noopener noreferrer">
                      PDF <Icon name="arrow_outward" />
                    </a>
                  )}
                  {paper.links.doi && (
                    <a href={paper.links.doi} target="_blank" rel="noopener noreferrer">
                      DOI <Icon name="arrow_outward" />
                    </a>
                  )}
                  {paper.links.code && (
                    <a href={paper.links.code} target="_blank" rel="noopener noreferrer">
                      Code <Icon name="arrow_outward" />
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
