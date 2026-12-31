import { useCallback, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

// Keep in sync with the inline theme bootstrap script in index.html.
const STORAGE_KEY = "theme";
const THEME_COLORS: Record<Theme, string> = { dark: "#161616", light: "#fafafa" };

const listeners = new Set<() => void>();

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, (): Theme => "dark");
  const toggleTheme = useCallback(() => applyTheme(getTheme() === "dark" ? "light" : "dark"), []);
  return { theme, toggleTheme };
}
