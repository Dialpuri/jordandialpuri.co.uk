"""Refresh src/data/coot/commands.json from a Coot checkout.

    python3 scripts/sync-coot-commands.py [path/to/coot]

The command list comes from Coot's own registry (python/coot_commands), the
same source as the in-app `help` and doc/command-reference.md, so the page
can't drift from what Coot accepts. Defaults to ../coot-master.
"""

import json
import sys
sys.dont_write_bytecode = True
from pathlib import Path

site = Path(__file__).resolve().parent.parent
coot = Path(sys.argv[1] if len(sys.argv) > 1 else site.parent / "coot-master").resolve()
sys.path.insert(0, str(coot / "python"))

from coot_commands.docs import commands_by_category, slug  # noqa: E402

categories = [
    {
        "name": category,
        "id": slug(category),
        "commands": [
            {
                "name": cmd.name,
                "summary": cmd.help_text,
                "examples": list(cmd.examples) or [cmd.name],
                "notes": cmd.notes or "",
            }
            for cmd in commands
        ],
    }
    for category, commands in commands_by_category().items()
]

out = site / "src" / "data" / "coot" / "commands.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(categories, indent=2, ensure_ascii=False) + "\n")
total = sum(len(c["commands"]) for c in categories)
print(f"Wrote {total} commands in {len(categories)} categories to {out.relative_to(site)}")
