import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Terminal from "./components/coot/Terminal";
import Guide from "./components/coot/Guide";
import CommandReference from "./components/coot/CommandReference";
import categories from "./data/coot/commands.json";
import { guide } from "./data/coot/guide";
import { ArrowUpRightIcon } from "./components/icons";

const toc = [
  { title: "Selections", links: guide.map((s) => ({ id: s.id, label: s.title })) },
  {
    title: "Command reference",
    links: categories.map((c) => ({ id: c.id, label: c.name })),
  },
];
const ids = toc.flatMap((group) => group.links.map((l) => l.id));

function useCurrentSection() {
  const [current, setCurrent] = useState(ids[0]);
  useEffect(() => {
    const mark = () => {
      let found = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) found = id;
      }
      setCurrent(found);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);
  return current;
}

function Contents() {
  const current = useCurrentSection();
  return (
    <nav
      aria-label="On this page"
      className="sticky top-28 hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto pb-8 text-sm lg:block"
    >
      {toc.map((group) => (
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

export default function CootPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="coot-heading"
          className="border-b border-line py-16 sm:py-20"
        >
          <div className="shell grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
                Coot command terminal
              </p>
              <h1
                id="coot-heading"
                className="mt-4 max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                Selecting atoms in Coot with plain English.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                As part of my work on Coot, I have been developing a command
                terminal that understands selections written as you would
                describe them to a colleague. Typing{" "}
                <span className="rounded-md bg-halo-soft px-1 text-ink ring-1 ring-halo/45">
                  residues near the ligand
                </span>{" "}
                or{" "}
                <span className="rounded-md bg-halo-soft px-1 text-ink ring-1 ring-halo/45">
                  Ramachandran outliers in chain B
                </span>{" "}
                highlights those atoms, which can then be refined, coloured,
                saved or deleted.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                The same language is used by every command that acts on atoms,
                by the Assistant, and by selections made with the mouse. This
                page describes how it works.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-faint">
                The Command terminal is opened from Coot's bottom panel, where{" "}
                <code className="code-inline">help selections</code> gives a
                short summary of this page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#reference" className="btn-primary">
                  All commands
                </a>
                <a
                  href="https://github.com/pemsley/coot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Coot on GitHub
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
            <Terminal />
          </div>
        </section>

        <div className="shell grid gap-14 py-16 sm:py-20 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <Contents />
          <div className="min-w-0">
            <Guide />
            <CommandReference />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
