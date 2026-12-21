"use client";

import { usePathname } from "next/navigation";

const tabs = [
  { href: "/coot/", label: "Overview" },
  { href: "/coot/selections/", label: "Selections" },
  { href: "/coot/tutorial/", label: "Tutorial" },
  { href: "/coot/commands/", label: "Commands" },
];

/** Switches between the Coot pages, in place of the eyebrow above each title. */
export default function CootTabs() {
  const path = usePathname();
  return (
    <nav
      aria-label="Coot pages"
      className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em]"
    >
      <span className="flex items-center gap-2 text-faint">
        <img src="/coot-logo.png" alt="" className="h-5 w-5" />
        Coot
      </span>
      <span aria-hidden="true" className="text-line">
        /
      </span>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {tabs.map((tab) => (
          <li key={tab.href}>
            <a
              href={tab.href}
              aria-current={path === tab.href ? "page" : undefined}
              data-umami-event="coot-tab"
              data-umami-event-page={tab.label}
              className="rounded-sm text-muted decoration-halo decoration-2 underline-offset-[6px] transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
