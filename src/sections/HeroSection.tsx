import profilePhoto from "../assets/profile.webp";
import Icon from "../components/Icon";
import Link from "../components/Link";
import { profile, techTicker } from "../data/profile";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">~/raditya — computer engineering — university of indonesia</p>
            <h1 id="hero-title" className="hero-title" tabIndex={-1}>
              {profile.firstName} <em>{profile.lastName}</em>
            </h1>
            <p className="hero-role">
              <span className="hero-prompt" aria-hidden="true">
                &gt;
              </span>{" "}
              {profile.headline}
              <span className="hero-cursor" aria-hidden="true" />
            </p>
            <p className="hero-lede">{profile.tagline}</p>

            <div className="hero-actions">
              <a className="btn btn--primary" href={profile.cvUrl} download>
                Download CV
                <Icon name="download" />
              </a>
              <Link className="btn" to="/projects">
                View Projects
                <Icon name="arrow_forward" />
              </Link>
              <Link className="btn btn--ghost" to="/contact">
                Contact Me
                <Icon name="mail" />
              </Link>
            </div>
          </div>

          <figure className="hero-portrait">
            <div className="portrait-frame">
              <span className="tone">
                <img
                  src={profilePhoto}
                  alt={`Portrait of ${profile.name}`}
                  width={720}
                  height={877}
                  fetchPriority="high"
                  decoding="async"
                />
              </span>
            </div>
            <figcaption>
              <span>fig. 01</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...techTicker, ...techTicker].map((tech, i) => (
            <span key={i}>{tech}</span>
          ))}
        </div>
      </div>
    </>
  );
}
