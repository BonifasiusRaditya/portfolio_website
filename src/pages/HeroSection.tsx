import { useEffect, useRef } from "react";
import profilePhoto from "../assets/profile2.png";

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [contentRef.current, visualRef.current];
    elements.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = i === 0 ? "translateX(-30px)" : "translateX(30px)";
      el.style.transition = `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.2}s`;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translate(0)";
      }, 200);
    });
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Content */}
          <div ref={contentRef} className="hero-content">

            <h1 className="hero-name">
              Building
              <br />
              <span className="hero-name-gradient">Digital</span>
              <br />
              Experiences.
            </h1>

            <div className="hero-role">
              <span>&lt;</span>
              Software Developer
              <span>/&gt;</span>
              <span className="hero-role-cursor" />
            </div>

            <p className="hero-description">
              I craft clean, scalable, and user-focused applications. Passionate about 
              turning complex problems into elegant solutions with modern technologies.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Get in Touch
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  arrow_forward
                </span>
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-number">3+</div>
                <div className="hero-stat-label">Years Experience</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">10+</div>
                <div className="hero-stat-label">Projects Built</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">5+</div>
                <div className="hero-stat-label">Technologies</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div ref={visualRef} className="hero-visual">
            <div className="hero-deco-ring hero-deco-ring--1" />
            <div className="hero-deco-ring hero-deco-ring--2" />

            <div className="hero-image-wrapper">
              <div className="hero-image-frame">
                <img
                  src={profilePhoto}
                  alt="Raditya - Software Developer"
                  className="hero-image"
                />
              </div>

              {/* Floating badge - top */}
              <div className="hero-floating-badge hero-floating-badge--top">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span className="badge-icon material-symbols-outlined">code</span>
                  <div>
                    <span className="badge-text">Clean Code</span>
                    <span className="badge-subtext">Best practices</span>
                  </div>
                </div>
              </div>

              {/* Floating badge - bottom */}
              <div className="hero-floating-badge hero-floating-badge--bottom">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span className="badge-icon material-symbols-outlined">rocket_launch</span>
                  <div>
                    <span className="badge-text">Fast Delivery</span>
                    <span className="badge-subtext">On-time results</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
