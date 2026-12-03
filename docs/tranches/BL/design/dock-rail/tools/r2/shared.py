"""shared.py <mine.patch> <other.patch>...: the files and hunks this lane's patch shares with
each other patch, both cut over the same base: a hunk of mine whose base-side lines overlap or
lie within 3 lines of one of theirs."""
import re
import sys


def hunks(path):
    out, cur = {}, None
    for line in open(path, encoding="utf-8", errors="replace"):
        m = re.match(r"^diff --git a/(\S+) b/", line)
        if m:
            cur = m.group(1)
            out.setdefault(cur, [])
            continue
        m = re.match(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)", line)
        if m and cur:
            a, n = int(m.group(1)), int(m.group(2) or 1)
            out[cur].append((a, a + max(n, 1) - 1, m.group(5).strip()[:50]))
    return out


mine = hunks(sys.argv[1])
for other in sys.argv[2:]:
    theirs = hunks(other)
    files = sorted(set(mine) & set(theirs))
    print(f"== {other.split('/BL/')[-1]}: {len(files)} shared file(s)")
    for f in files:
        near = [(a, b) for a in mine[f] for b in theirs[f] if a[0] <= b[1] + 3 and b[0] <= a[1] + 3]
        print(f"  {f}: {len(mine[f])} hunks of mine, {len(theirs[f])} of theirs, {len(near)} within 3 lines")
        for a, b in near:
            print(f"    mine {a[0]}-{a[1]} / theirs {b[0]}-{b[1]}  {a[2]!r}")
