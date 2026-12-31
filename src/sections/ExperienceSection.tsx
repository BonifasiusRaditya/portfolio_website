import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import { experiences, origin, type Experience } from "../data/experience";
import { sectionIndex } from "../data/navigation";
import { reveal } from "../lib/reveal";
import "./ExperienceSection.css";

type TreeRow = { type: "year"; year: string } | { type: "branch"; exp: Experience; side: "left" | "right" };

function buildRows(): TreeRow[] {
  const sorted = [...experiences].sort(
    (a, b) => b.start.localeCompare(a.start) || b.end.localeCompare(a.end),
  );
  const rows: TreeRow[] = [];
  let lastYear = "";
  sorted.forEach((exp, i) => {
    const year = exp.start.slice(0, 4);
    if (year !== lastYear) {
      rows.push({ type: "year", year });
      lastYear = year;
    }
    rows.push({ type: "branch", exp, side: i % 2 === 0 ? "right" : "left" });
  });
  return rows;
}

const rows = buildRows();
const firstYear = experiences.reduce((min, e) => (e.start < min ? e.start : min), "9999").slice(0, 4);
const lastYear = experiences.reduce((max, e) => (e.end > max ? e.end : max), "0000").slice(0, 4);

/** Canopy of branching timelines above the trunk. */
function Crown() {
  return (
    <svg className="tree-crown" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <g className="tree-lines">
        <path d="M200 170 V30" />
        <path d="M200 150 C200 128 150 118 72 98" />
        <path d="M200 150 C200 128 250 118 328 98" />
        <path d="M200 112 C200 92 168 82 140 56" />
        <path d="M200 112 C200 92 232 82 260 56" />
        <path d="M200 70 C200 54 186 40 172 22" />
        <path d="M200 70 C200 54 214 40 228 22" />
        <path d="M72 98 C58 92 44 80 34 62" />
        <path d="M328 98 C342 92 356 80 366 62" />
        <path d="M140 56 C130 46 112 40 96 30" />
        <path d="M260 56 C270 46 288 40 304 30" />
        <path d="M110 89 C104 72 108 58 116 46" />
        <path d="M290 89 C296 72 292 58 284 46" />
      </g>
      <g className="tree-leaves">
        {[
          [200, 30],
          [172, 22],
          [228, 22],
          [34, 62],
          [366, 62],
          [96, 30],
          [304, 30],
          [116, 46],
          [284, 46],
          [72, 98],
          [328, 98],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" />
        ))}
      </g>
    </svg>
  );
}

/** Roots under the trunk — where the timeline began. */
function Roots() {
  return (
    <svg className="tree-roots" viewBox="0 0 400 110" aria-hidden="true" focusable="false">
      <g className="tree-lines">
        <path d="M200 0 V64" />
        <path d="M200 24 C200 48 150 56 96 78" />
        <path d="M200 24 C200 48 250 56 304 78" />
        <path d="M200 44 C196 66 172 80 156 102" />
        <path d="M200 44 C204 66 228 80 244 102" />
        <path d="M96 78 C80 84 62 92 44 106" />
        <path d="M304 78 C320 84 338 92 356 106" />
        <path d="M130 64 C122 78 116 90 112 106" />
        <path d="M270 64 C278 78 284 90 288 106" />
      </g>
      <circle className="tree-seed" cx="200" cy="64" r="5" />
    </svg>
  );
}

function Branch({ exp, side }: { exp: Experience; side: "left" | "right" }) {
  return (
    <li className={`branch branch--${side} reveal`} ref={reveal}>
      <span className={`branch-node branch-node--${exp.kind}`} aria-hidden="true" />
      <svg className="branch-limb" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C 45 40, 55 0, 100 0" pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
      <article className="branch-card">
        <header className="branch-header">
          <p className="branch-meta">
            <time>{exp.period}</time>
            <span className="branch-type">{exp.type}</span>
          </p>
          <h3 className="branch-role">{exp.role}</h3>
          <p className="branch-org">
            <Icon name={exp.kind === "organization" ? "groups" : "apartment"} />
            {exp.organization}
          </p>
        </header>
        <ul className="branch-twigs">
          {exp.highlights.map((item) => (
            <li key={item.slice(0, 32)}>{item}</li>
          ))}
        </ul>
        <ul className="tag-list" aria-label="Skills used">
          {exp.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export default function ExperienceSection() {

  return (
    <section id="experience" className="section container" aria-labelledby="experience-title">
      <SectionHeader
        id="experience"
        index={sectionIndex("/experience")}
        label="Experience"
        title={
          <>
            The tree of <em>my timeline.</em>
          </>
        }
        lede="Every role is a branch growing from a single trunk — rooted in my studies and reaching toward the present. Newest at the crown, origin at the roots."
      />

      <div className="tree-legend" aria-label="Legend">
        <span>
          <span className="legend-node legend-node--work" aria-hidden="true" /> Work · research · teaching
        </span>
        <span>
          <span className="legend-node legend-node--organization" aria-hidden="true" /> Organization
        </span>
        <span className="legend-span">
          {experiences.length} branches · {firstYear} — {lastYear}
        </span>
      </div>

      <div className="tree">
        <div className="tree-cap tree-cap--top">
          <Crown />
          <p className="tree-cap-label">Present — the timeline continues</p>
        </div>

        <ol className="tree-trunk" aria-label="Experience, newest first">
          {rows.map((row) =>
            row.type === "year" ? (
              <li key={`year-${row.year}`} className="tree-year">
                <span>{row.year}</span>
              </li>
            ) : (
              <Branch key={`${row.exp.organization}-${row.exp.start}`} exp={row.exp} side={row.side} />
            ),
          )}
        </ol>

        <div className="tree-cap tree-cap--bottom">
          <Roots />
          <p className="tree-origin">
            <span className="tree-origin-period">Origin · {origin.period}</span>
            <span className="tree-origin-title">{origin.title}</span>
            <span className="tree-origin-org">{origin.organization}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
