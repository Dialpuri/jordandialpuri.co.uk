import { useState } from "react";
import { demoPhrases, demoResidues } from "../../data/coot/guide";
import Rich from "./Rich";

export default function AndDemo() {
  const [index, setIndex] = useState(0);
  const { phrase, selects, reading } = demoPhrases[index];
  const count = demoResidues.filter(selects).length;

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-5">
      <div role="group" aria-label="Example phrases" className="flex flex-wrap gap-2">
        {demoPhrases.map((p, i) => (
          <button
            key={p.phrase}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="rounded-md border border-line bg-bg px-2.5 py-1.5 text-left font-mono text-[13px] leading-snug text-accent transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
          >
            {p.phrase}
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="mt-5 grid gap-2.5">
        {(["A", "B"] as const).map((chain) => (
          <div key={chain} className="grid grid-cols-[4rem_1fr] items-center gap-2">
            <span className="text-sm text-muted">Chain {chain}</span>
            <div className="grid grid-cols-6 gap-1 sm:grid-cols-12">
              {demoResidues
                .filter((r) => r.chain === chain)
                .map((r) => (
                  <div
                    key={r.resno}
                    className={`rounded-md py-1.5 text-center font-mono text-[11px] font-medium leading-tight transition-colors duration-150 ${
                      selects(r)
                        ? "bg-halo-soft text-ink shadow-[inset_0_0_0_1.5px_var(--color-halo)]"
                        : "bg-raised text-muted"
                    }`}
                  >
                    {r.chain}
                    {r.resno}
                    <small className="block text-[10px] font-normal opacity-75">
                      {r.type}
                    </small>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 min-h-[3.2em] text-[0.95rem] leading-relaxed text-muted">
        <code className="code-inline">{phrase}</code> selects {count} of{" "}
        {demoResidues.length} residues. <Rich text={reading} />
      </p>
    </div>
  );
}
