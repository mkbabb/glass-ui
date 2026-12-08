"""sum-critics.py <critic json>...: the press-glide and hold scenes, per file, tree and cell group.

Press-glide (critic4): of the cells read, how many chose the pressed seat (`chose`), the most the run
moved under the held button (`movedDuringHold`), and how many ended with the chosen seat within
0.5 px of the middle (`endDelta`). Hold (critic3): of the cells with a cut seat, how many chose it
(`selected`), the most the run moved before the lift (`movedByUp`), and the chosen seats' end
offsets from the middle; under the end rule an end seat rests flush, off the middle. Run with
`python3 -I`.
"""

import json
import sys
from collections import defaultdict

for path in sys.argv[1:]:
    data = json.load(open(path))
    rows = defaultdict(list)
    for group, cells in data["cells"].items():
        for c in cells:
            rows[(c["tree"], group.split("|")[0])].append(c)
    print(path.rsplit("/", 1)[-1], data.get("engine"), data.get("version"))
    for (tree, group), cells in sorted(rows.items()):
        read = [c for c in cells if "na" not in c and "error" not in c]
        errors = [c for c in cells if "error" in c]
        if not read:
            print(f"  {tree:8} {group:24} n/a {len(cells)} ({cells[0].get('na') or cells[0].get('error')})")
            continue
        if "chose" in read[0]:
            chose = sum(1 for c in read if c["chose"])
            moved = max(abs(c.get("movedDuringHold") or 0) for c in read)
            mid = sum(1 for c in read if abs(c.get("endDelta") or 0) <= 0.5)
            print(f"  {tree:8} {group:24} chose {chose}/{len(read)}, moved under the button <= {moved}, ended in the middle {mid}/{len(read)}")
        else:
            sel = sum(1 for c in read if c.get("selected"))
            moved = max(abs(c.get("movedByUp") or 0) for c in read)
            ends = sorted({(c.get("pressed"), round(c.get("endDelta") or 0, 1)) for c in read})
            print(f"  {tree:8} {group:24} chose {sel}/{len(read)}, moved before the lift <= {moved}, (seat, end offset) {ends}")
        if errors:
            print(f"    errors {len(errors)}: {errors[0]['error'][:100]}")
