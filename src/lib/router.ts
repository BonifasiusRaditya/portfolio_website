import { useSyncExternalStore } from "react";

/**
 * Minimal hash router (`#/experience`). Hash URLs work on any static host
 * without server rewrites. Legacy section anchors such as `#projects` from the
 * previous single-page layout are mapped to their new routes.
 */

let navigatedSinceLoad = false;

window.addEventListener("hashchange", () => {
  navigatedSinceLoad = true;
});

function normalize(hash: string): string {
  let raw = hash.replace(/^#\/?/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    // Keep the undecoded value for malformed URIs.
  }
  const path = "/" + raw.replace(/^\/+|\/+$/g, "");
  return path === "/home" ? "/" : path;
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getPath(): string {
  return normalize(window.location.hash);
}

export function usePath(): string {
  return useSyncExternalStore(subscribe, getPath, () => "/");
}

export function toHref(path: string): string {
  return `#${path}`;
}

export function isActivePath(current: string, target: string): boolean {
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

/** True once the user has navigated to another route after the initial load. */
export function hasNavigated(): boolean {
  return navigatedSinceLoad;
}
