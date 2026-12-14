import { releases } from "../../data/coot/versions";

/**
 * Stands in for the version selector on pages about features that are not
 * yet in any Coot release. Replace it with VersionSelect once one ships.
 */
export default function UnreleasedVersion() {
  const newest = releases[0]?.id;
  return (
    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-faint">
      Version
      <span
        title={
          newest ? `Not in Coot ${newest} or any earlier release` : undefined
        }
        className="rounded-md border border-line bg-surface px-2.5 py-1.5 font-sans text-sm normal-case tracking-normal text-ink"
      >
        Development · not yet in a release
      </span>
    </p>
  );
}
