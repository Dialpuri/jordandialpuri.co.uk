"use client";

import { useEffect, useMemo, useState } from "react";
import { useSectionViews } from "../../analytics";

export interface ContentsGroup {
  title: string;
  links: { id: string; label: string }[];
}

function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState(ids[0]);
  useEffect(() => {
    const mark = () => {
      let found = ids[0];
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) found = id;
      }
      setCurrent(found);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, [ids]);
  return current;
}

/** The sticky "on this page" sidebar, shown on wide screens. */
export default function Contents({ groups }: { groups: ContentsGroup[] }) {
  // Keyed on the ids themselves, so a new list (another Coot version) is
  // picked up but an equal one does not restart the scroll tracking.
  const key = groups
    .flatMap((group) => group.links.map((link) => link.id))
    .join(" ");
  const ids = useMemo(() => key.split(" "), [key]);
  const current = useCurrentSection(ids);
  useSectionViews("section-view", ids);
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <nav
      aria-label="On this page"
      className="sticky top-28 hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto pb-8 text-sm lg:block"
    >
      {groups.map((group) => (
        <div key={group.title} className="mb-6">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-faint">
            {group.title}
          </p>
          <ol className="border-l border-line">
            {group.links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={current === link.id ? "location" : undefined}
                  data-umami-event="contents-click"
                  data-umami-event-section={link.id}
                  className="-ml-px block border-l-2 border-transparent py-1 pl-3.5 text-muted transition-colors hover:text-ink aria-[current=location]:border-halo aria-[current=location]:font-medium aria-[current=location]:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}
