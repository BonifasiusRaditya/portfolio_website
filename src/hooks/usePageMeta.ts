import { useEffect, useRef } from "react";
import { hasNavigated } from "../lib/router";
import { profile } from "../data/profile";

const DEFAULT_TITLE = `${profile.name} — ${profile.headline}`;

/**
 * Sets the document title for a page and, after client-side navigation, moves
 * focus to the page heading so screen-reader users hear the new page.
 * Returns a ref for the page's <h1> (which should have tabIndex={-1}).
 */
export function usePageMeta<T extends HTMLElement = HTMLHeadingElement>(title?: string) {
  const headingRef = useRef<T>(null);

  useEffect(() => {
    document.title = title ? `${title} — ${profile.nickname}` : DEFAULT_TITLE;
  }, [title]);

  useEffect(() => {
    if (hasNavigated()) headingRef.current?.focus({ preventScroll: true });
  }, []);

  return headingRef;
}
