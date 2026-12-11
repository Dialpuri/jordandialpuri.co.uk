import { useState } from "react";
import categories from "../../data/coot/commands.json";

const commandCount = categories.reduce((n, c) => n + c.commands.length, 0);

export default function CommandReference() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = categories
    .map((category) => ({
      ...category,
      commands: category.commands.filter(
        (cmd) =>
          !q ||
          [cmd.summary, cmd.notes, ...cmd.examples].join(" ").toLowerCase().includes(q),
      ),
    }))
    .filter((category) => category.commands.length);
  const matches = shown.reduce((n, c) => n + c.commands.length, 0);

  return (
    <section id="reference" aria-labelledby="reference-heading" className="pt-20">
      <div className="border-b border-line pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
          Every command
        </p>
        <h2 id="reference-heading" className="mt-3 section-title">
          Command reference
        </h2>
        <p className="section-lede max-w-[68ch]">
          Every command currently understood by the terminal, all{" "}
          {commandCount} of them. Each command is a pattern rather than a fixed
          string, so that the obvious synonyms and both spellings of{" "}
          <em>colour</em> are accepted. Where a command takes a model, map or
          residue, leaving it out acts on the active one. This list is generated
          directly from the Coot source code, so it reflects what the current
          development version accepts.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a command, like refine or contour"
            aria-label="Filter the commands"
            className="w-full max-w-sm rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-accent"
          />
          {q && (
            <output className="text-sm text-faint">
              {matches
                ? `${matches} of ${commandCount}`
                : `No command matches "${query.trim()}"`}
            </output>
          )}
        </div>
      </div>

      {shown.map((category) => (
        <div key={category.id} id={category.id} className="pt-10">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
            {category.name}
            <span className="ml-2 font-mono text-xs font-medium text-faint">
              {category.commands.length}
            </span>
          </h3>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {category.commands.map((cmd) => (
              <li
                key={cmd.name}
                className="grid gap-x-6 gap-y-2 px-5 py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
              >
                <div className="flex flex-wrap content-start gap-1.5">
                  {cmd.examples.map((example) => (
                    <code key={example} className="code-inline">
                      {example}
                    </code>
                  ))}
                </div>
                <div className="text-sm leading-relaxed">
                  <p className="text-ink">{cmd.summary}</p>
                  {cmd.notes && <p className="mt-1.5 text-muted">{cmd.notes}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
