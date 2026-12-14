/**
 * The /coot/ overview page.
 *
 * `categoryNotes` adds a sentence and a few highlighted commands to each
 * category in commands.json. Highlights are command names (the `name`
 * field there); a name Coot no longer has is skipped, with a warning in
 * the browser console.
 */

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

export const categoryNotes: Record<string, CategoryNote> = {
  look: {
    blurb: "Showing, hiding and colouring models, maps and selections.",
    highlights: ["colour_selection", "hide_selection", "show_ribbons"],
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
    highlights: ["check_model", "check_clashes", "find_blobs"],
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
