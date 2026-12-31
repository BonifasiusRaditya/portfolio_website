export interface NavItem {
  path: string;
  label: string;
}

/** Every item is a section of the single long home page ("/" is the top). */
export const NAV_ITEMS: NavItem[] = [
  { path: "/", label: "home" },
  { path: "/experience", label: "experience" },
  { path: "/achievements", label: "achievements" },
  { path: "/skills", label: "skills" },
  { path: "/projects", label: "projects" },
  { path: "/paper", label: "paper" },
  { path: "/journal", label: "journal" },
  { path: "/contact", label: "contact" },
];

export const ONE_PAGE_PATHS: string[] = NAV_ITEMS.map((item) => item.path);

/** Two-digit number for "§ 02 — Experience" labels. "/" is the About section (01). */
export function sectionIndex(path: string): string {
  return String(Math.max(0, NAV_ITEMS.findIndex((item) => item.path === path)) + 1).padStart(2, "0");
}
