/**
 * Umami event tracking. The tracker script is loaded from each page's HTML
 * and only reports on jordandialpuri.co.uk, so these calls do nothing in
 * development.
 *
 * Plain link and button clicks are tracked declaratively with
 * `data-umami-event` attributes; the helpers here cover what those cannot,
 * such as search boxes, the demo terminal and sections scrolled into view.
 */

import { useEffect } from "react";

type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void };
  }
}

export function track(event: string, data?: EventData) {
  try {
    window.umami?.track(event, data);
  } catch {
    // Analytics must never break the page, e.g. when blocked by an extension.
  }
}

/** Reports a search once the visitor pauses typing, rather than per keystroke. */
export function useTrackedSearch(
  event: string,
  query: string,
  results: number,
) {
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    const timer = window.setTimeout(
      () => track(event, { query: trimmed.slice(0, 200), results }),
      1200,
    );
    return () => window.clearTimeout(timer);
  }, [event, query, results]);
}

/**
 * Reports each section the first time it crosses the middle of the screen,
 * so that sections taller than the screen still count.
 */
export function useSectionViews(event: string, ids: string[]) {
  useEffect(() => {
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!entry.isIntersecting || seen.has(id)) continue;
          seen.add(id);
          track(event, { section: id });
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [event, ids]);
}
