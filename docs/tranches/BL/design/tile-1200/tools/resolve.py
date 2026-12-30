#!/usr/bin/env python3
"""resolve.py <tree>: this lane's six conflicts on the three lanes ahead, each settled the same way every time.
Theirs is this lane's side, except: the well's name (material-1200) and the press steps (restraint-1200), which are kept and keyed on the item's ARIA."""
import re, sys
from pathlib import Path
T = Path(sys.argv[1]); M = re.compile(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", re.S)
ON, OFF = ':is([aria-checked="true"], [aria-pressed="true"])', ':is([aria-checked="false"], [aria-pressed="false"])'
def file(p, f, *subs):
    q = T / p; s = M.sub(f, q.read_text())
    for a, b in subs:
        assert s.count(a) >= 1, (p, a); s = s.replace(a, b)
    assert "<<<<<<<" not in s; q.write_text(s)
mine = lambda m: m[2]
file("src/components/card/styles.css", mine)
file("src/components/chip/README.md", lambda m: m[2] + "\n" + m[1].split("\n\n", 1)[1])
file("src/components/toggle-group/styles.css", mine, ("var(--control-surface-bg, var(--input-on-glass))", "var(--control-surface-bg, var(--glass-well))"),
     ('.toggle-group__item[data-state="off"]:is(:active, [data-press])', f".toggle-group__item{OFF}:is(:active, [data-press])"), ('.toggle-group__item[data-state="on"]:is(:active, [data-press])', f".toggle-group__item{ON}:is(:active, [data-press])"))
file("src/styles/glass/control-surfaces.css", lambda m: m[1].split("    .toggle-group__item[data-shape")[0].replace("--_tile-tone", "--_item-tone"))
file("tests/components/ui/toggle-group/ToggleGroup.test.ts", mine, ("var(--control-surface-bg, var(--input-on-glass)), var(--_item-tone)", "var(--control-surface-bg, var(--glass-well)), var(--_item-tone)"))
file("tests/styles/material-bound.test.ts", lambda m: m[2].replace("const step", "const hoverStep"),
     ('const plate = over(rgb(read(colours, "--card")), bound(glass), [0, 0, 0]);', 'const plate = over(rgb(read(colours, "--card")), bound, [0, 0, 0]);'),
     ("// A rung is arithmetic resolved where it is declared, so a `.dark` element below the light arm\n// declares the sums again.", "// A plate colour takes the card of the scope that declares it, so a `.dark` element below the\n// light arm declares each again."),
     ('const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);', 'const plate = over(rgb(read(dark, "--card")), bound, [1, 1, 1]);'))
