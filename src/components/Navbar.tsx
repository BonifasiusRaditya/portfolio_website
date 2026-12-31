import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/navigation";
import { isActivePath, usePath } from "../lib/router";
import { isOnePagePath, useActiveSection } from "../lib/sections";
import Link from "./Link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const routePath = usePath();
  const activeSection = useActiveSection();
  // On the long page the highlighted link follows the scroll position.
  const onePage = isOnePagePath(routePath);
  const path = onePage ? activeSection : routePath;
  const currentType = onePage ? "location" : "page";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-nav${scrolled || menuOpen ? " is-solid" : ""}`}>
      <nav className="nav-inner container" aria-label="Primary">
        <Link to="/" className="nav-brand" onClick={closeMenu} aria-label="Raditya — home">
          raditya<span className="nav-brand-dot">.</span>
        </Link>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="nav-link"
                aria-current={isActivePath(path, item.path) ? currentType : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className={`nav-menu-btn${menuOpen ? " is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div id="mobile-nav" className="mobile-nav" hidden={!menuOpen}>
        <ul className="container">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="mobile-nav-link"
                aria-current={isActivePath(path, item.path) ? currentType : undefined}
                onClick={closeMenu}
              >
                <span className="mobile-nav-index">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
