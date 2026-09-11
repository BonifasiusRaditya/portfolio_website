export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "GitHub", icon: "code", href: "#" },
    { label: "LinkedIn", icon: "person", href: "#" },
    { label: "Twitter", icon: "alternate_email", href: "#" },
    { label: "Email", icon: "mail", href: "#contact" },
  ];

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Brand */}
        <span className="footer-brand">
          Raditya<span className="footer-brand-accent">.</span>
        </span>

        {/* Copyright */}
        <p className="footer-copyright">
          © {currentYear} Raditya. All rights reserved.
        </p>

        {/* Social links */}
        <div className="footer-socials">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="footer-social-link"
              aria-label={link.label}
              title={link.label}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                {link.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}