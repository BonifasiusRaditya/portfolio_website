import { useEffect, useRef } from "react";

interface Experience {
  title: string;
  company: string;
  period: string;
  items: string[];
}

const experiences: Experience[] = [
  {
    title: "Assistant Lecturer of Linear Algebra and Statistics",
    company: "University of Indonesia",
    period: "Jan 2025 - Present",
    items: [
      "Checking student assignments and quizzes with the help of a custom-built AI bot (LM Gemini) for detailed and objective analysis.",
      "Creating an AI-powered grading system to provide consistent and efficient evaluation of student work.",
      "Conducting assistance sessions to prepare students for exam week.",
    ],
  },
  {
    title: "Head of Hardware Engineer",
    company: "Exercise FTUI 2025",
    period: "Jan 2025 - Dec 2025",
    items: [
      "Led a team in a hardware project with a client, achieving 70% improvement in efficiency and performance through innovative design and implementation.",
      "Managed team to deliver 4 successful internal and external projects, ensuring on time completion and alignment with organizational goals.",
      "Programming specialist especially network communication and flow management protocols.",
      "Make an internal training for staff to improve their skills especially in network communication, microcontroller programming, dan AI integration.",
    ],
  },
  {
    title: "Internship IT - Development Engineer",
    company: "PT Ceria Nugraha Indotama",
    period: "Jun 2025 - Aug 2025",
    items: [
      "Developed foundational expertise in Odoo and ERP systems within a company environment, contributing to streamlined business operations.",
      "Created a clean ERD documentation for the company's virtual machine.",
      "Created a WA-bot chatbot for login and logout processes using Node.js and TypeScript.",
      "Implemented RPC for Odoo access via terminal/code.",
    ],
  },
  {
    title: "Internship Software Engineer",
    company: "Rafiul’s Company",
    period: "Feb 2024 - March 2024",
    items: [
      "Debugging several transaction pages.",
      "Developed expertise in backend systems utilizing NodeJS and JavaScript.",
      "Creating checkout and booking pages.",
    ],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div ref={sectionRef} className="fade-in">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Experience</span>
          </div>
          <h2 className="section-title">Where I've Worked & Taught</h2>
          <p className="section-subtitle">
            My professional background across academia, hardware leadership, and software engineering internships.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => {
            const isPresent = exp.period.toLowerCase().includes("present");
            return (
              <div
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="timeline-item fade-in"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className={`timeline-dot ${isPresent ? "active" : ""}`} />
                <div className="timeline-date-wrapper">
                  <span className="timeline-date">{exp.period}</span>
                  {isPresent && <span className="timeline-badge-active">Current Role</span>}
                </div>

                <div className="timeline-card">
                  <div className="timeline-card-header">
                    <h3 className="timeline-role">{exp.title}</h3>
                    <div className="timeline-company">
                      <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                        apartment
                      </span>
                      {exp.company}
                    </div>
                  </div>

                  <ul className="timeline-bullets">
                    {exp.items.map((item, idx) => (
                      <li key={idx} className="timeline-bullet-item">
                        <span className="bullet-marker">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
