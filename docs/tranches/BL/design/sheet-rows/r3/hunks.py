# hunks.py <mine.patch> <other.patch>...: for each other patch, its hunks that share lines of a
# file with a hunk of mine, both read on the base's side (old line ranges, context included).
#   python3 -I r3/hunks.py r3/readings/mb-08.cand.patch ../surfaces-1112/r68.patch ...
import re
import sys


def hunks(path):
    out, f = {}, None
    for line in open(path, encoding="utf-8"):
        if line.startswith("+++ "):
            f = line[6:].strip() if line.startswith("+++ b/") else None
        elif line.startswith("--- "):
            pass
        elif line.startswith("@@") and f:
            m = re.match(r"@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)", line)
            a, n = int(m.group(1)), int(m.group(2) or 1)
            out.setdefault(f, []).append((a, a + max(n, 1) - 1, m.group(5).strip()[:60]))
    return out


mine = hunks(sys.argv[1])
for other in sys.argv[2:]:
    theirs = hunks(other)
    shared = []
    for f, hs in theirs.items():
        for a, b, label in hs:
            for c, d, _ in mine.get(f, []):
                if a <= d and c <= b:
                    shared.append(f"{f.split('/')[-1]} {a}-{b} (mine {c}-{d}) {label}")
                    break
    files = sorted(set(theirs) & set(mine))
    print(f"{other.split('/')[-1]}: files shared {[x.split('/')[-1] for x in files] or 'none'}; hunks that meet mine: {len(shared)}")
    for s in shared:
        print("   ", s)
