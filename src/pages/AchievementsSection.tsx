import { useEffect, useRef } from "react";

const achievements = [
  {
    icon: "emoji_events",
    title: "Hackathon Winner",
    year: "2024",
    description:
      "Won first place at a national-level hackathon for developing an innovative solution that addressed real-world challenges using AI and web technologies.",
  },
  {
    icon: "school",
    title: "Dean's List Scholar",
    year: "2023",
    description:
      "Consistently achieved top academic performance, earning recognition on the Dean's List for outstanding academic excellence and dedication.",
  },
  {
    icon: "workspace_premium",
    title: "Certified Developer",
    year: "2023",
    description:
      "Earned professional certification in cloud technologies and modern web development, validating expertise in industry-standard tools and practices.",
  },
  {
    icon: "groups",
    title: "Community Leader",
    year: "2022",
    description:
      "Founded and led a developer community of 200+ members, organizing workshops, tech talks, and collaborative coding events.",
  },
  {
    icon: "code",
    title: "Open Source Contributor",
    year: "2022",
    description:
      "Contributed to major open-source projects with 50+ pull requests merged, improving documentation, fixing bugs, and adding new features.",
  },
  {
    icon: "military_tech",
    title: "Best Project Award",
    year: "2021",
    description:
      "Received the Best Final Project Award for developing an innovative application that solved a real-world problem with exceptional design and functionality.",
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (gridRef.current) observer.observe(gridRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <div ref={sectionRef} className="fade-in">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Achievements</span>
          </div>
          <h2 className="section-title">Awards & Recognition</h2>
          <p className="section-subtitle">
            Milestones and accomplishments that reflect my dedication and growth.
          </p>
        </div>

        <div ref={gridRef} className="achievements-grid stagger-children">
          {achievements.map((achievement, i) => (
            <div key={i} className="achievement-card">
              <div className="achievement-icon">
                <span className="material-symbols-outlined">{achievement.icon}</span>
              </div>
              <div className="achievement-year">{achievement.year}</div>
              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-description">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
