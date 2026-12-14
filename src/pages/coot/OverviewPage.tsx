import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CootTabs from "../../components/coot/CootTabs";
// import Rich from "../../components/coot/Rich";
import { ArrowUpRightIcon } from "../../components/icons";
import {
  commandCategories,
  commandCount,
  commandsByName,
} from "../../data/coot/commands";
import {
  categoryNotes,
  // principles,
  selectionExamples,
  session,
} from "../../data/coot/overview";

function highlights(categoryId: string) {
  return (categoryNotes[categoryId]?.highlights ?? []).flatMap((name) => {
    const command = commandsByName.get(name);
    if (!command) console.warn(`overview.ts: no Coot command called ${name}`);
    return command ? [command] : [];
  });
}

function Session() {
  return (
    <div className="overflow-hidden rounded-xl bg-term font-mono text-[13px] leading-relaxed text-term-ink shadow-[0_24px_48px_-28px_rgba(23,34,46,0.55)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-term-dim">
        <b className="font-medium text-term-ink">Command</b>
        <span>A short session</span>
      </div>
      <ol className="space-y-1.5 px-4 py-4">
        {session.map(([command, note]) => (
          <li key={command} className="flex flex-wrap gap-x-3">
            <span className="text-white">
              <span className="text-halo">&gt; </span>
              {command}
            </span>
            {note ? <span className="text-term-dim"># {note}</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="coot-heading"
          className="border-b border-line pb-16 pt-8 sm:pb-20 sm:pt-10"
        >
          <div className="shell grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-14">
            <div>
              <CootTabs />
              <h1
                id="coot-heading"
                className="mt-6 max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                Model building in Coot, without touching your mouse.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                As part of my work on Coot, I have been developing a command
                terminal for common model building tools. Rather than hunting
                through the menus or remembering an API call, you can type what
                you mean: <code className="code-inline">refine chain A</code>,{" "}
                <code className="code-inline">fetch 4hhb</code> or{" "}
                <code className="code-inline">colour map 1 blue</code>.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                The terminal currently understands {commandCount} commands, and
                every command that acts on atoms accepts selections.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/coot/commands/"
                  data-umami-event="coot-link"
                  data-umami-event-target="commands"
                  data-umami-event-location="hero"
                  className="btn-primary"
                >
                  All {commandCount} commands
                </a>
                <a
                  href="/coot/selections/"
                  data-umami-event="coot-link"
                  data-umami-event-target="selections"
                  data-umami-event-location="hero"
                  className="btn-secondary"
                >
                  Selections guide
                </a>
              </div>
            </div>
            <Session />
          </div>
        </section>

        {/*<section*/}
        {/*  aria-labelledby="principles-heading"*/}
        {/*  className="border-b border-line py-16 sm:py-20"*/}
        {/*>*/}
        {/*  <div className="shell">*/}
        {/*    <h2 id="principles-heading" className="section-title">*/}
        {/*      How the terminal is designed*/}
        {/*    </h2>*/}
        {/*    <p className="section-lede max-w-[68ch]">*/}
        {/*      The guiding idea is that you should be able to type roughly what*/}
        {/*      you mean, and that Coot should fill in the rest.*/}
        {/*    </p>*/}
        {/*    <div className="mt-10 grid gap-6 sm:grid-cols-2">*/}
        {/*      {principles.map((principle) => (*/}
        {/*        <div*/}
        {/*          key={principle.title}*/}
        {/*          className="rounded-xl border border-line bg-surface p-6"*/}
        {/*        >*/}
        {/*          <h3 className="font-display text-lg font-extrabold tracking-tight text-ink">*/}
        {/*            {principle.title}*/}
        {/*          </h3>*/}
        {/*          <p className="mt-2 leading-relaxed text-muted">*/}
        {/*            <Rich text={principle.text} />*/}
        {/*          </p>*/}
        {/*        </div>*/}
        {/*      ))}*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</section>*/}

        <section
          aria-labelledby="categories-heading"
          className="border-b border-line py-16 sm:py-20"
        >
          <div className="shell">
            <h2 id="categories-heading" className="section-title">
              What you can do with Coot commands
            </h2>
            <p className="section-lede max-w-[68ch]">
              A few from each group are shown below, see the{" "}
              <a
                href="/coot/commands/"
                data-umami-event="coot-link"
                data-umami-event-target="commands"
                data-umami-event-location="categories-lede"
                className="font-semibold text-accent hover:underline"
              >
                command reference
              </a>{" "}
              for the full list.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {commandCategories.map((category) => (
                <a
                  key={category.id}
                  href={`/coot/commands/#${category.id}`}
                  data-umami-event="coot-category"
                  data-umami-event-category={category.name}
                  className="group flex flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-ink">
                      {category.name}
                    </h3>
                    <span className="font-mono text-xs text-faint">
                      {category.commands.length} commands
                    </span>
                  </div>
                  <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
                    {categoryNotes[category.id]?.blurb}
                  </p>
                  <ul className="mt-auto space-y-1 overflow-x-auto rounded-lg bg-term px-3.5 py-3 font-mono text-[13px] leading-relaxed text-white">
                    {highlights(category.id).map((command) => (
                      <li key={command.name} className="whitespace-nowrap">
                        <span aria-hidden="true" className="text-halo">
                          &gt;{" "}
                        </span>
                        <code>{command.examples[0]}</code>
                      </li>
                    ))}
                  </ul>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="selections-teaser-heading"
          className="py-16 sm:py-20"
        >
          <div className="shell grid items-start gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
            <div>
              <h2 id="selections-teaser-heading" className="section-title">
                Selections in plain English
              </h2>
              <p className="section-lede">
                Any command that acts on atoms can be given a description rather
                than a list of residue numbers. Selections combine in the way a
                sentence would, can be kept under a name, and are completed with{" "}
                <kbd className="key">Tab</kbd> from what is loaded. The same
                language is used by the Assistant and by selections made with
                the mouse.
              </p>
              <div className="mt-8">
                <a
                  href="/coot/selections/"
                  data-umami-event="coot-link"
                  data-umami-event-target="selections"
                  data-umami-event-location="selections-teaser"
                  className="btn-primary"
                >
                  Read the selections guide
                </a>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {selectionExamples.map((example) => (
                <li
                  key={example}
                  className="rounded-md bg-halo-soft px-3 py-2 font-mono text-sm text-ink ring-1 ring-halo/45"
                >
                  {example}
                </li>
              ))}
              <li className="w-full pt-3 text-sm text-faint">
                Each of these can be used with{" "}
                <code className="code-inline">select</code>,{" "}
                <code className="code-inline">refine</code>,{" "}
                <code className="code-inline">colour</code>,{" "}
                <code className="code-inline">delete</code>,{" "}
                <code className="code-inline">save</code> and every other
                command that acts on atoms.
              </li>
            </ul>
          </div>
          <div className="shell mt-14">
            <a
              href="https://github.com/pemsley/coot"
              data-umami-event="coot-github"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
            >
              Coot on GitHub
              <ArrowUpRightIcon />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
