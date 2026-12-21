import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Contents from "../../components/coot/Contents";
import Guide from "../../components/coot/Guide";
import PageHeader from "../../components/coot/PageHeader";
import UnreleasedVersion from "../../components/coot/UnreleasedVersion";
import { tutorial } from "../../data/coot/tutorial";

const originalUrl =
  "https://www2.mrc-lmb.cam.ac.uk/personal/pemsley/coot/web/tutorial/coot1-tutorial1.html";

export default function TutorialPage() {
  return (
    <>
      <Navbar />
      <main className="shell pb-16 pt-8 sm:pb-20 sm:pt-10">
        <PageHeader
          title="The Coot tutorial, in commands"
          aside={<UnreleasedVersion />}
        >
          <p className="section-lede">
            This is{" "}
            <a
              href={originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="coot-link"
              data-umami-event-target="original-tutorial"
              data-umami-event-location="tutorial-lede"
              className="font-semibold text-accent hover:underline"
            >
              Coot 1 Tutorial 1
            </a>, using the Coot command line interface.
          </p>
          <p className="section-lede">
            Commands that act on atoms take a
            selection, you can find more information on the {" "}
            <a
              href="/coot/selections/"
              data-umami-event="coot-link"
              data-umami-event-target="selections"
              data-umami-event-location="tutorial-lede"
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
                title: "Tutorial",
                links: tutorial.map((section) => ({
                  id: section.id,
                  label: section.title,
                })),
              },
            ]}
          />
          <div className="min-w-0">
            <Guide sections={tutorial} fullWidth />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
