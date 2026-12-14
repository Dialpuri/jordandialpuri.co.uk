"""Refresh the Coot command data from a Coot checkout.

    python3 scripts/sync-coot-commands.py [path/to/coot]

The command list comes from Coot's own registry (python/coot_commands), the
same source as the in-app `help` and doc/command-reference.md, so the page
can't drift from what Coot accepts. Defaults to ../coot-master.

Writes:
  src/data/coot/commands.json           the commands in the checkout as it is now,
                                        shown on the site as "Development"
  src/data/coot/versions/<release>.json each Coot release that has the command
                                        terminal (Release-* tags, 1.3.2 onwards)
  src/data/coot/versions/index.json     the development commit and the releases,
                                        newest first

Releases come from the checkout's local tags, so run `git fetch --tags origin`
in Coot first to pick up a new one. They are exported from `git archive`
copies, so the checkout itself is never switched or modified.
"""

import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.dont_write_bytecode = True

site = Path(__file__).resolve().parent.parent
data = site / "src" / "data" / "coot"


def slugify(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def export(python_dir):
    """The command list from the registry under python_dir, as JSON-ready data."""
    sys.path.insert(0, str(python_dir))
    from coot_commands import docs

    slug = getattr(docs, "slug", slugify)
    return [
        {
            "name": category,
            "id": slug(category),
            "commands": [
                {
                    "name": cmd.name,
                    "summary": cmd.help_text or "",
                    "examples": list(getattr(cmd, "examples", None) or []) or [cmd.name],
                    "notes": getattr(cmd, "notes", None) or "",
                }
                for cmd in commands
            ],
        }
        for category, commands in docs.commands_by_category().items()
    ]


def export_in_subprocess(python_dir):
    # A fresh interpreter per version, so one commit's modules never leak into another's.
    result = subprocess.run(
        [sys.executable, "-I", __file__, "--export", str(python_dir)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


def git(coot, *args):
    return subprocess.run(["git", "-C", str(coot), *args],
                          capture_output=True, text=True, check=True).stdout


def releases(coot):
    """Every tagged Coot release that has the command registry, newest first."""
    tags = []
    for line in git(coot, "tag", "--list", "Release-*", "--format=%(refname:short) %(creatordate:short)").splitlines():
        tag, date = line.split(" ")
        match = re.fullmatch(r"Release-(\d+(?:\.\d+)*)", tag)
        if match:
            tags.append((tuple(int(n) for n in match.group(1).split(".")), match.group(1), tag, date))
    found = []
    for _, version, tag, date in sorted(tags, reverse=True):
        has_registry = subprocess.run(["git", "-C", str(coot), "cat-file", "-e", f"{tag}:python/coot_commands/registry.py"],
                                      capture_output=True).returncode == 0
        if not has_registry:
            continue
        with tempfile.TemporaryDirectory() as tmp:
            archive = subprocess.run(["git", "-C", str(coot), "archive", tag, "python/coot_commands"],
                                     capture_output=True, check=True).stdout
            subprocess.run(["tar", "-x", "-C", tmp], input=archive, check=True)
            try:
                categories = export_in_subprocess(Path(tmp) / "python")
            except subprocess.CalledProcessError:
                print(f"  skipped {tag}: its registry could not be exported")
                continue
        found.append({
            "id": version,
            "date": date,
            "count": sum(len(c["commands"]) for c in categories),
            "categories": categories,
        })
    return found


def write_json(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n")


def main():
    coot = Path(sys.argv[1] if len(sys.argv) > 1 else site.parent / "coot-master").resolve()

    latest = export_in_subprocess(coot / "python")
    write_json(data / "commands.json", latest)
    total = sum(len(c["commands"]) for c in latest)
    print(f"Wrote {total} commands in {len(latest)} categories to src/data/coot/commands.json")

    versions_dir = data / "versions"
    versions_dir.mkdir(parents=True, exist_ok=True)
    for stale in versions_dir.glob("*.json"):
        stale.unlink()
    versions = releases(coot)
    for version in versions:
        write_json(versions_dir / f"{version['id']}.json", version["categories"])
    head = git(coot, "log", "-1", "--format=%H %cs %s").strip().split(" ", 2)
    modified = bool(git(coot, "status", "--porcelain", "--", "python/coot_commands").strip())
    write_json(versions_dir / "index.json", {
        "development": {"commit": head[0][:7], "date": head[1], "subject": head[2],
                        "count": total, "modified": modified},
        "releases": [{k: v for k, v in version.items() if k != "categories"} for version in versions],
    })
    names = ", ".join(v["id"] for v in versions) or "none"
    print(f"Wrote {len(versions)} releases to src/data/coot/versions/ ({names})")


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--export":
        json.dump(export(Path(sys.argv[2])), sys.stdout, ensure_ascii=False)
    else:
        main()
