import { useEffect, useRef } from "react";
import { NAV_ITEMS } from "../data/navigation";
import { usePageMeta } from "../hooks/usePageMeta";
import { hasNavigated, toHref } from "../lib/router";
import { scrollToPath, sectionIdFor, setActiveSection } from "../lib/sections";
import AboutSection from "../sections/AboutSection";
import AchievementsSection from "../sections/AchievementsSection";
import ContactSection from "../sections/ContactSection";
import ExperienceSection from "../sections/ExperienceSection";
import HeroSection from "../sections/HeroSection";
import JournalSection from "../sections/JournalSection";
import PaperSection from "../sections/PaperSection";
import ProjectsSection from "../sections/ProjectsSection";
import SkillsSection from "../sections/SkillsSection";

/** Portion of the viewport (from the top) a section must cross to become active. */
const SPY_LINE = 0.4;

/** The single long page: every nav link scrolls to one of these sections. */
export default function HomePage({ path }: { path: string }) {
  usePageMeta();
  const lastPath = useRef<string | null>(null);

  // Scroll to the section named in the URL (on load, nav clicks, back/forward).
  useEffect(() => {
    if (lastPath.current === path) return;
    const initial = lastPath.current === null;
    lastPath.current = path;

    const heading = scrollToPath(path, !initial);
    if (!initial || hasNavigated()) heading?.focus({ preventScroll: true });

    // Web fonts can shift the layout after the first jump on a deep link.
    if (initial && path !== "/") {
      void document.fonts.ready.then(() => {
        if (window.location.hash === toHref(path)) scrollToPath(path, false);
      });
    }
  }, [path]);

  // Scroll-spy: highlight the nav link of the section currently in view.
  useEffect(() => {
    const targets = NAV_ITEMS.map((item) => {
      const id = sectionIdFor(item.path);
      return { path: item.path, el: id ? document.getElementById(id) : null };
    });
    const lastItem = NAV_ITEMS[NAV_ITEMS.length - 1].path;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * SPY_LINE;
      let active = "/";
      for (const target of targets) {
        if (target.el && target.el.getBoundingClientRect().top <= line) active = target.path;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? lastItem : active);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="home">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <AchievementsSection />
      <SkillsSection />
      <ProjectsSection />
      <PaperSection />
      <JournalSection />
      <ContactSection />
    </div>
  );
}
