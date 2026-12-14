/**
 * The selections guide on /coot/, one entry per section.
 *
 * Text uses a small inline markup, read by components/coot/Rich.tsx:
 *   `code`      a word or phrase typed into Coot
 *   **bold**    emphasis
 *   [[Tab]]     a key
 *
 * A section is a list of blocks rendered in order. A plain string is a
 * paragraph; the other kinds are tables, example listings and the like.
 * The full command reference comes from commands.json instead (see
 * scripts/sync-coot-commands.py).
 */

export type Block =
  | string
  | { note: string }
  | { table: [string, string]; rows: [string, string][]; filter?: string }
  | { examples: [string, string?][] }
  | { ladder: [string, string][] }
  | { watch: [string, string][] }
  | { demo: "and" };

export interface GuideSection {
  id: string;
  title: string;
  blocks: Block[];
}

export const guide: GuideSection[] = [
  {
    id: "naming",
    title: "Naming atoms",
    blocks: [
      "A selection is built from the words below. They are case-insensitive, and the words in each row are interchangeable, so that you can write whichever reads most naturally.",
      {
        table: ["To select", "Write"],
        filter: "Find a word, like zinc or termini",
        rows: [
          ["Everything or nothing", "`everything`; `nothing`"],
          ["A chain", "`chain A`, `chains A and B`, `chain A, B`"],
          [
            "Residue numbers",
            "`residue 45`, `residues 40 to 50`, `residues 40-50`, `residues 40, 42 and 45`",
          ],
          [
            "Residue types",
            "`histidines`, `glycine`, `HIS residues`, `residues named HIS and TYR`, or a residue name on its own: `HEM`, `HOH`",
          ],
          ["Atom names", "`CA atoms`, `atoms named CA and CB`"],
          ["Elements", "`sulfur atoms`, `zinc`, `oxygen`, `element S`"],
          ["Protein", "`protein`"],
          ["Nucleic acid", "`nucleic acid`"],
          ["Protein or nucleic acid", "`polymer`"],
          ["Ligands", "`ligands`, `the ligand`"],
          ["Waters", "`waters`"],
          ["Ions (single-atom residues that are not water)", "`ions`"],
          ["HETATM records", "`hetatm`"],
          ["Hydrogens", "`hydrogens`"],
          [
            "Main chain (N, CA, C, O, OXT, HA, and the nucleic acid sugar-phosphate)",
            "`main chain`",
          ],
          [
            "Side chains (polymer atoms that are not main chain)",
            "`side chains`",
          ],
          [
            "Secondary structure (calculated if the model does not have any)",
            "`helices`, `strands`, `loops`",
          ],
          [
            "Chain ends (first or last polymer residue of each chain)",
            "`N-terminus`, `N-termini`, `C-terminus`, `C-termini`",
          ],
          [
            "Alternate conformations (whole residues with any alt conf atom)",
            "`alternate conformations`",
          ],
          ["The residue at the centre of the screen", "`this residue`"],
          ["What is on screen", "`residues on screen`"],
          ["A model, by Coot molecule number", "`model 1`, `models 0 and 1`"],
          ["The current selection", "`the selection`, `the current selection`"],
          ["A named selection", "its name, for example `pocket`"],
        ],
      },
      {
        note: "Elements can be written by name: carbon, nitrogen, oxygen, sulfur (sulphur), phosphorus, selenium, zinc, iron, magnesium, calcium, sodium, potassium, chlorine (chloride), manganese, copper, nickel, cobalt, iodine, bromine, fluorine, cadmium and mercury. Amino acids can be singular or plural: `serine`, `serines`.",
      },
    ],
  },
  {
    id: "residues",
    title: "Residues and CIDs",
    blocks: [
      "A residue can be written as it would be in a paper. When more precision is needed, any mmdb CID is also accepted.",
      {
        table: ["Written", "Means"],
        rows: [
          ["`A45`, `A/45`", "Residue 45 of chain A"],
          [
            "`A 45`, `A 45 to 50`",
            "The same, but only when it is the whole selection and the chain is a letter",
          ],
          ["`A/45/CB`", "Atom CB of A45"],
          ["`A40 to A50`, `A40 to 50`, `A/40-50`", "A range in one chain"],
          [
            "`//A/40-50/CA`",
            "Any mmdb CID, including atom lists (`//A/45/CA,CB`) and insertion codes (`//A/45.B`)",
          ],
          [
            "`/1/A/45`",
            "A CID whose model field is the Coot molecule number, here molecule 1",
          ],
        ],
      },
      "Without a model number, a selection applies to every loaded model.",
    ],
  },
  {
    id: "combining",
    title: "Combining",
    blocks: [
      "I wanted `and` to mean what it does in an ordinary sentence. Between two things of the same kind, such as two chains or two residues, it lists them, so both are selected. Between things of different kinds it narrows the selection, so `chain A and side chains` is the side chains of chain A. Leaving the word out entirely has the same effect as `and`.",
      "Selecting a phrase below shows which residues of this small two-chain model it would select.",
      { demo: "and" },
      {
        table: ["Word", "Effect"],
        rows: [
          [
            "`and` between things of the same kind",
            "Lists them: `A45 and A50`, `chain A and chain B`, `HIS and TYR residues`",
          ],
          [
            "`and` between different kinds",
            "Narrows: `chain A and side chains`",
          ],
          [
            "no word at all",
            "The same as `and`: `chain A side chains`, `histidines in chain B`",
          ],
          ["`or`, a comma", "Adds: `ligands or ions`, `A45, A50`"],
          [
            "`except`",
            "Removes everything after it: `everything except waters and ions`",
          ],
          ["`not`", "Inverts the next thing: `not protein`"],
          ["brackets", "Group: `chain A and (helices or ligands)`"],
        ],
      },
      'Two things are of the "same kind" if they are both chains, residue references, residue types, elements, atom names or models. The words `the`, `an`, `that`, `which`, `is` and `are` are ignored, so `residues that are near the ligand` is also understood.',
    ],
  },
  {
    id: "order",
    title: "What binds first",
    blocks: [
      "When a phrase contains several of these words, Coot reads them in the following order, strongest first:",
      {
        ladder: [
          [
            "Nearby and containing words",
            "`near`, `within … of`, `containing`, `of`, `in`",
          ],
          ["`not`", "applies to the single thing after it"],
          ["`and`, or no word", "lists or narrows, as above"],
          ["`except`", "removes everything after it"],
          ["`or`, commas", "add whole phrases together"],
        ],
      },
      "For example, `not protein near the ligand` is everything except the protein near the ligand. Brackets can be used to override this order.",
    ],
  },
  {
    id: "nearby",
    title: "Nearby and containing",
    blocks: [
      {
        table: ["Phrase", "Selects"],
        rows: [
          [
            "`X near Y`",
            "Atoms of X within 5 Å of Y, **not counting Y itself**",
          ],
          [
            "`X within 4 Å of Y`",
            "Atoms of X within 4 Å of Y, **including Y**. Write `4 Å`, `4A`, `4 angstroms` or just `4`",
          ],
          ["`X containing Y`, `X with Y`", "X wherever it overlaps Y"],
          ["`X in Y`, `X of Y`, `X from Y`", "X narrowed to Y"],
        ],
      },
      "Starting a phrase with `residues` or `chains` selects whole residues or whole chains, rather than individual atoms:",
      {
        examples: [
          [
            "residues near the ligand",
            "whole residues with an atom within 5 Å of the ligand",
          ],
          ["atoms within 3 Å of A45/OG", "just the atoms"],
          ["waters within 3.5 Å of the ligands"],
          ["chains containing HEM", "every chain with a haem in it"],
          [
            "residues containing sulfur",
            "Cys and Met, and anything else with S",
          ],
          [
            "residues with B-factor above 60",
            "whole residues with at least one such atom",
          ],
          ["side chains of residues 40 to 50"],
        ],
      },
      "`in` and `from` apply to the start of the phrase, whereas `of` applies to the nearest thing. This means that `residues near A50 in model 0` is read as (residues near A50) in model 0, and `residues near the side chains of A45` as the residues near the side chains of A45. Brackets give the other reading: `residues near (A50 in model 0)`. At the end of a list, `in` applies to the whole list, so `A45 and A50 in model 1` selects both residues of model 1.",
    ],
  },
  {
    id: "comparisons",
    title: "B-factor and occupancy",
    blocks: [
      "Atoms can be selected by B-factor or occupancy by writing `B-factor` or `occupancy` followed by a comparison.",
      {
        table: ["Written", "Means"],
        rows: [
          ["`above 60`, `> 60`", "More than 60"],
          ["`below 60`, `< 60`", "Less than 60"],
          ["`at least 60`, `>= 60`; `at most 60`, `<= 60`", "Inclusive"],
          ["`between 20 and 40`", "20 to 40 inclusive"],
          ["`= 1`, `!= 1`", "Equal, not equal"],
        ],
      },
    ],
  },
  {
    id: "validation",
    title: "Validation",
    blocks: [
      "These phrases select whole residues using Coot's own validation tools, and can be combined with anything else on this page, for example `refine Ramachandran outliers near the ligand`.",
      {
        table: ["Phrase", "Selects residues"],
        rows: [
          [
            "`Ramachandran outliers`",
            "with a Ramachandran probability below 0.02",
          ],
          [
            "`rotamer outliers`",
            "below the outlier band for their type: 20% (Val, Thr, Ser, Cys, Pro), 10% (Phe, Tyr, Asp, Asn, His, Trp), 5% (Glu, Gln, Met, Ile, Leu and others), 2.5% (Lys, Arg)",
          ],
          ["`clashes`", "in a non-H-bond atom overlap larger than 1 Å³"],
          [
            "`poorly fitting residues`",
            "whose mean density at their atoms is below 1.5 × the map rmsd (needs a refinement map)",
          ],
          [
            "`residues with missing atoms`",
            "missing atoms from their dictionary",
          ],
        ],
      },
    ],
  },
  {
    id: "keeping",
    title: "Keeping a selection",
    blocks: [
      "`select …` replaces the **current selection** and draws a pink halo around its atoms. `create selection called pocket with …` stores the atoms under a name and also makes them the current selection. The name can then be used anywhere a selection is accepted, including inside other descriptions such as `pocket and side chains`.",
      {
        examples: [
          ["create selection called pocket with residues within 4 Å of GOL"],
          ["add zinc to pocket"],
          ["remove waters from pocket"],
          ["grow pocket by 3 Å", "adds whole residues within 3 Å"],
          ["describe pocket"],
        ],
      },
      "A selection is fixed at the moment it is made, so `residues near the ligand` will not follow the ligand if it moves. Deleted atoms are removed from every selection, closing a model removes its atoms, and a selection with no atoms left is forgotten.",
      "A name cannot be a keyword or the name of an element or amino acid, and it cannot look like a residue (`A45`, `s1`).",
    ],
  },
  {
    id: "mouse",
    title: "The mouse",
    blocks: [
      {
        table: ["Action", "Effect"],
        rows: [
          [
            "[[Ctrl]]-click",
            "Adds or removes the residue under the pointer in the current selection",
          ],
          [
            "[[Ctrl]]-[[Shift]]-drag",
            "Draws a box and adds everything inside it",
          ],
          [
            "[[Esc]]",
            "Clears the highlighted selection; named selections are kept",
          ],
        ],
      },
      "`set selection mode atoms`, `residues` or `chains` changes what a click selects, and `name this selection pocket` stores the result under a name.",
    ],
  },
  {
    id: "completion",
    title: "Tab completion",
    blocks: [
      "Wherever a command takes a selection, [[Tab]] completes it one phrase at a time using what is currently loaded: your chains, your ligands and your named selections. The terminal at the top of this page behaves in the same way.",
      {
        table: ["Typed", "[[Tab]] offers"],
        rows: [
          [
            "`select `",
            "Common starting words, the ligands in the loaded models, and your named selections",
          ],
          ["`select rama`", "`Ramachandran outliers`"],
          ["`select chain `", "The chain IDs in the loaded models"],
          [
            "`select residues `",
            "`near`, `within`, `containing`, `named`, `in`, `of`",
          ],
          ["`select residues within 4 `", "`Å`, `of`"],
          [
            "`select B-factor `",
            "`above`, `below`, `between`, `at least`, `at most`",
          ],
          [
            "`select residues named `",
            "The residue names in the loaded models",
          ],
          ["`add waters to `", "Your named selections and `the selection`"],
          [
            "`show the ligand as `",
            "`sticks`, `ball-and-stick`, `ribbon`, `surface`",
          ],
          [
            "`go to blob `, `go to clash `",
            "The blobs or clashes found by the last `find blobs` or `check clashes`, with their size and position",
          ],
        ],
      },
      "Amino acid and element names, such as `histidines` and `zinc`, are offered once their first letter has been typed.",
      "In Coot the options are coloured by type: command words in the normal text colour, selection words in green, things in your models (chain IDs, residue names, model and map numbers) in blue, named selections in purple, and colour names in their own colour.",
      "A command that stops just before a value explains what it needs. `refine chain` points out that `chain` on its own would be everything, and `go to blob` asks for a blob number, or suggests running `find blobs` first.",
    ],
  },
  {
    id: "selection-commands",
    title: "Commands that take selections",
    blocks: [
      "Each of the commands below accepts either a named selection or a description.",
      {
        table: ["To", "Type"],
        rows: [
          ["Select and highlight", "`select residues near the ligand`"],
          [
            "Keep a selection under a name",
            "`create selection called pocket with residues near the ligand`",
          ],
          ["Name the current selection", "`name this selection pocket`"],
          [
            "Add or remove atoms",
            "`add A60 to pocket`, `remove hydrogens from the selection`",
          ],
          ["Grow by whole residues", "`grow pocket by 3 Å`"],
          ["Invert", "`invert the selection`"],
          [
            "Describe",
            "`what is selected?`, `describe pocket`, `describe waters near the ligand`",
          ],
          ["List", "`list selections`"],
          [
            "Forget",
            "`deselect pocket`, `deselect` (the current selection), `clear selections`",
          ],
          [
            "Go to",
            "`go to the selection`, `go to pocket`, `go to residues near A50`",
          ],
          ["Colour", "`colour pocket red`"],
          [
            "Draw",
            "`show the ligand as sticks`, `show chain A as ribbon`, `show pocket as a surface`",
          ],
          ["Hide and show atoms", "`hide waters`, `show waters`"],
          [
            "Refine or regularise",
            "`refine the selection`, `regularise pocket`",
          ],
          [
            "Delete atoms (undo restores them)",
            "`delete waters within 2 Å of the ligand`",
          ],
          ["Copy to a new model", "`copy pocket to a new model`"],
          [
            "Save (one model at a time; `.cif` writes mmCIF)",
            "`save pocket as pocket.pdb`",
          ],
        ],
      },
    ],
  },
  {
    id: "residue-commands",
    title: "Residue commands",
    blocks: [
      "Every command that acts on residues also takes a selection. If no selection is given, it acts on the active residue, which is the one at the centre of the screen.",
      {
        table: ["To", "Type"],
        rows: [
          [
            "Refine",
            "`refine`, `refine A45`, `refine A40 to A50`, `refine rotamer outliers near the ligand`",
          ],
          ["Regularise", "`regularise A45`, `regularise pocket`"],
          [
            "Refine a residue and its neighbours (Coot's sphere refine)",
            "`refine sphere`, `refine sphere around A89`",
          ],
          [
            "Fix a side chain",
            "`fix rotamer A45`, `fix rotamers of rotamer outliers in chain A`",
          ],
          [
            "Autofit or backrub",
            "`autofit A72`, `autofit rotamer outliers in chain A`, `backrub A89`",
          ],
          ["Flip a peptide", "`pepflip A41`"],
          [
            "Mutate",
            "`replace A41 with ALA`, `replace residues 60 to 61 in chain A with GLY`",
          ],
          [
            "Add atoms or residues",
            "`add altconf to A20`, `add OXT to C-termini`, `add terminal residue to A93 as ALA`",
          ],
          ["Score", "`score A45`, `score residues near the ligand`"],
          [
            "Refine B-factors (only the selected residues keep their new values)",
            "`refine b-factors`, `refine b-factors of A40 to A50`, `refine b-factors of model 0`",
          ],
          [
            "Go to (one residue becomes the active residue)",
            "`go to A45`, `go to A/45/CB`, `go to chain A`",
          ],
          ["Show contacts around one residue", "`show environment of A89`"],
          ["Delete", "`delete A93`, `delete residue A93`"],
        ],
      },
      "A single residue or an unbroken stretch (`A40 to A50`, `chain A`) is refined as a zone. Anything else (`A40 and A50`, `residues near the ligand`) is refined together as one set. Fitting tools such as autofit, pepflip and fix rotamer are run on each residue in turn.",
      "To prevent accidents, a command that would change more than 50 residues stops and asks first. Adding `confirm` to the end (`regularise chain A confirm`) allows it to go ahead. For the same reason, `residues`, `atoms` or `chains` on their own are treated as an error rather than as everything; `everything` should be written if that is what is meant.",
    ],
  },
  {
    id: "pymol",
    title: "Coming from PyMOL",
    blocks: [
      "I have deliberately given each thing a single English name, so that a phrase can only mean one thing. PyMOL's shorthand is built in but currently switched off; the table below gives the equivalent for each.",
      {
        table: ["PyMOL", "Coot"],
        rows: [
          [
            "`resi 40-50`, `resi 40+42`",
            "`residues 40 to 50`, `residues 40 and 42`",
          ],
          ["`resn HIS+TYR`", "`HIS and TYR residues`"],
          ["`name CA`", "`CA atoms`"],
          ["`elem S`", "`sulfur atoms`"],
          ["`chain A+B`", "`chains A and B`"],
          ["`b > 60`, `q < 1`", "`B-factor above 60`, `occupancy below 1`"],
          ["`byres ligand around 5`", "`residues near the ligand`"],
          ["`ligand expand 5`", "`ligand or atoms within 5 Å of ligand`"],
          ["`bychain resn HEM`", "`chains containing HEM`"],
          [
            "`sc.`, `bb.`, `h.`, `sol.`, `org.`",
            "`side chains`, `main chain`, `hydrogens`, `waters`, `ligands`",
          ],
          [
            "`chain A and chain B` selects nothing",
            "`chain A and chain B` selects both",
          ],
          ["`select site, …`", "`create selection called site with …`"],
        ],
      },
    ],
  },
  {
    id: "watch",
    title: "Things to watch for",
    blocks: [
      {
        watch: [
          [
            "Short words after `chain` are read as chain IDs",
            "`chain A and B` is two chains, and so `chain A and b > 50` reads `b` as chain B. Write `B-factor` in full.",
          ],
          [
            "A missing word narrows rather than failing",
            "Two things side by side are read with an implied `and`, so `ligands ions` selects nothing where `ligands or ions` was intended. A word that Coot does not recognise is reported as an error that names it.",
          ],
          [
            "`near` and `within` differ",
            "`near` excludes the thing you are near, whereas `within … of` includes it.",
          ],
          [
            "Three-letter words",
            "A bare three-letter word is a residue name only when it is a standard residue or appears in a loaded model. Otherwise it must be a selection name.",
          ],
        ],
      },
    ],
  },
];

/** The residues and phrases in the "Combining" demo. */
const chainA = [
  "SER",
  "HIS",
  "LEU",
  "GLY",
  "TYR",
  "HIS",
  "ALA",
  "VAL",
  "GLU",
  "TYR",
  "LYS",
  "GLY",
];
const chainB = [
  "SER",
  "LEU",
  "HIS",
  "GLY",
  "ALA",
  "TYR",
  "ALA",
  "HIS",
  "VAL",
  "GLU",
  "LYS",
  "ASN",
];

export interface DemoResidue {
  chain: "A" | "B";
  resno: number;
  type: string;
}

export const demoResidues: DemoResidue[] = [
  ...chainA.map((type, i) => ({ chain: "A" as const, resno: 40 + i, type })),
  ...chainB.map((type, i) => ({ chain: "B" as const, resno: 40 + i, type })),
];

export const demoPhrases: {
  phrase: string;
  selects: (r: DemoResidue) => boolean;
  reading: string;
}[] = [
  {
    phrase: "chain A and chain B",
    selects: () => true,
    reading:
      "Two chains are the same kind of thing, so **and lists them**: both are selected.",
  },
  {
    phrase: "A45 and A50",
    selects: (r) => r.chain === "A" && (r.resno === 45 || r.resno === 50),
    reading: "Two residues are the same kind of thing, so both are selected.",
  },
  {
    phrase: "chain B histidines",
    selects: (r) => r.chain === "B" && r.type === "HIS",
    reading:
      "A chain and a residue type are different kinds, so the implied **and narrows**.",
  },
  {
    phrase: "histidines and tyrosines in chain A",
    selects: (r) => r.chain === "A" && (r.type === "HIS" || r.type === "TYR"),
    reading:
      "Two residue types are listed, and **in chain A** at the end covers the whole list.",
  },
  {
    phrase: "chain A except A44 to A48",
    selects: (r) => r.chain === "A" && (r.resno < 44 || r.resno > 48),
    reading: "**except** removes everything after it.",
  },
  {
    phrase: "residues 44 to 46 or chain B",
    selects: (r) => (r.resno >= 44 && r.resno <= 46) || r.chain === "B",
    reading:
      "Residue numbers without a chain match in every chain; **or** adds chain B.",
  },
  {
    phrase: "not chain A",
    selects: (r) => r.chain !== "A",
    reading: "**not** inverts the one thing after it.",
  },
];
