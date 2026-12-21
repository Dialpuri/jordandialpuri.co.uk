# Coot pages: maintenance guide

The Coot section of the site is four pages about the Coot command terminal:

| URL                 | Page component       | What it is                                                       |
| ------------------- | -------------------- | ---------------------------------------------------------------- |
| `/coot/`            | `OverviewPage.tsx`   | What the terminal is, with highlights from each command category |
| `/coot/selections/` | `SelectionsPage.tsx` | The selection language guide, with a live demo terminal          |
| `/coot/tutorial/`   | `TutorialPage.tsx`   | Coot 1 Tutorial 1 done entirely with commands                    |
| `/coot/commands/`   | `CommandsPage.tsx`   | Every command, generated from Coot, with a version dropdown      |

Most of the content comes from Coot itself, so the site has to be **synced** whenever Coot changes. This document covers how to do that, and everything to check afterwards so the pages never show a command Coot no longer accepts.

---

## Contents

1. [Where everything lives](#1-where-everything-lives)
2. [Syncing with Coot (the routine update)](#2-syncing-with-coot-the-routine-update)
3. [When a new Coot release ships](#3-when-a-new-coot-release-ships)
4. [When selections first ship in a release](#4-when-selections-first-ship-in-a-release)
5. [When the selection language changes](#5-when-the-selection-language-changes)
6. [Keeping Tab completion in step with Coot](#6-keeping-tab-completion-in-step-with-coot)
7. [The demo terminal and captured output](#7-the-demo-terminal-and-captured-output)
8. [Editing the selections guide](#8-editing-the-selections-guide)
9. [Editing the overview page](#9-editing-the-overview-page)
10. [Writing style](#10-writing-style)
11. [Adding another Coot page](#11-adding-another-coot-page)
12. [Analytics](#12-analytics)
13. [Checks before committing](#13-checks-before-committing)
14. [Gotchas](#14-gotchas)

---

## 1. Where everything lives

The Coot work is spread across a few folders, following the rest of the site's layout:

```
src/app/coot/
  page.tsx                      Route for /coot/: metadata, JSON-LD, renders OverviewPage
  selections/page.tsx           Route for /coot/selections/
  commands/page.tsx             Route for /coot/commands/
  tutorial/page.tsx             Route for /coot/tutorial/
  OverviewPage.tsx, SelectionsPage.tsx, CommandsPage.tsx, TutorialPage.tsx
  README.md                     This file

src/data/pages.ts               Each page's title, description, social cards and JSON-LD

src/components/coot/
  CootTabs.tsx                  The "COOT / OVERVIEW SELECTIONS TUTORIAL COMMANDS" switcher
  PageHeader.tsx                Switcher + title + lede (used by the Commands page)
  Contents.tsx                  Sticky "on this page" sidebar
  CommandReference.tsx          The searchable command list
  VersionSelect.tsx             The Commands page version dropdown
  UnreleasedVersion.tsx         "Development · not yet in a release" marker (Selections page)
  Guide.tsx                     Renders guide sections (guide.ts, or tutorial.ts via `sections`)
  AndDemo.tsx                   The interactive "and" demo in the guide
  Terminal.tsx                  The demo terminal on the Selections page
  completion.ts                 Browser copy of Coot's Tab completion
  Rich.tsx                      Inline markup (`code`, **bold**, [[Key]]) used in data files

src/data/coot/
  commands.json                 GENERATED. Coot's current command list (development)
  versions/<release>.json       GENERATED. Command list of each Coot release
  versions/index.json           GENERATED. Development commit + list of releases
  commands.ts                   Types and helpers around commands.json
  versions.ts                   Loads releases, the Alpha rule, date formatting
  guide.ts                      HAND-WRITTEN. All text of the selections guide
  overview.ts                   HAND-WRITTEN. Overview session, category blurbs, highlights
  tutorial.ts                   HAND-WRITTEN. The tutorial, with screenshots in public/coot/tutorial/
  terminal.ts                   HAND-WRITTEN from Coot output. Demo terminal data

scripts/sync-coot-commands.py   The sync script (`npm run sync:coot`)
```

Also involved:

- The site is built with Next.js (App Router) as a static export: `next.config.ts` sets `output: "export"`, `trailingSlash: true` and `distDir: "dist"`, so `npm run build` writes `dist/coot/commands/index.html` and so on, which GitHub Pages serves. Every `page.tsx` under `src/app` becomes a page; there is no list of pages to keep in step.
- `src/app/layout.tsx` is the shared `<html lang="en-GB">` and `<head>`: the favicon, theme colour, author, Google Fonts and the Umami `<script>` tag.
- `src/index.css` has `@source "./app";`, so Tailwind sees the classes used in the route files.
- `src/index.css` also holds the terminal colours (`--color-term-*`), including the Tab option colours.
- `.prettierignore` excludes `src/data/coot/commands.json` and `src/data/coot/versions/`, so Prettier never reformats generated output.

**Rule of thumb:** never edit a file marked GENERATED by hand. Change Coot, or the sync script, and re-run the sync.

---

## 2. Syncing with Coot (the routine update)

Do this whenever the command registry in Coot (`python/coot_commands`) has changed.

### 2.1 Prepare the Coot checkout

The script reads a Coot checkout at `../coot-master` (next to this repo) by default.

```bash
cd ../coot-master
git status            # see what branch and what uncommitted work is there
git fetch --tags origin   # only needed for new releases, see section 3
```

The sync reads the **files on disk**, including uncommitted changes. That is usually what is wanted while developing a feature, but remember that the site will then describe work that is not yet pushed. The script records this (see `modified` in 2.3).

### 2.2 Run the sync

```bash
npm run sync:coot
# or, for a checkout somewhere else:
python3 scripts/sync-coot-commands.py /path/to/coot
```

Expected output:

```
Wrote 152 commands in 11 categories to src/data/coot/commands.json
Wrote 4 releases to src/data/coot/versions/ (1.3.5, 1.3.4, 1.3.3, 1.3.2)
```

It takes a couple of seconds.

### 2.3 What the script does

1. Exports the checkout's current registry to `src/data/coot/commands.json`. This is the **Development** version on the site.
2. Deletes everything in `src/data/coot/versions/` and rebuilds it:
   - For every `Release-X.Y.Z` tag in the checkout that contains `python/coot_commands/registry.py`, it extracts that release's `python/coot_commands` with `git archive` into a temporary folder and exports it to `versions/X.Y.Z.json`.
   - Releases without the registry (1.3 and earlier) are skipped.
3. Writes `versions/index.json`:
   ```json
   {
     "development": { "commit": "3f3a46c", "date": "2026-12-14", "subject": "...", "count": 152, "modified": false },
     "releases": [ { "id": "1.3.5", "date": "2026-11-22", "count": 96 }, ... ]
   }
   ```
   `modified: true` means the development list was synced with uncommitted changes in Coot.

Each export runs in a **fresh Python process** (`--export` mode of the same script), so one version's modules never leak into another's. The Coot checkout is never switched, reset or modified.

Every exported command has `name`, `summary`, `examples` (falls back to `[name]`) and `notes`. Categories have `name`, `id` (Coot's `docs.slug`) and `commands`.

### 2.4 See what changed

Generated files are diffed like any other:

```bash
git diff --stat src/data/coot/
```

For a readable summary of added, removed and changed commands against the last commit:

```bash
python3 - <<'EOF'
import json, subprocess
old = json.loads(subprocess.check_output(["git", "show", "HEAD:src/data/coot/commands.json"]))
new = json.load(open("src/data/coot/commands.json"))
flat = lambda d: {c["name"]: c for cat in d for c in cat["commands"]}
o, n = flat(old), flat(new)
print("added:  ", sorted(set(n) - set(o)))
print("removed:", sorted(set(o) - set(n)))
print("changed:", sorted(k for k in set(o) & set(n) if o[k] != n[k]))
EOF
```

### 2.5 Fix everything that depends on the command list

A sync can break hand-written content without any build error. Check each of these:

1. **Overview highlights.** `categoryNotes` in `src/data/coot/overview.ts` names three commands per category by their `name` (for example `"check_clashes"`). A name Coot no longer has is silently skipped (with a `console.warn` in the `npm run build` or `npm run dev` output, as the overview is rendered on the server), so a card can lose an example without anyone noticing. Check them all:
   ```bash
   python3 - <<'EOF'
   import json, re
   names = {c["name"] for cat in json.load(open("src/data/coot/commands.json")) for c in cat["commands"]}
   text = open("src/data/coot/overview.ts").read()
   used = re.findall(r'"([a-z_]+)"', " ".join(re.findall(r"highlights: \[([^\]]*)\]", text)))
   print("missing highlights:", [h for h in used if h not in names] or "none")
   EOF
   ```
   Replace any missing name with another command from the same category.
2. **New or renamed categories.** `categoryNotes` is keyed by category `id`. A new category gets no blurb or highlights until an entry is added. A renamed category loses its entry.
3. **Commands quoted in prose.** `guide.ts` (tables and examples), `overview.ts` (`session`, `selectionExamples`) and `tutorial.ts` quote commands as text. Search for anything that was removed or reworded, for example:
   ```bash
   grep -rn "show the ligand as" src/data/coot src/app/coot src/components/coot
   ```
   Then confirm every quoted command still parses, using the check in [section 7.4](#74-checking-quoted-commands-without-running-them).
4. **Tab completion.** If commands that take a selection were added or removed, update `commandShapes` in `completion.ts` (see [section 6](#6-keeping-tab-completion-in-step-with-coot)).
5. **Demo output.** If Coot changed how a command reports its result, re-capture the replays (see [section 7](#7-the-demo-terminal-and-captured-output)).

### 2.6 Check and commit

Run the checks in [section 13](#13-checks-before-committing), then commit the generated files together with any fixes from 2.5, so the site is never committed in a half-synced state.

---

## 3. When a new Coot release ships

The version dropdown on `/coot/commands/` lists every Coot release that contains the command terminal, newest first, below **Development**.

1. Fetch the new tag into the Coot checkout. The script only sees **local** tags:
   ```bash
   cd ../coot-master && git fetch --tags origin
   git tag --list 'Release-*' --sort=-creatordate | head
   ```
2. Run `npm run sync:coot`. The new release should appear in the output line `Wrote N releases ...`.
3. Check the dropdown in `npm run dev`:
   - the new release is listed with its command count;
   - choosing it shows the release note ("This is the command list from Coot X.Y.Z, released on ...");
   - `/coot/commands/?version=X.Y.Z` opens it directly;
   - the "Coot X.Y.Z" link in the note opens `https://github.com/pemsley/coot/releases/tag/Release-X.Y.Z`.
4. Commit `src/data/coot/versions/`.

### Release tag format

Only tags of the form `Release-1.3.5` (numbers and dots) are picked up. Tags such as `Release-1.1.16-v2` are ignored. If Coot ever changes its naming, update the regular expression in `releases()` in `scripts/sync-coot-commands.py`.

### The Alpha label

Releases before **1.4** are shown as Alpha: `Alpha · Coot 1.3.5 · 96 commands` in the dropdown, and an "Alpha" chip in the release note. The rule is `isAlpha()` in `src/data/coot/versions.ts`. Releases from 1.4 onwards get no label automatically. To move the boundary, change that one function.

### Identical releases

Consecutive releases can have identical command lists (1.3.3, 1.3.4 and 1.3.5 do). They are still listed separately, by choice. Each release becomes its own small file in the build (about 6.6 KB compressed), so the duplication costs very little.

---

## 4. When selections first ship in a release

The selection language is currently **development only**: no Coot release contains it yet. The Selections page therefore shows a fixed `Development · not yet in a release` marker (`UnreleasedVersion.tsx`) where the Commands page has its dropdown.

The selections guide is hand-written (`guide.ts`), not generated, so an old version **cannot be rebuilt from Coot later**. It has to be saved at release time. When the first release with selections ships (probably 1.4):

1. **Confirm the release really has selections.** For example:
   ```bash
   cd ../coot-master
   git cat-file -e Release-1.4:coot-utils/selection-language.cc && echo "has selections"
   ```
2. **Make sure `guide.ts` describes that release exactly.** If the development branch already has selection features that are not in the release, the saved copy must leave them out.
3. **Save a copy of the guide for that release**, for example as `src/data/coot/guide-versions/1.4.ts` exporting the same `guide` shape. The simplest approach is copying `guide.ts` at release time. A more automatic approach is to have the sync script copy `guide.ts` to `guide-versions/<newest release>.ts` whenever a release has no saved guide yet.
4. **Generalise the dropdown.** `VersionSelect.tsx` currently reads `releases` from `versions.ts`. Give it the list of versions as a prop, so the Selections page can pass only the releases that have a saved guide.
5. **Load the chosen guide.** In `SelectionsPage.tsx`, follow `CommandsPage.tsx`: read `?version=` from the URL, load the saved guide with a dynamic `import()` of `../../data/coot/guide-versions/${id}`, as `loadVersion()` in `versions.ts` does for releases (so each version is its own chunk), and pass it to `Guide` and `Contents`. `Guide.tsx` currently imports `guide` directly, so change it to take the sections as a prop.
6. **Add a note for releases**, like `ReleaseNote` on the Commands page, linking back to the development version.
7. **Replace `<UnreleasedVersion />`** in `SelectionsPage.tsx` with the dropdown.
8. **The demo terminal** describes development behaviour. Either leave it as is (simplest), or hide it when a release is selected.

---

## 5. When the selection language changes

Example: Coot added `carbohydrates` (also `sugars`, `glycans`) and `metals`, and stopped counting carbohydrates as ligands.

Where things are defined in Coot:

| What                                       | File in Coot                                                                                                               |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| The words and what they select             | `coot-utils/selection-language.cc` (look at `accept({...})` calls and the `is_*` functions)                                |
| Synonyms that are accepted but not offered | `coot::selection::synonyms()` in the same file                                                                             |
| Expected parses and error messages         | `coot-utils/test-selection-language.cc`                                                                                    |
| Tab completion word lists                  | `python/coot_commands/selection_completion.py` (`THINGS`, `STARTERS`, `JOINERS`, `COMPARISONS`, `AMINO_ACIDS`, `ELEMENTS`) |
| Coot's own selection docs                  | `doc/selections.md`                                                                                                        |

What to update on the site:

1. **The word table** in `guide.ts` (section `naming`). One row per thing, with a short definition in brackets, for example "Carbohydrates (common sugars such as NAG, MAN, BMA, FUC, GLC, GAL and SIA)". Put the synonyms in the right-hand column.
2. **Rows whose meaning changed.** For example, the Ligands row now says ligands exclude carbohydrates.
3. **"Things to watch for"** (section `watch`). Add an entry for any change likely to surprise someone used to the old behaviour, as was done with "Sugars are not ligands".
4. **Tab completion lists** in `completion.ts`. See [section 6](#6-keeping-tab-completion-in-step-with-coot).
5. **The filter placeholder** of the word table can mention the new word (`filter: "Find a word, like zinc or sugars"`).
6. **Validation phrases.** If they change, keep the "Selects residues" column and the sentence about matching `check` commands accurate.
7. **The command list.** Command `notes` often list the selection vocabulary, so run the sync too.

**A rebuild may be needed before capturing output.** The selection parser is C++. New words only work in a Coot build compiled after the change. `./sync-python.sh` in Coot only updates the Python side. To capture real output using new words, rebuild first, for example `./rebuild.sh coot-utils src`.

---

## 6. Keeping Tab completion in step with Coot

`src/components/coot/completion.ts` is a TypeScript copy of Coot's completion, so Tab on the Selections page offers exactly what Coot would. It has to be kept in step by hand.

### 6.1 Word lists

These constants must match Coot's `python/coot_commands/selection_completion.py` exactly, in the same order:

| Site (`completion.ts`) | Coot (`selection_completion.py`) |
| ---------------------- | -------------------------------- |
| `thingWords`           | `THINGS`                         |
| `starters`             | `STARTERS`                       |
| `joiners`              | `JOINERS`                        |
| `comparisons`          | `COMPARISONS`                    |
| `aminoAcids`           | `AMINO_ACIDS`                    |
| `elements`             | `ELEMENTS`                       |

Check them in one go:

```bash
python3 - <<'EOF'
import re
web = open("src/components/coot/completion.ts").read()
py = open("../coot-master/python/coot_commands/selection_completion.py").read()
def words(src, name, js):
    m = re.search((r"const " + name if js else name) + r"\s*=\s*\[(.*?)\]", src, re.S)
    return re.findall(r'"([^"]+)"', m.group(1))
for js, pyname in [("thingWords", "THINGS"), ("starters", "STARTERS"), ("joiners", "JOINERS"),
                   ("comparisons", "COMPARISONS"), ("aminoAcids", "AMINO_ACIDS"), ("elements", "ELEMENTS")]:
    a, b = words(web, js, True), words(py, pyname, False)
    print(f"{js:12s}", "matches" if a == b else ("DIFFERS", set(a) ^ set(b)))
EOF
```

The rest of `completion.ts` (`continuations`, `leadsToThingWords`, `comparedWords`, `numberNext`, `stops`, `fillers`, and the `selectionCandidates` logic) mirrors the same Python file. If Coot changes that logic, port the change line by line.

### 6.2 Commands that take a selection

`commandShapes` lists the commands Tab knows about: the words that start each one (`lead`), whether a selection follows (`selection: true`), and what can come after the selection (`tail`). It is hand-maintained. After a sync, compare it with the commands whose Coot `arg_types` include `ArgType.SELECTION`. For example, when `show … as sticks` was removed from Coot, the `show` shape lost its `tail`.

### 6.3 Option colours

Coot colours Tab options by kind (`_KIND_COLOURS` and `_coloured()` in `python/coot_command_interface.py`). The site copies this:

| Kind        | Meaning                                                                                       | Colour      | Where on the site                       |
| ----------- | --------------------------------------------------------------------------------------------- | ----------- | --------------------------------------- |
| `word`      | command words                                                                                 | normal text | `kindClasses` in `Terminal.tsx`         |
| `selection` | selection vocabulary                                                                          | `#26a269`   | `--color-term-selection` in `index.css` |
| `value`     | things in the loaded model (chains, residue and atom names, model numbers)                    | `#3584e4`   | `--color-term-value`                    |
| `name`      | saved selection names                                                                         | `#9141ac`   | `--color-term-name`                     |
| `colour`    | colour names, drawn in their own colour unless too dark or light (luminance < 0.12 or > 0.85) | per colour  | `OptionLabel` in `Terminal.tsx`         |

Inside a selection, an option is a `name` if it is a saved selection, a `value` if it names something in the loaded model, and otherwise a `selection` word. Command words take priority over the same word inside a selection. This mirrors `_Walker._selection` and `_gather` in Coot's `python/coot_commands/completion.py`.

The named colours and their RGB values (`colourValues` in `completion.ts`) must match `COLOURS` in Coot's `python/coot_commands/types.py`.

Purple (`#9141ac`) has low contrast on the dark terminal (about 2.7:1). It matches Coot deliberately. If that changes in Coot, change it here too.

### 6.4 Testing completion

The quickest test is `npm run dev`, then pressing Tab in the terminal at the top of `/coot/selections/`. For example:

- `select ` should offer starters (green), ligands (blue) and saved names (purple);
- `select chain ` should offer the chain IDs (blue);
- `colour chain A ` should offer the colours in their own colours.

---

## 7. The demo terminal and captured output

### 7.1 What it contains

`src/data/coot/terminal.ts`:

- `loadedFile` and `loaded`: what Coot would read from the open model (PDB 1g7a: an insulin hexamer with zinc ions and glycerol). Tab completion uses these for chains, ligand, residue and atom names, and model numbers.
- `replay`: pairs of `[command, output]`. Each is shown as a button below the terminal. Choosing it types the command and prints the output.

Typing a command that is not in `replay` prints a note that the page completes commands but does not run them.

### 7.2 Rules for replays

- **Every output must be captured from a real Coot run.** Never write or adjust output by hand.
- **Never include a command that fails.** The demo should show Coot working. (A deliberately broken example was removed for this reason.)
- **Keep the order meaningful.** The replays build on each other, for example `create selection called pocket …`, then `add zinc to pocket`, then `describe pocket`.

### 7.3 Capturing output with headless Coot

The capture uses the same Python entry point as Coot's Command tab, so the text is exactly what a user would see. The local install is at `../coot-master-install`, and 1g7a is in `../coot-master/reference-structures/1g7a.pdb`.

1. Make sure the install is current. Python changes only need `./sync-python.sh` in the Coot checkout. C++ changes (for example the selection parser) need a rebuild, for example `./rebuild.sh coot-utils src`.
2. Write a script, for example `/tmp/capture.py`:
   ```python
   import coot
   coot.read_pdb("/Users/jdialpuri/lmb/coot-master/reference-structures/1g7a.pdb")
   from coot_command_interface import run_command

   for cmd in [
       "select residues near zinc",
       "create selection called pocket with residues within 4 Å of GOL",
       "describe pocket",
   ]:
       print("@@CMD", cmd)
       print("@@OUT", repr(run_command(cmd)))

   coot.coot_real_exit(0)
   ```
3. Run it without graphics and keep only the marked lines:
   ```bash
   ../coot-master-install/bin/coot --no-graphics --no-guano --script /tmp/capture.py 2>&1 | grep "@@"
   ```
4. Copy each output into `replay` in `terminal.ts`. The `repr()` form shows newlines as `\n`, which is how they are written in the TypeScript string.

**Run a control.** Include a command whose output is already known, for example `select residues near zinc` → `Selected 353 atoms (42 residues) in model 0`. If it matches, the run is reliable.

**Re-check all replays after Coot changes its output format.** For example, `describe` moved to bulleted lines and `GOL 995` labels. To compare every replay at once, export `replay` to JSON and have the capture script compare each output with the saved one, printing `OK` or `DIFF`.

### 7.4 Checking quoted commands without running them

To check that commands quoted in `overview.ts` or `guide.ts` still match a Coot command, without executing anything (no fetching, no edits), use the registry's matcher inside headless Coot:

```python
import coot
from coot_commands.registry import all_commands, normalise
commands = ["fetch 1g7a and map", "check rotamers in chain A", "describe the selection"]
bad = [c for c in commands if not any(cmd.match(normalise(c)) for cmd in all_commands())]
print("@@ unmatched:", bad or "none")
coot.coot_real_exit(0)
```

### 7.5 The tutorial

`src/data/coot/tutorial.ts` uses the same sections and blocks as `guide.ts`, plus `{ figure: [[name, alt, label?], ...] }`, a screenshot of the Coot window from `public/coot/tutorial/<name>.webp`. A figure with several pictures (a before and an after) shows one at a time, switched by their labels. Each step is an `examples` block with its commands, followed by a figure showing them typed into the Command terminal with Coot's replies.

The screenshots come from **one session in a freshly started Coot, in page order**, from `load tutorial` onwards. Molecule numbers (the sulfate is 4, the fetched 3GP 5, the fitted 3GP 7), outlier lists and blob numbers all depend on what came before, and they differ from a headless run. So if any step changes, the whole session is run again and every picture retaken. Numbers quoted in the text are read from the pictures.

To retake them:

1. Start Coot afresh and size the window as before (the pictures are about 1170 x 930 points). Use the Command tab of the bottom panel.
2. Type each step's commands, then capture just the Coot window without its shadow, for example with `screencapture -x -o -l <window id> name.png` (the window id comes from `CGWindowListCopyWindowInfo`), or Cmd-Shift-4, Space, then Option-click the window.
3. Convert to WebP at 1600 pixels wide: `cwebp -q 82 -resize 1600 0 name.png -o public/coot/tutorial/name.webp`. The figure component assumes 1600 x 1220, so keep the same window size or update `width` and `height` in `Figure` in `Guide.tsx`.

Fitting a ligand makes it the active model, so commands after the ligand steps name `model 0` explicitly.

### 7.6 Example blocks in the guide

`{ examples: [...] }` blocks in `guide.ts` are drawn as terminals with a `>` prompt, which tells the reader the line can be typed into Coot as it is. So:

- each example must be a **complete command** (`select residues near the ligand`, not `residues near the ligand`);
- each must parse in Coot. Some examples are written for a typical protein (`chains containing HEM`), so they may select nothing on 1g7a. That is fine, but a syntax error is not.

---

## 8. Editing the selections guide

All the text below the Selections page hero lives in `src/data/coot/guide.ts`. The hero itself (title and opening paragraphs) is in `SelectionsPage.tsx`.

### 8.1 Structure

`guide` is a list of sections:

```ts
{ id: "naming", title: "Naming atoms", blocks: [ ... ] }
```

- `id` is the anchor (`/coot/selections/#naming`), the sidebar link and the `section-view` analytics key. **Do not rename an existing id**, or old links and the analytics history break.
- `title` appears in the heading and the sidebar.

### 8.2 Block types

| Block                                                                   | Renders as                                               |
| ----------------------------------------------------------------------- | -------------------------------------------------------- |
| `"text"`                                                                | A paragraph                                              |
| `{ note: "text" }`                                                      | A smaller, fainter paragraph                             |
| `{ table: [left, right], rows: [[a, b], ...], filter?: "placeholder" }` | A two-column table. With `filter`, a search box above it |
| `{ examples: [[command, note?], ...] }`                                 | A dark terminal panel, one `> command  # note` per line  |
| `{ ladder: [[title, detail], ...] }`                                    | A numbered list (used for "Which words apply first")     |
| `{ watch: [[title, detail], ...] }`                                     | A definition list (used for "Things to watch for")       |
| `{ demo: "and" }`                                                       | The interactive `AndDemo`                                |

To add a new kind of block, add it to the `Block` type in `guide.ts` and a branch in `BlockView` in `Guide.tsx`.

### 8.3 Inline markup

Any text in `guide.ts` (and `overview.ts`) can use:

| Markup                 | Meaning                                   |
| ---------------------- | ----------------------------------------- |
| `` `refine chain A` `` | Something typed into Coot (shown as code) |
| `**bold**`             | Emphasis                                  |
| `[[Tab]]`              | A key                                     |

This is read by `Rich.tsx`. Nothing else (no links, no italics) is supported.

### 8.4 The "and" demo

The phrases and the toy model are at the bottom of `guide.ts` (`demoResidues`, `demoPhrases`). Each phrase has a `selects` function that decides which toy residues light up. Write it to match what Coot does for that phrase. `reading` is the caption below.

---

## 9. Editing the overview page

`src/data/coot/overview.ts`:

- `session` is the commands shown in the terminal panel at the top of `/coot/`, each with an optional `# note`. These are not run, but they must be valid commands (check with [section 7.4](#74-checking-quoted-commands-without-running-them)).
- `categoryNotes` gives each command category a one-sentence `blurb` and three `highlights` (command names) for its card. The card shows each highlighted command's first example. Keys are category ids from `commands.json`.
- `selectionExamples` are the pink phrases in the selections teaser.

The rest of the text is in `OverviewPage.tsx`.

---

## 10. Writing style

The Coot pages have their own voice, set by Jordan:

- **Person-agnostic.** No "you" or "your". No "I" or "my", except for Jordan's own achievements ("As part of my work on Coot, I have been developing …").
- **UK academic register, but plain.** British spelling. Impersonal constructions ("Atoms can be selected by …", "Brackets give the other reading"). Short sentences, and no semicolons.
- **Instructions are impersonal too.** "`B-factor` should be written in full", not "Write `B-factor` in full". "Selecting a phrase below shows …", not "Click a phrase".
- **A little selling, used sparingly.** "simple", "straightforward", "very powerful interface", "makes it easy to see".
- **Technical nouns are welcome.** "natural language syntax", "interface", "criteria".

Short interface labels (placeholders, "Press Tab to complete") are exempt.

---

## 11. Adding another Coot page

For a new page at `/coot/<name>/`:

1. **Head:** add a `PageHead` for the page to `src/data/pages.ts`, copying `cootCommandsHead`. Update the path, title, description and the JSON-LD (including the breadcrumbs). The Umami `<script>` tag, fonts and favicon come from `src/app/layout.tsx`, so every page gets them.
2. **Route:** copy `src/app/coot/commands/page.tsx` to `src/app/coot/<name>/page.tsx`, and point it at the new head and page component. It must stay a server component (no `"use client"`), because it exports `metadata`.
3. **Page component:** create `src/app/coot/<Name>Page.tsx`. Use `PageHeader` (or the full-width switcher row used on the Selections page), `Navbar` and `Footer`. Anything with state, effects or event handlers needs `"use client";` at the top of its file. Avoid reading `window` or `document` while a module loads or during render; use `usePathname()` from `next/navigation` for the current path, and read anything else (such as the query string) in an effect.
4. **Sitemap:** add the URL to `public/sitemap.xml`, so search engines find the page.
5. **Switcher:** add the page to `tabs` in `CootTabs.tsx`.
6. **Version:** add `VersionSelect` or `UnreleasedVersion` top right if the page describes a feature that changes between releases.

Tailwind already scans everything under `src/app`, so no `@source` line is needed.

---

## 12. Analytics

Umami events used on the Coot pages. Clicks use `data-umami-event` attributes. Searches, the terminal and scrolling use the helpers in `src/analytics.ts`.

| Event                   | Fired by                                                     | Data                                                             |
| ----------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| `coot-tab`              | Overview / Selections / Commands switcher                    | `page`                                                           |
| `coot-link`             | Links between Coot pages                                     | `target`, `location`                                             |
| `coot-category`         | Category cards on the overview                               | `category`                                                       |
| `coot-github`           | "Coot on GitHub"                                             | none                                                             |
| `contents-click`        | Sidebar links                                                | `section`                                                        |
| `section-view`          | A section reaching the middle of the screen (once per visit) | `section`                                                        |
| `command-search`        | Command search box (after typing pauses)                     | `query`, `results`                                               |
| `selection-word-search` | Word-table filter in the guide                               | `query`, `results`                                               |
| `terminal-run`          | A command run in the demo terminal                           | `command`, `source` (typed or replay), `captured`, `completions` |
| `and-demo`              | Phrase buttons in the "and" demo                             | `phrase`                                                         |
| `command-version`       | Version dropdown on the Commands page                        | `version`                                                        |
| `coot-release-link`     | "Coot X.Y.Z" link in the release note                        | `release`                                                        |
| `tutorial-figure`       | Before and after buttons on a tutorial picture               | `picture`                                                        |

When adding a new interactive element, add an event in the same style and a row to this table.

---

## 13. Checks before committing

From the site root:

```bash
npx prettier --check src/app src/components/coot src/data/coot/*.ts src/analytics.ts
npm run lint
npm run build        # next build type-checks, so type errors fail here
```

Then look at the pages with `npm run dev`:

- `/coot/`: every category card has three highlights;
- `/coot/selections/`: Tab colours, the replay buttons and the example terminals;
- `/coot/commands/`: the dropdown, a release, `?version=1.3.5`, and the search box.

And, after a sync, the checks from [section 2.5](#25-fix-everything-that-depends-on-the-command-list).

---

## 14. Gotchas

- **Missing highlights fail silently.** See 2.5. Always run the highlight check after a sync.
- **The sync reads uncommitted Coot work.** `versions/index.json` records `"modified": true` when that happened.
- **Releases come from local tags.** Without `git fetch --tags origin` in Coot, a new release is invisible to the sync.
- **Prettier reformats JSON.** `src/data/coot/commands.json` is protected by `.prettierignore`, even when the file is named explicitly on the command line. Do not remove it from that file, and do not run Prettier with a different ignore file (for example `--ignore-path`), or the generated layout will be rewritten.
- **C++ changes need a Coot rebuild** before output can be captured. `sync-python.sh` is not enough for parser changes.
- **Atom references use slashes:** `A/45/OG`. `A45/OG` is a syntax error in Coot.
- **Three-letter words** are only read as residue names if they are standard or in a loaded model. So `chains containing HEM` errors on a model without haem. That is expected, not a bug.
- **Section ids are permanent.** Renaming one breaks links and splits the analytics history.
- **Pages are pre-rendered at build time** (`next build` with `output: "export"`). Code that reads `window`, `document` or the URL while a module loads or renders breaks the build or makes the server HTML differ from the browser's (a hydration error). Read the path with `usePathname()` and everything else in effects. The query string does not exist at build time, which is why `CommandsPage` reads `?version=` in an effect and the built page shows the Development list.
- **`src/pages` is reserved by Next.js** for its older Pages Router, so the page components live in `src/app/coot` beside their routes. Do not recreate a `src/pages` folder.
- **Links are plain `<a>` elements**, not `next/link`, so every page is a full page load as before. `eslint.config.mjs` turns off the rule that suggests `next/link`.
- **Old versions have different categories** (up to 21, with different names). `Contents.tsx` and `CommandReference.tsx` take the categories as props for this reason. Do not import `commandCategories` directly in new code that should follow the dropdown.
