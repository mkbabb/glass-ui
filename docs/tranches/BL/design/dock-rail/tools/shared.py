"""shared.py <mine.patch> <other.patch>...: the files and the hunks this lane's patch shares
with each other patch: a hunk of mine whose old side (lines as they stand once the other patch
is in) overlaps or touches, within 3 lines, the new side of one of theirs. For a patch that is
not under mine (repin-leave's, the phone lane's) the files are the finding: none are shared."""
import re
import sys


def hunks(path, side="old"):
    out, cur = {}, None
    for line in open(path, encoding="utf-8", errors="replace"):
        m = re.match(r"^diff --git a/(\S+) b/", line)
        if m:
            cur = m.group(1)
            out.setdefault(cur, [])
            continue
        m = re.match(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)", line)
        if m and cur:
            a, n = (int(m.group(1)), int(m.group(2) or 1)) if side == "old" else (int(m.group(3)), int(m.group(4) or 1))
            out[cur].append((a, a + max(n, 1) - 1, m.group(5).strip()[:60]))
    return out


mine = hunks(sys.argv[1])
for other in sys.argv[2:]:
    theirs = hunks(other, "new")
    files = sorted(set(mine) & set(theirs))
    print(f"== shared with {other.split('/BL/')[-1]}: {len(files)} file(s)")
    for f in files:
        near = [(a, b) for a in mine[f] for b in theirs[f] if a[0] <= b[1] + 3 and b[0] <= a[1] + 3]
        print(f"  {f}: {len(mine[f])} of mine, {len(theirs[f])} of theirs, {len(near)} overlapping")
        for a, b in near:
            print(f"    mine {a[0]}-{a[1]} / theirs {b[0]}-{b[1]}  {a[2]!r}")
