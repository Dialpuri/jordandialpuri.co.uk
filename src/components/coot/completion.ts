// A browser copy of Coot's python/coot_commands/selection_completion.py, so
// Tab in the demo terminal offers what Coot would.

import { loaded } from "../../data/coot/terminal";

const aminoAcids = [
  "alanines",
  "arginines",
  "asparagines",
  "aspartates",
  "cysteines",
  "glutamines",
  "glutamates",
  "glycines",
  "histidines",
  "isoleucines",
  "leucines",
  "lysines",
  "methionines",
  "phenylalanines",
  "prolines",
  "serines",
  "threonines",
  "tryptophans",
  "tyrosines",
  "valines",
];
const elements = [
  "carbon",
  "nitrogen",
  "oxygen",
  "sulfur",
  "phosphorus",
  "selenium",
  "zinc",
  "iron",
  "magnesium",
  "calcium",
  "sodium",
  "potassium",
  "chlorine",
  "manganese",
  "copper",
  "nickel",
  "cobalt",
  "iodine",
  "bromine",
  "fluorine",
  "cadmium",
  "mercury",
];
const thingWords = [
  "everything",
  "nothing",
  "chain",
  "chains",
  "residue",
  "residues",
  "atoms",
  "model",
  "protein",
  "nucleic acid",
  "polymer",
  "ligands",
  "the ligand",
  "waters",
  "ions",
  "hydrogens",
  "hetatm",
  "main chain",
  "side chains",
  "helices",
  "strands",
  "loops",
  "N-terminus",
  "N-termini",
  "C-terminus",
  "C-termini",
  "alternate conformations",
  "this residue",
  "Ramachandran outliers",
  "rotamer outliers",
  "clashes",
  "poorly fitting residues",
  "missing atoms",
  "B-factor",
  "occupancy",
  "element",
  "not",
  "the selection",
  ...aminoAcids,
  ...elements,
];
const starters = [
  "everything",
  "chain",
  "residues",
  "atoms",
  "protein",
  "nucleic acid",
  "ligands",
  "the ligand",
  "waters",
  "ions",
  "hydrogens",
  "main chain",
  "side chains",
  "helices",
  "strands",
  "loops",
  "Ramachandran outliers",
  "rotamer outliers",
  "clashes",
  "B-factor",
  "not",
  "the selection",
];
const joiners = [
  "and",
  "or",
  "except",
  "near",
  "within",
  "containing",
  "with",
  "in",
  "of",
  "on screen",
];
const comparisons = ["above", "below", "between", "at least", "at most"];
const continuations: Record<string, string[]> = {
  side: ["chains"],
  main: ["chain"],
  nucleic: ["acid"],
  ramachandran: ["outliers"],
  rotamer: ["outliers"],
  alternate: ["conformations"],
  poorly: ["fitting residues"],
  this: ["residue"],
  missing: ["atoms"],
  on: ["screen"],
  at: ["least", "most"],
  current: ["selection"],
};
const leadsToThingWords = new Set([
  "and",
  "or",
  "not",
  "except",
  "without",
  "excluding",
  "near",
  "to",
  "containing",
  "contain",
  "contains",
  "with",
  "in",
  "of",
  "from",
  "plus",
  "around",
  "(",
  ",",
  "but",
  "byres",
  "bychain",
]);
const comparedWords = new Set([
  "b-factor",
  "b-factors",
  "bfactor",
  "factor",
  "occupancy",
  "occupancies",
]);
const numberNext = new Set([
  "within",
  "above",
  "over",
  "below",
  "under",
  "between",
  "least",
  "most",
  "than",
  "expand",
]);
const angstroms = new Set(["å", "a", "angstrom", "angstroms"]);
const stops = new Set(["as", "by", "into"]);
const fillers = new Set(["the", "an", "that", "which", "is", "are"]);
const numberPattern = /^-?\d+(\.\d+)?(å|a)?$/i;
const residuePattern = /^([a-z0-9]\/)?[a-z]?-?\d+[a-z]?$/i;

const colours = [
  "black",
  "blue",
  "cyan",
  "green",
  "grey",
  "magenta",
  "orange",
  "pink",
  "purple",
  "red",
  "salmon",
  "white",
  "yellow",
];
const styles = ["sticks", "ball-and-stick", "ribbon", "surface"];

/** Selection names made in this visit, so Tab offers them as Coot would. */
export const names: string[] = [];

const meaningful = (words: string[]) =>
  words.map((word) => word.toLowerCase()).filter((word) => !fillers.has(word));

function leadsToThing(words: string[]) {
  const kept = meaningful(words);
  if (!kept.length) return true;
  const prev = kept[kept.length - 1];
  if (prev === "to") {
    const before = kept.length > 1 ? kept[kept.length - 2] : "";
    return (
      before === "close" || before === "next" || residuePattern.test(before)
    );
  }
  return leadsToThingWords.has(prev);
}

function afterAThing(words: string[]) {
  const kept = meaningful(words);
  if (!kept.length) return false;
  const prev = kept[kept.length - 1];
  const prev2 = kept.length > 1 ? kept[kept.length - 2] : "";
  if (
    leadsToThing(words) ||
    stops.has(prev) ||
    prev in continuations ||
    numberNext.has(prev) ||
    comparedWords.has(prev)
  )
    return false;
  if (
    [
      "chain",
      "model",
      "models",
      "named",
      "called",
      "element",
      "elements",
    ].includes(prev)
  )
    return false;
  if (numberPattern.test(prev) && prev2 === "within") return false;
  if (angstroms.has(prev) && prev2 && numberPattern.test(prev2)) return false;
  return true;
}

function things(partial: string) {
  return (partial ? thingWords : starters).concat(loaded.ligandNames, names);
}

function selectionCandidates(words: string[], partial: string) {
  const lowered = words.map((word) => word.toLowerCase());
  const kept = meaningful(words);
  const prev = kept.length ? kept[kept.length - 1] : "";
  const prev2 = kept.length > 1 ? kept[kept.length - 2] : "";
  const afterThe = lowered.length > 0 && lowered[lowered.length - 1] === "the";
  let options: string[];
  if (stops.has(prev) || (prev === "to" && !leadsToThing(words))) options = [];
  else if (leadsToThing(words)) options = things(partial);
  else if (prev in continuations) options = continuations[prev];
  else if (prev === "chain") options = loaded.chains;
  else if (prev === "chains")
    options = loaded.chains.concat([
      "containing",
      "near",
      "with",
      "within",
      "in",
    ]);
  else if (prev === "residue" || prev === "residues")
    options = [
      "named",
      "near",
      "within",
      "containing",
      "with",
      "in",
      "of",
      "on screen",
    ];
  else if ((prev === "atom" || prev === "atoms") && prev2 !== "missing")
    options = ["named", "near", "within", "in", "of"];
  else if (prev === "named" || prev === "called")
    options =
      prev2 === "atom" || prev2 === "atoms"
        ? loaded.atomNames
        : loaded.residueNames;
  else if (prev === "model" || prev === "models") options = loaded.models;
  else if (prev === "element" || prev === "elements") options = elements;
  else if (comparedWords.has(prev)) options = comparisons;
  else if (numberNext.has(prev)) options = [];
  else if (numberPattern.test(prev) && prev2 === "within")
    options = /(å|a)$/i.test(prev) ? ["of"] : ["Å", "of"];
  else if (angstroms.has(prev) && prev2 && numberPattern.test(prev2))
    options = ["of"];
  else if (numberPattern.test(prev) && prev2 === "between") options = ["and"];
  else if (residuePattern.test(prev)) options = ["to", ...joiners];
  else options = partial ? joiners.concat(things(partial)) : joiners;
  if (afterThe)
    options = options.map((option) =>
      option.startsWith("the ") ? option.slice(4) : option,
    );
  const low = partial.toLowerCase();
  return [
    ...new Set(
      options.filter((option) => option.toLowerCase().startsWith(low)),
    ),
  ];
}

const nameSlot = Symbol("name");
type Slot = string | typeof nameSlot | (() => string[]);
interface CommandShape {
  lead: Slot[];
  selection?: boolean;
  tail?: Slot[];
}

const commandShapes: CommandShape[] = [
  { lead: ["select"], selection: true },
  {
    lead: ["create", "selection", "called", nameSlot, "with"],
    selection: true,
  },
  {
    lead: ["add"],
    selection: true,
    tail: ["to", () => names.concat(["the selection"])],
  },
  {
    lead: ["remove"],
    selection: true,
    tail: ["from", () => names.concat(["the selection"])],
  },
  { lead: ["show"], selection: true, tail: ["as", () => styles] },
  { lead: ["colour"], selection: true, tail: [() => colours] },
  { lead: ["go", "to"], selection: true },
  { lead: ["refine", "sphere", "around"], selection: true },
  { lead: ["refine"], selection: true },
  { lead: ["regularise"], selection: true },
  { lead: ["fix", "rotamers", "of"], selection: true },
  { lead: ["autofit"], selection: true },
  { lead: ["backrub"], selection: true },
  { lead: ["pepflip"], selection: true },
  { lead: ["score"], selection: true },
  { lead: ["delete"], selection: true },
  { lead: ["hide"], selection: true },
  { lead: ["describe"], selection: true },
  { lead: ["grow", () => names, "by"] },
  { lead: ["deselect", () => names] },
  { lead: ["list", "selections"] },
  { lead: ["clear", "selections"] },
  { lead: ["help", "selections"] },
];

const valuesOf = (slot: Slot): string[] =>
  typeof slot === "function" ? slot() : slot === nameSlot ? [] : [slot];
const slotMatches = (slot: Slot, word: string) =>
  slot === nameSlot ||
  valuesOf(slot).some((value) => value.toLowerCase() === word.toLowerCase());
const startsWith = (partial: string) => (value: string) =>
  value.toLowerCase().startsWith(partial.toLowerCase());

function candidates(fixed: string[], partial: string) {
  const found: string[] = [];
  for (const cmd of commandShapes) {
    const n = Math.min(fixed.length, cmd.lead.length);
    if (!cmd.lead.slice(0, n).every((slot, i) => slotMatches(slot, fixed[i])))
      continue;
    if (fixed.length < cmd.lead.length) {
      found.push(
        ...valuesOf(cmd.lead[fixed.length]).filter(startsWith(partial)),
      );
      continue;
    }
    if (!cmd.selection) continue;
    const words = fixed.slice(cmd.lead.length);
    const tail = cmd.tail ?? [];
    const lead = cmd.lead[0] as string;
    if (
      !words.length &&
      partial.length < 2 &&
      ["show", "delete", "hide", "refine", "colour", "fix"].includes(lead)
    )
      continue;
    let inTail = false;
    if (typeof tail[0] === "string") {
      const k = words.map((word) => word.toLowerCase()).lastIndexOf(tail[0]);
      if (k > 0 && afterAThing(words.slice(0, k))) {
        inTail = true;
        if (words.length - k < tail.length)
          found.push(
            ...valuesOf(tail[words.length - k]).filter(startsWith(partial)),
          );
        if (!leadsToThing(words.slice(0, k + 1))) continue;
      }
    }
    found.push(...selectionCandidates(words, partial));
    if (tail.length && !inTail && words.length && afterAThing(words))
      found.push(...valuesOf(tail[0]).filter(startsWith(partial)));
  }
  return [...new Set(found)].sort((a, b) => a.localeCompare(b));
}

function commonPrefix(strings: string[]) {
  let prefix = strings[0] ?? "";
  for (const string of strings)
    while (!string.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return prefix;
}

/** What Tab does to `text`: the new text, and the options to list if there is more than one. */
export function complete(text: string): { text: string; options: string[] } {
  const trailing = /\s$/.test(text);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const fixed = trailing || !words.length ? words : words.slice(0, -1);
  const partial = trailing || !words.length ? "" : words[words.length - 1];
  const options = candidates(fixed, partial);
  if (!options.length) return { text, options: [] };
  if (options.length === 1)
    return { text: fixed.concat(options[0]).join(" ") + " ", options: [] };
  const prefix = commonPrefix(options);
  const word = prefix.length >= partial.length ? prefix : partial;
  return {
    text: fixed.concat(word ? [word] : []).join(" ") + (word ? "" : " "),
    options,
  };
}
