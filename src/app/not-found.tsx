import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Exported as dist/404.html, which GitHub Pages serves for any missing URL.
// Next adds a noindex robots tag to this page itself.
export const metadata: Metadata = {
  title: "Page not found — Jordan Dialpuri",
};

const destinations = [
  {
    href: "/#software",
    label: "Software",
    detail: "Coot, NucleoFind, Sails and Privateer",
  },
  {
    href: "/#publications",
    label: "Publications",
    detail: "Papers and the doctoral thesis",
  },
  {
    href: "/presentations/",
    label: "Presentations",
    detail: "Slides from talks and workshops",
  },
  {
    href: "/coot/",
    label: "Coot command terminal",
    detail: "Commands and selections in plain English",
  },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="not-found-heading"
          className="border-b border-line py-16 sm:py-20"
        >
          <div className="shell">
            <div className="border-b border-line pb-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
                Error 404
              </p>
              <h1
                id="not-found-heading"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl"
              >
                Page not found
              </h1>
              <p className="section-lede max-w-[68ch]">
                The page at this address does not exist or has moved. Most of
                the site can be reached from the links below.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/"
                  data-umami-event="not-found-link"
                  data-umami-event-target="Home"
                  className="btn-primary"
                >
                  Go to the home page
                </a>
              </div>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {destinations.map((destination) => (
                <li key={destination.href}>
                  <a
                    href={destination.href}
                    data-umami-event="not-found-link"
                    data-umami-event-target={destination.label}
                    className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
                  >
                    <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                      {destination.label}
                    </span>
                    <span className="mt-1 text-sm text-muted">
                      {destination.detail}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
