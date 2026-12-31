import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import { awards, impactMetrics } from "../data/achievements";
import { sectionIndex } from "../data/navigation";
import { reveal } from "../lib/reveal";
import "./AchievementsSection.css";

const sortedAwards = [...awards].sort((a, b) => b.year - a.year);

export default function AchievementsSection() {

  return (
    <section id="achievements" className="section container" aria-labelledby="achievements-title">
      <SectionHeader
        id="achievements"
        index={sectionIndex("/achievements")}
        label="Achievements"
        title={
          <>
            Recognition &amp; <em>results.</em>
          </>
        }
        lede="Awards and competition placements first, followed by the measurable outcomes behind my work."
      />

      <section className="achv-block" aria-labelledby="awards-title">
        <h3 id="awards-title" className="group-label">
          // Awards &amp; competitions
        </h3>
        <ol className="award-list">
          {sortedAwards.map((award, i) => (
            <li key={award.title} className="award-card reveal" ref={reveal}>
              <div className="award-top">
                <span className="award-index">A / {String(i + 1).padStart(2, "0")}</span>
                <Icon name={award.icon} className="award-icon" />
              </div>
              <p className="award-rank">{award.rank}</p>
              <h4 className="award-title">{award.title}</h4>
              <dl className="award-meta">
                <div>
                  <dt>Event</dt>
                  <dd>{award.event}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{award.year}</dd>
                </div>
                <div>
                  <dt>Field</dt>
                  <dd>{award.category}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section className="achv-block" aria-labelledby="impact-title">
        <h3 id="impact-title" className="group-label">
          // Measurable impact
        </h3>
        <ul className="impact-list">
          {impactMetrics.map((metric) => (
            <li key={metric.label} className="impact-row reveal" ref={reveal}>
              <span className="impact-value">{metric.value}</span>
              <div className="impact-body">
                <h4 className="impact-label">{metric.label}</h4>
                <p className="impact-detail">{metric.detail}</p>
              </div>
              <span className="impact-source">{metric.source}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
