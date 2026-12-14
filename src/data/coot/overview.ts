/**
 * The /coot/ overview page. Text uses the same inline markup as guide.ts.
 *
 * `categories` adds a sentence and a few highlighted commands to each
 * category in commands.json. Highlights are command names (the `name`
 * field there); a name Coot no longer has is skipped, with a warning in
 * the browser console.
 */

export interface Principle {
  title: string;
  /** Uses the inline markup read by components/coot/Rich.tsx. */
  text: string;
}

export interface CategoryNote {
  blurb: string;
  /** Command names from commands.json, shown as examples on the card. */
  highlights: string[];
}

/** The commands shown in the terminal at the top of the page, with a note on each. */
export const session: [command: string, note: string][] = [
  ["fetch 1g7a and map", "coordinates and maps from the PDBe"],
  ["go to A/45", "centre on a residue"],
  ["contour map 1 to 1.5 sigma", ""],
  // ["fix rotamers of rotamer outliers in chain A", ""],
  ["refine residues near the ligand", ""],
  ["check clashes", "then go to clash 1"],
  ["set ambient occlusion on", "for figures"],
  ["save the selection as site.pdb", ""],
];

export const principles: Principle[] = [
  {
    title: "Type roughly what you mean",
    text: "Each command is a pattern rather than a fixed string, so the obvious synonyms and phrasings reach the same place: `show` and `display`, `centre on` and `go to`, and both spellings of `colour`. Dictated input is normalised first, so “model zero” spoken into the terminal works exactly like `model 0` typed.",
  },
  {
    title: "Sensible defaults",
    text: "Where a command takes a model or map number, leaving it out acts on the active molecule, which is usually the one you mean. Where it takes residues, leaving them out acts on the residue at the centre of the screen.",
  },
  {
    title: "Completion from what is loaded",
    text: "[[Tab]] fills in what it can and offers the live candidates: the models and maps actually loaded, the chains and ligands in them, the colours available and the files on disk.",
  },
  {
    title: "Documentation that cannot drift",
    text: "Every command is a small Python function that carries its own help text and examples. The in-app `help`, the reference in the Coot repository and the command pages on this site are all generated from it.",
  },
];

export const categoryNotes: Record<string, CategoryNote> = {
  look: {
    blurb: "Showing, hiding and colouring models, maps and selections.",
    highlights: ["show_representation", "colour_selection", "hide_selection"],
  },
  rendering: {
    blurb:
      "Lighting, shadows, outlines and depth of field for publication figures.",
    highlights: [
      "set_ambient_occlusion",
      "set_background",
      "set_depth_of_field",
    ],
  },
  "go-to": {
    blurb:
      "Moving around the model, including to the results of the last search.",
    highlights: ["zoom_selection", "go_to_blob", "next_residue"],
  },
  select: {
    blurb: "Describing atoms in plain English, and keeping them under a name.",
    highlights: ["select", "create_selection", "grow_selection"],
  },
  "build--edit": {
    blurb: "Mutating, fitting and adding residues, waters and ligands.",
    highlights: ["replace_residue", "fix_rotamer", "fit_ligand"],
  },
  refine: {
    blurb:
      "Real-space refinement, regularisation and B-factor refinement of any selection.",
    highlights: ["refine_selection", "refine_sphere", "refine_b_factors"],
  },
  check: {
    blurb:
      "Validation of the model, from Ramachandran outliers to unmodelled density.",
    highlights: ["check_clashes", "validate_unmodelled_blobs", "score_residue"],
  },
  maps: {
    blurb: "Contouring, colouring and smoothing maps.",
    highlights: ["contour_sigma", "colour_map", "smooth_map"],
  },
  "files--models": {
    blurb:
      "Fetching entries from the PDBe and PDB-REDO, loading, saving and superposing.",
    highlights: ["fetch_pdb_and_map", "fetch_pdb_redo", "superpose_models"],
  },
  settings: {
    blurb: "Asking for and changing Coot's settings without opening a dialog.",
    highlights: ["set_contour_level", "get_contour_level", "set_map_radius"],
  },
  help: {
    blurb: "Help on any command, written from the same source as this site.",
    highlights: ["show_help", "command_help", "selection_help"],
  },
};

export const selectionExamples = [
  "residues near the ligand",
  "Ramachandran outliers in chain B",
  "waters within 3.5 Å of A45",
  "chains containing HEM",
  "side chains of residues 40 to 50",
  "residues with B-factor above 60 except waters",
];
