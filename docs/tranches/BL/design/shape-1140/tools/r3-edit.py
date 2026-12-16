#!/usr/bin/env python3
"""r3-edit.py: round 3's source edits, applied in the lane's tree (trees/t) at the row they
belong to while r3-rebuild.sh replays stack..cure onto branch cure3.

  r3-edit.py apply <step>           apply one step's edits to the working tree
  r3-edit.py resolve <commit> <s,..> a cherry-pick of <commit> stopped on a conflict: each
                                     conflicted file is taken as <commit> wrote it and the
                                     done steps' edits are applied to it again, then added

Steps:
  r6     radius.css says what the pill line does
  r2     the menu row's corner bounded by the relay (utilities/base.css), the Command
         publishing its corner and pad to the relay (command/styles.css), and the Chip's
         README and shape comment saying what `pill` keeps
  r21    the README's opaque paragraph says a dock is left out
  r26    the README's under-shadow row says what draws them now
  canon  DESIGN.md: the menu row in the control row; what the pill line does; the section id
         off the concentric line
Each edit asserts its old text occurs exactly once."""
import subprocess
import sys
from pathlib import Path

T = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/trees/t")

EDITS = [
    ("r2", "src/styles/utilities/base.css",
     """        /* A row is pressed like a control, so it reads the control role, and stays less
           round than the menu plate around it; the Select's options read their plate's
           corner less the viewport's inset (glass/overlay-plate.css), the same 6 px. */
        border-radius: var(--radius-control);
""",
     """        /* A row is pressed like a control, so it reads the control role, bounded by the
           relay (theme/radius.css): never rounder than the plate that holds it less that
           plate's pad, so a theme that rounds its controls cannot round a row past its
           menu. In a menu (10 px, a 12 px pad) that is the 4 px floor; with no plate it is
           the control corner. The Select's options read their plate's corner less the
           viewport's inset (glass/overlay-plate.css). */
        border-radius: min(
            var(--radius-control),
            max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))
        );
"""),
    ("r2", "src/components/command/styles.css",
     """        border-radius: var(--radius-card);
        color: var(--popover-foreground);
    }
""",
     """        border-radius: var(--radius-card);
        color: var(--popover-foreground);
        /* It publishes that corner and its list's pad to the relay, so a row inside it
           stays concentric with it, as a row in a menu does. */
        --radius-ctx: var(--radius-card);
        --radius-inset: var(--overlay-pad);
    }
"""),
    ("r2", "src/components/chip/README.md",
     "(`--radius-control`); `pill` keeps round ends (`--radius-pill`); `icon` is a square\n  box sized to its glyph, on the control corner; `cell` is a column chip on the card\n  corner (`--radius-card`).",
     "(`--radius-control`); `pill` keeps `--radius-pill`, 16 px, round ends up to 32 px\n  tall; `icon` is a square box sized to its glyph, on the control corner; `cell` is a\n  column chip on the card corner (`--radius-card`)."),
    ("r2", "src/styles/glass/glass-chip.css",
     "`pill` names round ends and keeps them; `cell` reads the card corner; `icon` is a\n       square box on the control corner. */",
     "`pill` keeps the pill rung, 16 px, round ends up to 32 px tall; `cell` reads the\n       card corner; `icon` is a square box on the control corner. */"),
    ("r21", "README.md",
     "turns every glass surface solid, with no backdrop blur and no under-shadow, through the rules a reader's reduced-transparency setting uses.",
     "turns every glass surface outside a dock solid, with no backdrop blur and no under-shadow, through the rules a reader's reduced-transparency setting uses; the deep rung and the veil, which that setting leaves a zero-radius blur, lose their backdrop filter too. A GlassDock's plate is left as it is until the dock redesign."),
    ("r26", "README.md",
     "| `--glass-under-shadow-quiet`, `--glass-under-shadow-default`, `--glass-under-shadow-vivid` | the soft cast under a glass surface |",
     "| `--glass-under-shadow-quiet`, `--glass-under-shadow-default`, `--glass-under-shadow-vivid` | the soft cast under the liquid fill; a glass tier's shadow is its `--glass-shadow-<tier>` |"),
    ("canon", "DESIGN.md",
     "`.glass-capsule`, `.input-pill` |",
     "`.glass-capsule`, `.input-pill`; a menu row, bounded by the relay so it never rounds past its plate (4 px in a menu) |"),
    ("r6", "src/styles/theme/radius.css",
     """   except a value named for the round shape. A site that wants the stadium back on
   its controls sets `--radius-control: var(--radius-pill)` at its root.
""",
     """   except a value named for the round shape. `--radius-control: var(--radius-pill)`
   at a root rounds every control to 16 px: a full pill up to 32 px tall, a rounded
   rectangle on a taller control, so the 40 px Button gets 16 px corners, not a
   stadium. A menu row stays within its plate (utilities/base.css).
"""),
    ("canon", "DESIGN.md",
     """A site that wants the stadium back on its controls sets `--radius-control: var(--radius-pill)`
at its root.""",
     """A site that wants rounder controls sets `--radius-control: var(--radius-pill)` at its root:
every control rounds to 16 px, a full pill up to 32 px tall and a rounded rectangle on a taller
one (the 40 px Button, a 44 px touch Button), and a menu row stays within its plate."""),
    ("canon", "DESIGN.md",
     "**φ-derivation + the concentric rule (§L6).**",
     "**φ-derivation + the concentric rule.**"),
]


def git(*a):
    return subprocess.run(["git", "-C", str(T), *a], capture_output=True, text=True, check=True).stdout


mode = sys.argv[1]
if mode == "apply":
    step = sys.argv[2]
    todo = [e for e in EDITS if e[0] == step]
    assert todo, f"unknown step {step}"
    for _, rel, old, new in todo:
        p = T / rel
        s = p.read_text()
        n = s.count(old)
        assert n == 1, (rel, n, old[:80])
        p.write_text(s.replace(old, new))
        print(f"{step}: edited {rel}")
elif mode == "resolve":
    commit, done = sys.argv[2], sys.argv[3].split(",")
    for rel in git("diff", "--name-only", "--diff-filter=U").split():
        s = git("show", f"{commit}:{rel}")
        for step, r, old, new in EDITS:
            if step in done and r == rel and s.count(old) == 1:
                s = s.replace(old, new)
                print(f"resolve {commit[:7]}: {rel} keeps {step}")
        (T / rel).write_text(s)
        git("add", rel)
else:
    sys.exit(f"unknown mode {mode}")
