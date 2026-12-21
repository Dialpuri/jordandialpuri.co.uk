"use client";

import { useState } from "react";
import { guide, type Block, type GuideSection } from "../../data/coot/guide";
import AndDemo from "./AndDemo";
import Rich from "./Rich";
import { useTrackedSearch } from "../../analytics";

const tableWrapper =
  "mt-6 overflow-x-auto rounded-xl border border-line bg-surface";
const headerCell =
  "bg-raised px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-faint";
const bodyCell = "border-t border-line px-4 py-2.5 align-top";

function Table({ block }: { block: Extract<Block, { table: unknown }> }) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const rows = trimmed
    ? block.rows.filter((row) => row.join(" ").toLowerCase().includes(trimmed))
    : block.rows;
  useTrackedSearch("selection-word-search", query, rows.length);

  return (
    <>
      {block.filter ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={block.filter}
            aria-label="Filter the word list"
            className="w-full max-w-sm rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-accent"
          />
          {trimmed ? (
            <output className="text-sm text-faint">
              {rows.length
                ? `${rows.length} of ${block.rows.length}`
                : `Nothing in the table matches "${query.trim()}"`}
            </output>
          ) : null}
        </div>
      ) : null}
      <div className={tableWrapper}>
        <table className="w-full border-collapse text-sm leading-relaxed">
          <thead>
            <tr>
              <th scope="col" className={headerCell}>
                <Rich text={block.table[0]} />
              </th>
              <th scope="col" className={headerCell}>
                <Rich text={block.table[1]} />
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b]) => (
              <tr key={a}>
                <td className={`${bodyCell} text-ink sm:w-[34%]`}>
                  <Rich text={a} />
                </td>
                <td className={`${bodyCell} text-muted`}>
                  <Rich text={b} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/**
 * A screenshot of the Coot window. With several (a before and after), one is
 * shown at a time and buttons with their labels switch between them, so the
 * pictures line up exactly.
 */
function Figure({ block }: { block: Extract<Block, { figure: unknown }> }) {
  const [shown, setShown] = useState(0);
  const [name, alt] = block.figure[shown];
  return (
    <figure className="mt-6">
      {block.figure.length > 1 ? (
        <div
          role="group"
          aria-label="Choose a picture"
          className="mb-3 inline-flex rounded-md border border-line bg-surface p-0.5 text-sm"
        >
          {block.figure.map(([key, , label], i) => (
            <button
              key={key}
              type="button"
              aria-pressed={i === shown}
              onClick={() => setShown(i)}
              data-umami-event="tutorial-figure"
              data-umami-event-picture={key}
              className="rounded px-3 py-1 text-muted transition-colors hover:text-ink aria-pressed:bg-raised aria-pressed:font-medium aria-pressed:text-ink"
            >
              {label ?? `Picture ${i + 1}`}
            </button>
          ))}
        </div>
      ) : null}
      <img
        src={`/coot/tutorial/${name}.webp`}
        alt={alt}
        width={1600}
        height={1220}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-xl border border-line"
      />
    </figure>
  );
}

function BlockView({ block, measure }: { block: Block; measure: string }) {
  if (typeof block === "string")
    return (
      <p className={`mt-4 ${measure} text-base leading-relaxed text-muted`}>
        <Rich text={block} />
      </p>
    );
  if ("note" in block)
    return (
      <p className={`mt-4 ${measure} text-sm leading-relaxed text-faint`}>
        <Rich text={block.note} />
      </p>
    );
  if ("table" in block) return <Table block={block} />;
  if ("demo" in block) return <AndDemo />;
  if ("examples" in block)
    return (
      // Drawn like the session panel on /coot/, as typed into Coot.
      <ol className="mt-6 space-y-1.5 overflow-x-auto rounded-xl bg-term px-4 py-4 font-mono text-[13px] leading-relaxed text-term-ink">
        {block.examples.map(([example, gloss], i) => (
          <li key={i} className="flex flex-wrap gap-x-3">
            <span className="text-white">
              <span aria-hidden="true" className="text-halo">
                &gt;{" "}
              </span>
              {example}
            </span>
            {gloss ? <span className="text-term-dim"># {gloss}</span> : null}
          </li>
        ))}
      </ol>
    );
  if ("figure" in block) return <Figure block={block} />;
  if ("ladder" in block)
    return (
      <ol className={`mt-6 ${measure}`}>
        {block.ladder.map(([title, detail], i) => (
          <li
            key={title}
            className="grid grid-cols-[2.2rem_1fr] gap-x-3 border-b border-line py-3"
          >
            <span className="row-span-2 pt-0.5 font-display text-2xl font-extrabold leading-none text-accent">
              {i + 1}
            </span>
            <span className="font-semibold text-ink">
              <Rich text={title} />
            </span>
            <span className="text-sm text-muted">
              <Rich text={detail} />
            </span>
          </li>
        ))}
      </ol>
    );
  return (
    <dl className={`mt-2 ${measure}`}>
      {block.watch.map(([title, detail]) => (
        <div key={title} className="mt-5">
          <dt className="font-semibold text-ink">
            <Rich text={title} />
          </dt>
          <dd className="mt-1 leading-relaxed text-muted">
            <Rich text={detail} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Renders guide sections: the selections guide unless others are given. Text
 * is kept to a readable measure unless `fullWidth`, which lines it up with the
 * example panels and figures.
 */
export default function Guide({
  sections = guide,
  fullWidth = false,
}: {
  sections?: GuideSection[];
  fullWidth?: boolean;
}) {
  const measure = fullWidth ? "" : "max-w-[68ch]";
  return (
    <>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="pt-14 first:pt-0"
        >
          <h2 id={`${section.id}-heading`} className="section-title">
            {section.title}
          </h2>
          {section.blocks.map((block, i) => (
            <BlockView key={i} block={block} measure={measure} />
          ))}
        </section>
      ))}
    </>
  );
}
