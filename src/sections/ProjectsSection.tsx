import { useState } from "react";
import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import { sectionIndex } from "../data/navigation";
import { allProjects, hardwareSkills, softwareSkills, type ProjectCategory } from "../data/projects";
import { reveal } from "../lib/reveal";
import "./ProjectsSection.css";

type FilterCategory = "all" | ProjectCategory;

const filters: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "software", label: "Software Engineering" },
  { id: "hardware", label: "Hardware & IoT" },
];

function countFor(filter: FilterCategory): number {
  return filter === "all" ? allProjects.length : allProjects.filter((p) => p.category === filter).length;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProjects =
    activeFilter === "all" ? allProjects : allProjects.filter((p) => p.category === activeFilter);

  const panelSkills =
    activeFilter === "software"
      ? softwareSkills
      : activeFilter === "hardware"
        ? hardwareSkills
        : [...new Set([...softwareSkills, ...hardwareSkills])];

  return (
    <section id="projects" className="section container projects-page" aria-labelledby="projects-title">
      <SectionHeader
        id="projects"
        index={sectionIndex("/projects")}
        label="Portfolio"
        title={
          <>
            Featured <em>projects.</em>
          </>
        }
        lede="A comprehensive showcase of my AI, software engineering and hardware / IoT innovations."
      />

      {/* Filter Tabs */}
      <div className="projects-filter-bar" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`filter-btn${activeFilter === filter.id ? " active" : ""}`}
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
            <span className="filter-count">{countFor(filter.id)}</span>
          </button>
        ))}
      </div>

      {/* Skills Overview Banner based on filter */}
      <div className="projects-skills-panel">
        <div className="skills-panel-label">
          <Icon name="terminal" />
          <span>
            {activeFilter === "software"
              ? "Software Skills Stack:"
              : activeFilter === "hardware"
                ? "Hardware & IoT Skills Stack:"
                : "Core Technology Stack:"}
          </span>
        </div>
        <ul className="skills-panel-tags">
          {panelSkills.map((skill) => (
            <li key={skill} className="skills-panel-chip">
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Projects Grid */}
      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} projects
      </p>
      <ul className="projects-grid">
        {filteredProjects.map((project) => (
          <li key={project.title} className="project-card reveal" ref={reveal}>
            {project.image ? (
              <div className="project-image-wrapper">
                <span className="tone">
                  <img src={project.image} alt={project.title} className="project-image" loading="lazy" decoding="async" />
                </span>
                <span className="project-category-badge">
                  {project.category === "hardware" ? "Hardware & IoT" : "Software"}
                </span>
              </div>
            ) : (
              <div className="project-header-graphic">
                <div className="project-icon-badge">
                  <Icon name={project.icon} />
                </div>
                <span className="project-category-badge">
                  {project.category === "hardware" ? "Hardware & IoT" : "Software"}
                </span>
              </div>
            )}

            <div className="project-body">
              <ul className="tag-list" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>

              <h3 className="project-title">{project.title}</h3>

              <ul className="project-bullet-list">
                {project.items.map((item) => (
                  <li key={item.slice(0, 32)} className="project-bullet-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
