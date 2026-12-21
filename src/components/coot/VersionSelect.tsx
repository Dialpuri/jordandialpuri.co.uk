"use client";

import {
  development,
  developmentVersion,
  isAlpha,
  releases,
} from "../../data/coot/versions";

/** Picks which Coot version of the command list is shown; sits top right of the header. */
export default function VersionSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-faint">
      Version
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-md border border-line bg-surface py-1.5 pl-2.5 pr-8 font-sans text-sm normal-case tracking-normal text-ink transition-colors hover:border-accent"
      >
        <option value={development}>
          Development · {developmentVersion.count} commands
        </option>
        {releases.map((release) => (
          <option key={release.id} value={release.id}>
            {isAlpha(release.id) ? "Alpha · " : ""}Coot {release.id} ·{" "}
            {release.count} commands
          </option>
        ))}
      </select>
    </label>
  );
}
