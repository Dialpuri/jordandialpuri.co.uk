import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CootTabs from "../../components/coot/CootTabs";
import Contents from "../../components/coot/Contents";
import Guide from "../../components/coot/Guide";
import Terminal from "../../components/coot/Terminal";
import UnreleasedVersion from "../../components/coot/UnreleasedVersion";
import { guide } from "../../data/coot/guide";

const halo = "rounded-md bg-halo-soft px-1 text-ink ring-1 ring-halo/45";

export default function SelectionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="selections-heading"
          className="border-b border-line pb-16 pt-8 sm:pb-20 sm:pt-10"
        >
          <div className="shell">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <CootTabs />
              <UnreleasedVersion />
            </div>
            <div className="mt-6 grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-14">
              <div>
                <h1
                  id="selections-heading"
                  className="max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
                >
                  Define custom selections in Coot and action them.
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-muted">
                  Coot's command terminal understands selections written in a
                  natural language syntax.
                </p>
                <p className="mt-6 text-lg leading-relaxed text-muted">
                  Typing{" "}
                  <span className={halo}>residues near the ligand</span> {" "}
                  highlights those atoms, which are then ready to be refined,
                  saved or deleted.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  The same language works in every command that acts on atoms,
                  creating a very powerful interface to Coot's numerous tools.
                </p>
                <p className="mt-6 text-sm leading-relaxed text-faint">
                  The Command terminal is in Coot's bottom panel, and{" "}
                  <code className="code-inline">help selections</code> gives a
                  short summary of this page.
                </p>
              </div>
              <Terminal />
            </div>
          </div>
        </section>

        <div className="shell grid gap-14 py-16 sm:py-20 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <Contents
            groups={[
              {
                title: "Selections",
                links: guide.map((section) => ({
                  id: section.id,
                  label: section.title,
                })),
              },
            ]}
          />
          <div className="min-w-0">
            <Guide />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
