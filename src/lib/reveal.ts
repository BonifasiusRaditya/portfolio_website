/**
 * Shared IntersectionObserver used as a callback ref: `<div ref={reveal} className="reveal">`.
 * Adds `is-visible` once the element enters the viewport, then stops observing it.
 */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
  }
  return observer;
}

export function reveal(el: Element | null) {
  if (!el) return;
  const obs = getObserver();
  obs.observe(el);
  return () => obs.unobserve(el);
}
