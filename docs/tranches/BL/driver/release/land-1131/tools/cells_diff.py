#!/usr/bin/env python3
"""cells_diff.py <engine>...: the largest difference between the WCAG lane's cure and the
head over every cell and reading both runs share (tools/cells_table.py's table, read from its
output), and the readings under their bar on the head. Prints one line per engine."""
import re
import subprocess
import sys
import pathlib

T = pathlib.Path(__file__).resolve().parent / "cells_table.py"
for engine in sys.argv[1:]:
    out = subprocess.run([sys.executable, str(T), engine], capture_output=True, text=True).stdout
    worst, n = (0.0, ""), 0
    for line in out.splitlines():
        if not line.startswith("| ") or "→" not in line:
            continue
        cols = [c.strip() for c in line.strip("|").split("|")]
        for c in cols:
            m = re.fullmatch(r"([\d.]+) → ([\d.]+)", c)
            if m:
                n += 1
                d = abs(float(m[1]) - float(m[2]))
                if d > worst[0]:
                    worst = (d, " | ".join(cols[:2]))
    cells = re.search(r"Cells: .*", out)
    print(f"{engine}: {n} paired readings; largest difference {worst[0]:.2f} ({worst[1]}); {cells[0] if cells else ''}")
