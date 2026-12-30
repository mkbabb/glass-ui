#!/usr/bin/env python3
"""texts.py: CHANGELOG-12.0.0.md and MIGRATION-12.0.0.md, this lane's own sections read out of trees/t"""
import re
from pathlib import Path
L = Path(__file__).resolve().parent.parent; T = L / "trees/t"
def part(s, h): return re.search(rf"^### {re.escape(h)}\n.*?(?=^###? |\Z)", s, re.M | re.S)[0].strip() + "\n"
H = "Options, tiles and strips"
c = (T / "CHANGELOG.md").read_text(); (L / "CHANGELOG-12.0.0.md").write_text("## 12.0.0\n\n" + part(c, H))
m = (T / "MIGRATION.md").read_text(); a, b = m.index('- **`shape="cell"` is removed from `Chip`**'), m.index("- **`--glass-fill-tinted` is declared")
(L / "MIGRATION-12.0.0.md").write_text("## 12.0.0\n\n" + part(m, H) + "\n### Chip\n\n" + m[a:b].strip() + "\n")
