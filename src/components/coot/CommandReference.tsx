"use client";

import { useState } from "react";
import { type Command, type CommandCategory } from "../../data/coot/commands";
import { categoryNotes } from "../../data/coot/overview";
import { useTrackedSearch } from "../../analytics";

function matchesQuery(command: Command, query: string) {
  return [command.summary, command.notes, ...command.examples]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export default function CommandReference({
  categories,
}: {
  categories: CommandCategory[];
}) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const commandCount = categories.reduce(
    (count, category) => count + category.commands.length,
    0,
  );
  const shown = categories.map((category) => ({
    ...category,
    commands: category.commands.filter(
      (command) => !trimmed || matchesQuery(command, trimmed),
    ),
  }));
  const matches = shown.reduce(
    (count, category) => count + category.commands.length,
    0,
  );
  useTrackedSearch("command-search", query, matches);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a command, like refine or contour"
          aria-label="Filter the commands"
          className="w-full max-w-sm rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-accent"
        />
        {trimmed ? (
          <output className="text-sm text-faint">
            {matches
              ? `${matches} of ${commandCount}`
              : `No command matches "${query.trim()}"`}
          </output>
        ) : null}
      </div>

      {shown.map((category) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-heading`}
          hidden={!category.commands.length}
          className="pt-12"
        >
          <h2 id={`${category.id}-heading`} className="section-title">
            {category.name}
            <span className="ml-2 font-mono text-xs font-medium text-faint">
              {category.commands.length}
            </span>
          </h2>
          {categoryNotes[category.id] ? (
            <p className="mt-2 text-base text-muted">
              {categoryNotes[category.id].blurb}
            </p>
          ) : null}
          <ul className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {category.commands.map((command) => (
              <li
                key={command.name}
                className="grid gap-x-6 gap-y-2 px-5 py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
              >
                <div className="flex flex-wrap content-start gap-1.5">
                  {command.examples.map((example) => (
                    <code key={example} className="code-inline">
                      {example}
                    </code>
                  ))}
                </div>
                <div className="text-sm leading-relaxed">
                  <p className="text-ink">{command.summary}</p>
                  {command.notes ? (
                    <p className="mt-1.5 text-muted">{command.notes}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
