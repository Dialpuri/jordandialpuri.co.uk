"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Contents from "../../components/coot/Contents";
import PageHeader from "../../components/coot/PageHeader";
import CommandReference from "../../components/coot/CommandReference";
import VersionSelect from "../../components/coot/VersionSelect";
import { track } from "../../analytics";
import {
  commandCategories,
  commandCount,
  type CommandCategory,
} from "../../data/coot/commands";
import {
  development,
  findRelease,
  formatVersionDate,
  isAlpha,
  loadVersion,
  releaseUrl,
} from "../../data/coot/versions";

function showInUrl(id: string) {
  const url = new URL(window.location.href);
  if (id === development) url.searchParams.delete("version");
  else url.searchParams.set("version", id);
  // Category anchors differ between versions, so drop any old one.
  url.hash = "";
  window.history.replaceState(null, "", url);
}

function ReleaseNote({
  id,
  onDevelopment,
}: {
  id: string;
  onDevelopment: () => void;
}) {
  const release = findRelease(id);
  if (!release) return null;
  return (
    <p
      role="status"
      className="mt-8 rounded-xl border border-line bg-raised px-5 py-4 text-sm leading-relaxed text-muted"
    >
      This is the command list from{" "}
      {isAlpha(release.id) ? (
        <>
          <span className="chip align-middle">Alpha</span>{" "}
        </>
      ) : null}
      <a
        href={releaseUrl(release.id)}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="coot-release-link"
        data-umami-event-release={release.id}
        className="font-semibold text-accent hover:underline"
      >
        Coot {release.id}
      </a>
      , released on {formatVersionDate(release.date)}, with {release.count}{" "}
      commands. Commands added since then are in the{" "}
      <button
        type="button"
        onClick={onDevelopment}
        className="rounded-md font-semibold text-accent hover:underline"
      >
        development version
      </button>
      .
    </p>
  );
}

export default function CommandsPage() {
  // Starts on development, as the pre-rendered page does. A linked release
  // (?version=1.3.5) is read from the URL once the page is running.
  const [versionId, setVersionId] = useState(development);
  useEffect(() => {
    const requested = findRelease(
      new URLSearchParams(window.location.search).get("version"),
    );
    // The query string only exists in the browser, so this has to happen
    // after hydration rather than during the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (requested) setVersionId(requested.id);
  }, []);
  // The list on screen, kept until the chosen version has loaded.
  const [shown, setShown] = useState<{
    id: string;
    categories: CommandCategory[];
  }>({ id: development, categories: commandCategories });

  useEffect(() => {
    let cancelled = false;
    loadVersion(versionId).then((categories) => {
      if (!cancelled) setShown({ id: versionId, categories });
    });
    return () => {
      cancelled = true;
    };
  }, [versionId]);

  const choose = (id: string) => {
    setVersionId(id);
    showInUrl(id);
    track("command-version", { version: id });
  };

  return (
    <>
      <Navbar />
      <main className="shell pb-16 pt-8 sm:pb-20 sm:pt-10">
        <PageHeader
          title="Command reference"
          aside={<VersionSelect value={versionId} onChange={choose} />}
        >
          <p className="section-lede">
            Every command currently understood by the terminal, in total there
            are {commandCount} commands. Where a command takes a model, map or
            residue, leaving it out acts on the active one.
          </p>
          <p className="section-lede">
            This list is dynamically generated directly from the Coot source
            code, so it reflects what the current development version accepts.
            Commands that act on atoms take a selection, which is described on
            the{" "}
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

        {shown.id !== development ? (
          <ReleaseNote
            id={shown.id}
            onDevelopment={() => choose(development)}
          />
        ) : null}

        <div className="mt-10 grid gap-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <Contents
            groups={[
              {
                title: "Categories",
                links: shown.categories.map((category) => ({
                  id: category.id,
                  label: category.name,
                })),
              },
            ]}
          />
          <div className="min-w-0">
            <CommandReference categories={shown.categories} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
