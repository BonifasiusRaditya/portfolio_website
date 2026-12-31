import { useSyncExternalStore } from "react";
import { ONE_PAGE_PATHS } from "../data/navigation";

/**
 * Helpers for the single long page: every nav path except journal posts maps
 * to a <section id="..."> on the home page.
 */

export function isOnePagePath(path: string): boolean {
  return ONE_PAGE_PATHS.includes(path);
}

export function sectionIdFor(path: string): string | null {
  return path === "/" ? null : path.slice(1);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scrolls to the section for `path` (or the top for "/") and returns its
 * heading so callers can move focus. Returns null when the section isn't rendered.
 */
export function scrollToPath(path: string, smooth = true): HTMLElement | null {
  const behavior: ScrollBehavior = smooth && !prefersReducedMotion() ? "smooth" : "instant";
  const id = sectionIdFor(path);
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return document.querySelector<HTMLElement>("h1");
  }
  const section = document.getElementById(id);
  if (!section) return null;
  section.scrollIntoView({ behavior, block: "start" });
  return section.querySelector<HTMLElement>("h2");
}

/* Active section (scroll-spy) store shared by the page and the navbar. */
let activePath = "/";
const listeners = new Set<() => void>();

export function setActiveSection(path: string) {
  if (path === activePath) return;
  activePath = path;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActiveSection(): string {
  return useSyncExternalStore(
    subscribe,
    () => activePath,
    () => "/",
  );
}
