import { contactLinks, profile } from "../data/profile";
import ContactIcon from "./ContactIcon";

const socials = contactLinks.filter(
  (link) => link.kind === "github" || link.kind === "linkedin" || link.kind === "email",
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          raditya<span className="nav-brand-dot">.</span>
        </p>
        <p className="footer-copy">
          © {year} {profile.name}
        </p>
        <ul className="footer-socials">
          {socials.map((link) => (
            <li key={link.kind}>
              <a
                href={link.href}
                className="footer-social"
                aria-label={link.label}
                title={link.label}
                {...(link.kind === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <ContactIcon kind={link.kind} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
