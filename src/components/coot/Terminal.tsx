"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { track } from "../../analytics";
import { loadedFile, replay } from "../../data/coot/terminal";
import {
  colourValues,
  complete,
  names,
  type CompletionOption,
  type OptionKind,
} from "./completion";

interface Line {
  kind: "cmd" | "out" | "err" | "options";
  text: string;
  options?: CompletionOption[];
}

const outputs = new Map(replay);

const kindClasses: Record<Exclude<OptionKind, "colour">, string> = {
  word: "text-term-ink",
  value: "text-term-value",
  selection: "text-term-selection",
  name: "text-term-name",
};

/** Colours a Tab option as Coot does (_coloured in coot_command_interface.py). */
function OptionLabel({ option }: { option: CompletionOption }) {
  if (option.kind !== "colour")
    return <span className={kindClasses[option.kind]}>{option.label}</span>;
  const hex = colourValues[option.label.toLowerCase()] ?? "";
  const [r, g, b] = [1, 3, 5].map(
    (start) => parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Coot leaves colours too dark or too light to read in plain text.
  const plain = !hex || luminance < 0.12 || luminance > 0.85;
  return plain ? (
    <span className="text-term-ink">{option.label}</span>
  ) : (
    <span style={{ color: hex }}>{option.label}</span>
  );
}

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    {
      kind: "out",
      text: "Coot command terminal. Type a command, or type select and press Tab to see what can follow.",
    },
  ]);
  const [value, setValue] = useState("");
  const [playing, setPlaying] = useState<string | null>(null);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  // Tab presses since the last command, reported with it.
  const completions = useRef(0);
  const typing = useRef<number | undefined>(undefined);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  useEffect(() => () => window.clearInterval(typing.current), []);

  const print = (...more: Line[]) => setLines((prev) => [...prev, ...more]);

  function run(text: string, source: "typed" | "replay") {
    const command = text.trim();
    if (!command) return;
    history.current.push(command);
    historyIndex.current = history.current.length;
    const out = outputs.get(command);
    if (out) {
      const named = /^create selection called (\S+)/.exec(command);
      if (named && !names.includes(named[1])) names.push(named[1]);
    }
    track("terminal-run", {
      command: command.slice(0, 200),
      source,
      captured: Boolean(out),
      completions: completions.current,
    });
    completions.current = 0;
    print(
      { kind: "cmd", text: command },
      out
        ? { kind: out.startsWith("Error") ? "err" : "out", text: out }
        : {
            kind: "out",
            text: "This page completes commands but does not run them. Pasting the command into Coot's Command terminal shows what it selects.",
          },
    );
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const past = history.current;
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      completions.current += 1;
      const result = complete(value);
      setValue(result.text);
      if (result.options.length)
        print({ kind: "options", text: "", options: result.options });
    } else if (event.key === "ArrowUp" && past.length) {
      event.preventDefault();
      historyIndex.current = Math.max(0, historyIndex.current - 1);
      setValue(past[historyIndex.current]);
    } else if (event.key === "ArrowDown" && past.length) {
      event.preventDefault();
      historyIndex.current = Math.min(past.length, historyIndex.current + 1);
      setValue(past[historyIndex.current] ?? "");
    }
  }

  function play(command: string) {
    window.clearInterval(typing.current);
    setPlaying(command);
    if (reduceMotion()) {
      run(command, "replay");
      return;
    }
    let i = 0;
    typing.current = window.setInterval(() => {
      setValue(command.slice(0, ++i));
      if (i >= command.length) {
        window.clearInterval(typing.current);
        window.setTimeout(() => {
          run(command, "replay");
          setValue("");
        }, 220);
      }
    }, 18);
  }

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-term font-mono text-[13px] leading-relaxed text-term-ink shadow-[0_24px_48px_-28px_rgba(23,34,46,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-term-dim">
          <b className="font-medium text-term-ink">Command</b>
          <span>{loadedFile} loaded as model 0</span>
        </div>
        <div
          ref={screen}
          role="log"
          aria-live="polite"
          className="h-64 overflow-y-auto whitespace-pre-wrap break-words px-4 pb-1 pt-3.5 sm:h-72"
        >
          {lines.map((line, i) =>
            line.kind === "options" ? (
              // Options sit three characters apart, so a gap is clearly
              // wider than the space inside "main chain" or "on screen".
              <div key={i} className="mb-2.5 flex flex-wrap gap-x-[3ch]">
                {line.options!.map((option) => (
                  <span key={option.label} className="whitespace-nowrap">
                    <OptionLabel option={option} />
                  </span>
                ))}
              </div>
            ) : line.kind === "cmd" ? (
              <div key={i} className="text-white">
                <span className="text-halo">&gt; </span>
                {line.text}
              </div>
            ) : (
              <div
                key={i}
                className={`mb-2.5 ${line.kind === "err" ? "text-term-error" : "text-term-output"}`}
              >
                {line.text}
              </div>
            ),
          )}
        </div>
        <form
          autoComplete="off"
          className="flex items-center gap-2 px-4 pb-3.5 pt-2.5 focus-within:bg-white/[0.03]"
          onSubmit={(event) => {
            event.preventDefault();
            run(value, "typed");
            setValue("");
          }}
        >
          <label htmlFor="coot-command" className="text-halo">
            &gt;
          </label>
          <input
            id="coot-command"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            placeholder="select residues near zinc"
            className="min-w-0 flex-1 bg-transparent text-white caret-halo outline-none placeholder:text-term-dim/70"
          />
        </form>
        <p className="px-4 pb-3.5 text-xs text-term-dim">
          Press{" "}
          <kbd className="rounded border border-white/20 px-1 text-term-ink">
            Tab
          </kbd>{" "}
          to complete, as in Coot. Commands from a Coot session replay their
          real output.
        </p>
      </div>

      <p className="mt-5 text-sm text-muted">
        The commands below were run in Coot on PDB entry 1g7a, an insulin
        hexamer with bound zinc ions and glycerol. Selecting one replays its
        output.
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {replay.map(([command]) => (
          <li key={command}>
            <button
              type="button"
              aria-pressed={playing === command}
              onClick={() => play(command)}
              className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-left font-mono text-xs text-accent transition-colors hover:border-accent aria-pressed:border-halo aria-pressed:bg-halo-soft aria-pressed:text-ink"
            >
              {command}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
