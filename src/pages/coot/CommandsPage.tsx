import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Contents from "../../components/coot/Contents";
import PageHeader from "../../components/coot/PageHeader";
import CommandReference from "../../components/coot/CommandReference";
import { commandCategories, commandCount } from "../../data/coot/commands";

export default function CommandsPage() {
  return (
    <>
      <Navbar />
      <main className="shell pb-16 pt-8 sm:pb-20 sm:pt-10">
        <PageHeader title="Command reference">
          <p className="section-lede">
            Every command currently understood by the terminal, all{" "}
            {commandCount} of them. Each command is a pattern rather than a
            fixed string, so that the obvious synonyms and both spellings of{" "}
            <em>colour</em> are accepted. Where a command takes a model, map or
            residue, leaving it out acts on the active one.
          </p>
          <p className="section-lede">
            This list is generated directly from the Coot source code, so it
            reflects what the current development version accepts. Commands that
            act on atoms take a selection, which is described on the{" "}
            <a
              href="/coot/selections/"
              data-umami-event="coot-link"
              data-umami-event-target="selections"
              data-umami-event-location="commands-lede"
              className="font-semibold text-accent hover:underline"
            >
              selections page
            </a>
            .
          </p>
        </PageHeader>

        <div className="mt-10 grid gap-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <Contents
            groups={[
              {
                title: "Categories",
                links: commandCategories.map((category) => ({
                  id: category.id,
                  label: category.name,
                })),
              },
            ]}
          />
          <div className="min-w-0">
            <CommandReference />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
