import { useState, useEffect, useRef } from "react";
import transporterImg from "../assets/Transporter.jpeg";
import rentalImg from "../assets/RentalManagement.jpeg";
import tekkenImg from "../assets/TekkenKeyboard.jpeg";

interface Project {
  title: string;
  category: "software" | "hardware";
  tags: string[];
  items: string[];
  image?: string;
  icon: string;
}

const softwareSkills = [
  "React",
  "Node.js",
  "Dockerized",
  "TypeScript",
  "AI Integration",
  "Web Scraping",
  "Database Management",
  "Virtual Machine",
];

const hardwareSkills = [
  "ESP32",
  "Arduino",
  "Network Protocols",
  "IoT Communication",
  "AI Integration",
];

const allProjects: Project[] = [
  // ── Hardware Projects ──
  {
    title: "Transportater Robot with IoT Monitoring System",
    category: "hardware",
    image: transporterImg,
    icon: "precision_manufacturing",
    tags: ["ESP-CAM", "ESP32", "HTTP & MQTT", "Machine Learning"],
    items: [
      "Building a transporter from scratch using an ESP-CAM as a camera sensor and an ESP32 as the robot's control center.",
      "Building a website controller using the HTTP and MQTT protocols for wireless network communication between the robot and the controller.",
      "Creating an AI system on the ESP-CAM to identify the type of waste (plastic bottles) being thrown away using machine learning.",
    ],
  },
  {
    title: "Management Rental Playstation",
    category: "hardware",
    image: rentalImg,
    icon: "sports_esports",
    tags: ["IoT Broker", "MQTT", "Cloud Sync", "Hardware API"],
    items: [
      "Architected an MQTT-based messaging system for efficient data exchange between IoT devices and web APIs via a central broker.",
      "Optimized network frequency and device communication to ensure maximum stability for high-traffic rental management.",
      "Integrated hardware-to-cloud synchronization to monitor device status and rental duration in real-time.",
    ],
  },
  {
    title: "Keyboard Tekken Modding with Arduino",
    category: "hardware",
    image: tekkenImg,
    icon: "keyboard",
    tags: ["Arduino Pro Micro", "Custom Wiring", "Key Mapping", "Macros"],
    items: [
      "Creating a dedicated keyboard for playing Tekken using an Arduino Pro Micro as the main chip.",
      "Assembling simple wiring for each switch and button component with soldering irons to ensure reliable input detection and responsiveness.",
      "Implementing custom key mapping and macros to enhance gameplay experience and efficiency.",
    ],
  },
  {
    title: "Anti-cheat Tracking & Location Attendance System (ATLAS)",
    category: "hardware",
    icon: "sensors",
    tags: ["ESP32", "MQTT", "Bluetooth", "Student ID", "Dashboard"],
    items: [
      "Building a communication system between ESPs using MQTT for fast, real-time data transfer and attendance data integrity using student ID card scanning and Bluetooth connectivity between student devices.",
      "Creating a simple database to store student ID numbers and ID cards.",
      "Building a dashboard monitoring system to track student activity in class (duration, number of students, attendance percentage).",
    ],
  },

  // ── Software Projects ──
  {
    title: "Web scrapping for Job Listing in Lintas Kode",
    category: "software",
    icon: "travel_explore",
    tags: ["Web Scraping", "LinkedIn", "AI Data Maintenance", "Automation"],
    items: [
      "Developed an automated web scraping tool to aggregate remote job listings from LinkedIn worldwide, enhancing job searching efficiency.",
      "AI based job listing data maintenance to ensure it meets the expected criteria before entering the production website.",
    ],
  },
  {
    title: "Website Ranking Evaluation Mining using AI Engine",
    category: "software",
    icon: "analytics",
    tags: ["AI Engine", "Data Mining", "Database", "Frontend"],
    items: [
      "Developed an AI driven ranking system to evaluate and analyze questionnaire data from mining companies regarding operational quality.",
      "Architected a robust backend database and integrated it with a dynamic frontend for streamlined data visualization and reporting.",
      "Optimized the evaluation process by applying automated data mining techniques to assess company performance metrics.",
    ],
  },
  {
    title: "WA-bot Chatbot (Dockerized Container)",
    category: "software",
    icon: "smart_toy",
    tags: ["Docker", "TypeScript", "Linux Server", "Authentication"],
    items: [
      "Developed a secure and scalable authentication system using TypeScript to manage automated bot login and logout processes.",
      "Containerized application environments using Docker to ensure seamless and consistent deployment across Linux production servers.",
      "Maintained high system availability and performance through proactive Linux server monitoring and resource optimization.",
    ],
  },
  {
    title: "Website MAKNA for Meaning of Indonesian culture",
    category: "software",
    icon: "palette",
    tags: ["Interactive Web", "Arduino QR Code", "AI Chatbot", "Culture"],
    items: [
      "Developed an interactive website platform to preserve and display Indonesian cultural heritage through immersive digital content.",
      "Integrated a QR Code hardware (Arduino) system with the web interface to provide seamless access to localized cultural information.",
      "Implemented an AI-powered chatbot to deliver real-time, automated cultural explanations and enhance user engagement.",
    ],
  },
  {
    title: "John Garage workshop Website",
    category: "software",
    icon: "car_repair",
    tags: ["TypeScript", "Payment Order", "Optimization", "Debugging"],
    items: [
      "Debugged and optimized the John Garage website to resolve functional issues and enhance overall system stability using TypeScript.",
      "Developed a dynamic payment order interface, ensuring a seamless and secure transaction experience for users.",
    ],
  },
];

type FilterCategory = "all" | "software" | "hardware";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const sectionRef = useRef<HTMLDivElement>(null);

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
    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    activeFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div ref={sectionRef} className="fade-in">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Portfolio</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A comprehensive showcase of my software engineering and hardware / IoT innovations.
          </p>

          {/* Filter Tabs */}
          <div className="projects-filter-bar">
            <button
              className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              All Projects
              <span className="filter-count">{allProjects.length}</span>
            </button>
            <button
              className={`filter-btn ${activeFilter === "software" ? "active" : ""}`}
              onClick={() => setActiveFilter("software")}
            >
              Software Engineering
              <span className="filter-count">
                {allProjects.filter((p) => p.category === "software").length}
              </span>
            </button>
            <button
              className={`filter-btn ${activeFilter === "hardware" ? "active" : ""}`}
              onClick={() => setActiveFilter("hardware")}
            >
              Hardware & IoT
              <span className="filter-count">
                {allProjects.filter((p) => p.category === "hardware").length}
              </span>
            </button>
          </div>

          {/* Skills Overview Banner based on filter */}
          <div className="projects-skills-panel">
            <div className="skills-panel-label">
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: "var(--accent)" }}>
                terminal
              </span>
              <span>
                {activeFilter === "software"
                  ? "Software Skills Stack:"
                  : activeFilter === "hardware"
                  ? "Hardware & IoT Skills Stack:"
                  : "Core Technology Stack:"}
              </span>
            </div>
            <div className="skills-panel-tags">
              {(activeFilter === "software"
                ? softwareSkills
                : activeFilter === "hardware"
                ? hardwareSkills
                : [...softwareSkills, ...hardwareSkills]
              ).map((skill, idx) => (
                <span key={idx} className="skills-panel-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, i) => (
            <div
              key={project.title}
              className="project-card fade-in visible"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Optional Photo or Graphic Header */}
              {project.image ? (
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                  <div className="project-overlay" />
                  <span className="project-category-badge">
                    {project.category === "hardware" ? "Hardware & IoT" : "Software"}
                  </span>
                </div>
              ) : (
                <div className="project-header-graphic">
                  <div className="project-icon-badge">
                    <span className="material-symbols-outlined">{project.icon}</span>
                  </div>
                  <span className="project-category-badge">
                    {project.category === "hardware" ? "Hardware & IoT" : "Software"}
                  </span>
                </div>
              )}

              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="project-title">{project.title}</h3>

                {/* Bullet items list */}
                <ul className="project-bullet-list">
                  {project.items.map((item, idx) => (
                    <li key={idx} className="project-bullet-item">
                      <span className="bullet-marker">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
