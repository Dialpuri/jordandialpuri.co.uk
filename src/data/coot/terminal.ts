/**
 * The demo terminal at the top of /coot/.
 *
 * `loaded` is what Coot would read from the open model (PDB 1g7a, an
 * insulin hexamer with zinc ions and glycerol) when completing a phrase.
 * `replay` is output captured from Coot running these commands on that
 * model, in this order; the page offers each as a button.
 */

export const loadedFile = "1g7a.pdb";

export const loaded = {
  chains: ["A", "B", "C", "D", "E", "F", "G", "H"],
  ligandNames: ["ACN", "CL", "GOL", "ZN"],
  residueNames: [
    "ACN",
    "ALA",
    "ARG",
    "ASN",
    "CL",
    "CYS",
    "GLN",
    "GLU",
    "GLY",
    "GOL",
    "HIS",
    "HOH",
    "ILE",
    "LEU",
    "LYS",
    "PHE",
    "PRO",
    "SER",
    "THR",
    "TYR",
    "VAL",
    "ZN",
  ],
  atomNames: [
    "C",
    "CA",
    "CB",
    "CD",
    "CD1",
    "CD2",
    "CE",
    "CG",
    "CG1",
    "CG2",
    "CZ",
    "N",
    "ND2",
    "NE2",
    "NZ",
    "O",
    "OD1",
    "OE1",
    "OG",
    "OG1",
    "OH",
    "SD",
    "SG",
  ],
  models: ["0"],
};

export const replay: [command: string, output: string][] = [
  ["select residues near zinc", "Selected 353 atoms (42 residues) in model 0"],
  [
    "select histidines and tyrosines in chain A",
    "Selected 42 atoms (2 residues) in model 0",
  ],
  [
    "describe waters within 3.5 Å of the ligands",
    "waters within 3.5 Å of the ligands: 8 atoms (8 residues) in model 0\n  8 waters",
  ],
  [
    "create selection called pocket with residues within 4 Å of GOL",
    "Created selection pocket: 203 atoms (17 residues) in model 0",
  ],
  ["add zinc to pocket", "pocket now has 210 atoms (24 residues) in model 0"],
  [
    "remove waters from pocket",
    "pocket now has 194 atoms (19 residues) in model 0",
  ],
  [
    "describe pocket",
    "pocket: 194 atoms (19 residues) in model 0\n  protein: 11 residues - G/6-7, G/10-13, G/16, H/7, H/10-11, H/14\n  ligands: GOL /995\n  ions: ZN /901, ZN /911, ZN /921, ZN /931, ZN /941, ZN /951, ZN /961",
  ],
  [
    "select alternate conformations in chain B",
    "Selected 92 atoms (4 residues) in model 0",
  ],
  [
    "select residues with B-factor above 40 except waters",
    "Selected 7 atoms (1 residue) in model 0",
  ],
  [
    "select residues within 4 the ligand",
    "Error: Couldn't select 'residues within 4 the ligand': expected 'of' after 'within 4'",
  ],
];
