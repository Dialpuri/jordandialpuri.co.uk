import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CootTabs from "../../components/coot/CootTabs";
import Contents from "../../components/coot/Contents";
import Guide from "../../components/coot/Guide";
import Terminal from "../../components/coot/Terminal";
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
          <div className="shell grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-14">
            <div>
              <CootTabs />
              <h1
                id="selections-heading"
                className="mt-6 max-w-[16ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                Selecting atoms in Coot with plain English.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                As part of my work on Coot, I have been developing a command
                terminal that understands selections written as you would
                describe them to a colleague. Typing{" "}
                <span className={halo}>residues near the ligand</span> or{" "}
                <span className={halo}>Ramachandran outliers in chain B</span>{" "}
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
            </div>
            <Terminal />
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
