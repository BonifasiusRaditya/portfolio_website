import SectionHeader from "../components/SectionHeader";
import { sectionIndex } from "../data/navigation";
import { aboutParagraphs, profile } from "../data/profile";
import { reveal } from "../lib/reveal";
import "./AboutSection.css";

const facts = [
  { term: "based", detail: profile.location },
  { term: "studying", detail: `${profile.education.degree} · ${profile.education.school}` },
  { term: "since", detail: profile.education.period },
  { term: "languages", detail: profile.languages.join(" · ") },
  { term: "interests", detail: profile.interests.join(" · ") },
];

export default function AboutSection() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <SectionHeader
        id="about"
        index={sectionIndex("/")}
        label="About"
        title={
          <>
            A brief <em>introduction.</em>
          </>
        }
      />
      <div className="about-grid">
        <div className="about-prose reveal" ref={reveal}>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <dl className="about-facts reveal" ref={reveal}>
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
