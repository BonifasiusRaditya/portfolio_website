import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import { sectionIndex } from "../data/navigation";
import { skillGroups } from "../data/skills";
import { reveal } from "../lib/reveal";
import "./SkillsSection.css";

const totalSkills = skillGroups.reduce(
  (sum, group) => sum + group.sets.reduce((n, set) => n + set.skills.length, 0),
  0,
);

function jumpTo(id: string) {
  const target = document.getElementById(`skills-${id}`);
  if (!target) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  target.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
}

export default function SkillsSection() {

  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <SectionHeader
        id="skills"
        index={sectionIndex("/skills")}
        label="Skills"
        title={
          <>
            What I <em>reach for.</em>
          </>
        }
        lede={`${totalSkills} skills across ${skillGroups.length} domains — each one grounded in the research, internships and projects listed in my CV.`}
      />

      <nav className="skill-jump" aria-label="Skill categories">
        {skillGroups.map((group) => (
          <button key={group.id} type="button" className="chip" onClick={() => jumpTo(group.id)}>
            <Icon name={group.icon} />
            {group.title}
          </button>
        ))}
      </nav>

      <div className="skill-grid">
        {skillGroups.map((group, i) => (
          <section
            key={group.id}
            id={`skills-${group.id}`}
            className="skill-group reveal"
            ref={reveal}
            aria-labelledby={`skills-${group.id}-title`}
          >
            <header className="skill-group-header">
              <span className="skill-group-index">{String(i + 1).padStart(2, "0")}</span>
              <Icon name={group.icon} className="skill-group-icon" />
              <h3 id={`skills-${group.id}-title`} className="skill-group-title" tabIndex={-1}>
                {group.title}
              </h3>
            </header>
            <p className="skill-group-desc">{group.description}</p>
            {group.sets.map((set) => (
              <div key={set.label ?? group.id} className="skill-set">
                {set.label && <h4 className="skill-set-label">// {set.label}</h4>}
                <ul className="skill-rows">
                  {set.skills.map((skill) => (
                    <li key={skill.name} className="skill-row">
                      <span className="skill-name">{skill.name}</span>
                      {skill.note && <span className="skill-note">{skill.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
