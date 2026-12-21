/**
 * The tutorial on /coot/tutorial/, one entry per section. It follows Coot 1
 * Tutorial 1 by Lucrezia Catapano and Paul Emsley, with every step done in
 * the command terminal.
 *
 * Sections use the same blocks and inline markup as guide.ts. Each step is an
 * `examples` block (the commands, for copying) followed by a `figure`: a
 * screenshot of the Coot window with those commands typed into the Command
 * terminal and Coot's replies. The screenshots are in public/coot/tutorial/
 * and come from one session in a freshly started Coot, in page order, so the
 * molecule numbers and the numbers quoted in the text are the ones in the
 * pictures (see README section 7.5). If a step changes, the session has to be
 * run again from the start.
 */

import type { GuideSection } from "./guide";

export const tutorial: GuideSection[] = [
  {
    id: "load",
    title: "Loading the data",
    blocks: [
      "This tutorial data is built into Coot, so you can load it with a single command. This a structure of RNase Sa, resolved with X-ray crystallography to 1.8 Å.",
      { examples: [["load tutorial"]] },
      {
        figure: [
          [
            "load",
            "The tutorial model with 2mFo-DFc and difference (mFo-DFc) density",
          ],
        ],
      },
      "For the tutorial, updating maps are turned on by default. The 2Fo-Fc and difference (mFo-DFc) density maps are recalculated from the reflection data after every change of the model. The overlay at the top shows the R factors (26.76% and 29.62% to start with) and 'Coot points'. These R factors are not the same as those that come from reciprocal space refinement with REFMAC or Servalcat.",
    ],
  },
  {
    id: "problems",
    title: "Finding the problems",
    blocks: [
      "The `check everything` command runs every validation check at once and lists any problems that are present.",
      { examples: [["check everything"]] },
      {
        figure: [
          [
            "check",
            "The Command terminal lists 19 problems: Ramachandran outliers, rotamer outliers, clashes, a C-beta deviation, a chiral volume error and a residue with missing atoms",
          ],
        ],
      },
      "This is an old structure, refined when the criteria for chiral volumes were looser than they are now. The chiral volume error at A/41 can be left for the moment.",
      "Each list can be iterated through with `next one` and `previous one`. Most of the problems cluster in a few places, which we will look at in more detail.",
    ],
  },
  {
    id: "clash",
    title: "The clash at A/89",
    blocks: [
      "Most of the clashes are between VAL A/2 and PHE A/89. The `go to clash 1` command centres on the first clash and zooms out to show both residues.",
      {
        examples: [
          ["go to clash 1"],
          ["refine sphere around A/89"],
          ["autofit rotamer A/89"],
        ],
      },
      {
        figure: [
          [
            "clash-before",
            "PHE A89 with its ring in negative (red) difference density, and positive (green) density below it",
            "Before",
          ],
          [
            "clash-after",
            "PHE A89 after refinement and auto-fitting, with the ring in its density and the red density gone",
            "After",
          ],
        ],
      },
      "PHE A/89 is the residue in the wrong place. Its ring sits in negative density, with positive density just below it. Sphere refinement moves the ring away from VAL A/2, and `autofit rotamer` picks the rotamer that best fits the density. Once the maps have updated, the difference density around the ring is gone.",
    ],
  },
  {
    id: "rotamers",
    title: "Rotamer outliers",
    blocks: [
      "The `check rotamers` command lists the rotamer outliers, and `next one` goes to the first of them, GLN A/32.",
      {
        examples: [["check rotamers"], ["next one"], ["autofit rotamer A/32"]],
      },
      {
        figure: [
          [
            "a32-before",
            "GLN A32, a rotamer outlier, with its side chain pointing into weak density",
            "Before",
          ],
          [
            "a32-after",
            "GLN A32 after auto-fitting, with the end of the new side chain in a patch of negative density",
            "After",
          ],
        ],
      },
      "The density for GLN A/32 is weak and could fit more than one conformation. Autofitting gives a more likely rotamer, but the end of the side chain still sits in negative density. We will come back to A/32 in the exercises at the end.",
    ],
  },
  {
    id: "ramachandran",
    title: "Residues 40 to 42",
    blocks: [
      "The rest of the problems are around residues 40 to 42: both Ramachandran outliers, the C-beta deviation and the chiral volume error.",
      {
        examples: [
          ["go to A/41"],
          ["refine sphere around A/41"],
          ["check ramachandran"],
        ],
      },
      {
        figure: [
          [
            "rama-before",
            "Residues 40 to 42 after sphere refinement, with a carbonyl oxygen in negative density and positive density on the opposite side",
          ],
        ],
      },
      "After refinement, both residues are still Ramachandran outliers. The carbonyl oxygen in the middle sits in negative density, and there is positive density on the other side. This usually means the peptide is the wrong way round. Flipping it and refining again fixes both outliers.",
      {
        examples: [
          ["pepflip A/41"],
          ["refine sphere around A/41"],
          ["autofit rotamer A/41"],
          ["refine sphere A/41", "around is optional"],
          ["check ramachandran"],
        ],
      },
      {
        figure: [
          [
            "rama-check",
            "Residues 40 to 42 after the peptide flip, sitting in clean density, with the terminal reporting no Ramachandran outliers",
          ],
        ],
      },
    ],
  },
  {
    id: "chain",
    title: "Refining the chain",
    blocks: [
      "With the worst errors fixed, we can refine the whole chain. Commands that act on more than 50 residues ask for confirmation first.",
      {
        examples: [
          ["refine chain A"],
          ["refine chain A confirm"],
          ["check everything"],
        ],
      },
      {
        figure: [
          [
            "chain",
            "The whole model after refining chain A, with three problems left in the terminal",
          ],
        ],
      },
      "Three problems are left, and the chiral volume error has gone. LEU A/91 and GLN A/32 are easier to fix by hand and are left as exercises. Next is the residue with missing atoms.",
    ],
  },
  {
    id: "missing-atoms",
    title: "Rebuilding A/72",
    blocks: [
      "A/72 is missing atoms from both its main chain and its side chain. The simplest fix is to delete it and build it again. Once it is deleted, A/71 is the last residue of a fragment, and a new residue can be added to it.",
      {
        examples: [
          ["go to A/72"],
          ["delete A/72"],
          ["add terminal residue to A/71 as CYS"],
          ["refine sphere around A/72"],
          ["check missing atoms"],
        ],
      },
      {
        figure: [
          [
            "a72-before",
            "CYS A72, missing most of its atoms, with positive density beside it",
            "Before",
          ],
          [
            "a72-after",
            "The rebuilt CYS A72, with the terminal reporting no residues with missing atoms",
            "After",
          ],
        ],
      },
      "There is still some positive density next to the new cysteine. In the original tutorial this is modelled as a second conformation of the side chain, which is one of the exercises.",
    ],
  },
  {
    id: "blobs",
    title: "Unmodelled blobs",
    blocks: [
      "The `find blobs` command lists density that is not explained by the model, largest first, along with the nearest residue.",
      { examples: [["find blobs"], ["go to blob 1"]] },
      {
        figure: [
          [
            "blob-1",
            "Blob 1, a long tube of positive density running away from the model",
          ],
        ],
      },
      "What are we looking at? Blob 1 is next to ASP A/93, the last residue in the chain. We will build into it in the section on missing residues.",
      "Blob 3 is smaller and sits next to an arginine. The crystals were grown in ammonium sulfate, which makes it a good candidate for a sulfate ion.",
      {
        examples: [
          ["go to blob 3"],
          ["fit ligand SO4 here"],
          ["merge model 4 into model 0"],
        ],
      },
      {
        figure: [
          [
            "blob-3",
            "Blob 3, a compact patch of positive density next to an arginine side chain",
            "Before",
          ],
          ["sulfate", "A sulfate ion fitted into blob 3", "After"],
        ],
      },
      "The fitted sulfate is created as a new molecule (molecule 4 in the reply), which is then merged into the protein model.",
    ],
  },
  {
    id: "ligand",
    title: "Fitting the ligand",
    blocks: [
      "Blob 2 is the ligand, 3′-guanosine monophosphate (3GP). Fetching it from the dictionary first lets you check its chemistry. The phosphate should be on the 3′ end.",
      {
        examples: [
          ["fetch 3GP"],
          ["go to blob 2"],
          ["fit ligand 3GP here"],
          ["merge model 7 into model 0"],
        ],
      },
      {
        figure: [
          [
            "ligand",
            "3GP fitted into blob 2 and merged into the protein model",
          ],
        ],
      },
      "Adding `here` restricts the search to the centre of the screen. Without it, Coot searches the whole map and can place the 3GP in blob 1, which is the density for the missing residues.",
      "The fetched 3GP is molecule 5. Fitting makes its own copy of the ligand to use as a template (molecule 6), and the fitted ligand is molecule 7.",
    ],
  },
  {
    id: "loop",
    title: "Missing residues",
    blocks: [
      "Blob 1 is the end of the protein chain. The model stops at ASP A/93, but the sequence of RNase Sa has three more residues, QTC. We add them one at a time and then refine them together.",
      {
        examples: [
          ["go to blob 1"],
          ["open sequence of model 0"],
          ["add terminal residue to A93 as GLN"],
          ["add terminal residue to A94 as THR"],
          ["add terminal residue to A95 as CYS"],
          ["refine A93 to A96"],
        ],
      },
      {
        figure: [
          [
            "loop",
            "Residues 94 to 96 built into blob 1, with the sequence view above the model ending in QTC",
          ],
        ],
      },
      "The sequence view now ends in QTC. Is there still work to be done? Maybe. The side chain of CYS A/96, at the top of the picture, points into negative density.",
    ],
  },
  {
    id: "finish",
    title: "Final checks",
    blocks: [
      "Finally, we check the model again. This time `check model 0` names the model. After fitting, the ligand becomes the active model, and without the model number the checks would run on the ligand instead of the protein.",
      { examples: [["check model 0"], ["find blobs in model 0"]] },
      {
        figure: [
          [
            "final",
            "The final check: four problems and one unmodelled blob left",
          ],
        ],
      },
      "The model started with 19 problems and five blobs. Four small problems and one blob are left.",
    ],
  },
  {
    id: "exercises",
    title: "Left as exercises",
    blocks: [
      "The remaining problems are left for you to fix. Each one can be done with commands, with a little help from the graphics.",
      {
        watch: [
          [
            "The C-terminus",
            "CYS A/96 clashes with the SG atom of CYS A/7 and has a 0.64 Å C-beta deviation. The two cysteines are close enough to form a disulfide. Try `autofit rotamer A/96` and `refine A93 to A96`, then `add OXT to A/96` to finish the chain.",
          ],
          [
            "The ligand and GLU A/41",
            "An oxygen of GLU A/41 clashes with a hydrogen of the ligand. `refine sphere around A/101` refines the ligand together with the residues around it.",
          ],
          [
            "GLN A/32",
            "The 0.29 Å C-beta deviation comes from the poorly defined side chain we saw earlier. A different rotamer, chosen in the graphics, may fit better.",
          ],
          [
            "The second sulfate",
            "The last blob is next to another arginine. Use `go to blob 1` and `fit ligand SO4 here` to fit a sulfate, then merge it into model 0 using the molecule number in the reply.",
          ],
          [
            "An alternate conformation for A/72",
            "`add altconf A/72` adds a second conformation on top of the first. You then need to move it into the remaining density in the graphics.",
          ],
        ],
      },
      "When the model is finished, `save model 0 as tutorial-fixed.pdb` saves it to a file.",
    ],
  },
];
