# surfaces-compare.py <project>: the surfaces lane's six specs on the assembled head against the lane's last cure
# runs of the same specs (round 2's s1, c1 and r2; the round-2 critic's c2), and, since row 225 leaves 11.2.1,
# round 3's r3 and the round-3 critic's c3 as their base read them (trees base3 and critic3-base: release/11.2.0's
# head with none of the lane's rows; r3 and c3 read row 225's files only): the cells that fail on the head and
# on that reference, by spec and title, and the counts.
import re, sys
p = sys.argv[1]
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/readings/"
H = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/readings/surfaces/"
def fails(path):
    s = open(path).read()
    m = re.search(r"\n\s+\d+ failed\n(.*?)\n\s+\d+ passed", s, re.S)
    out = set()
    if m:
        for line in m.group(1).splitlines():
            t = re.search(r"surfaces1121/(\w+)\.spec\.ts:\d+:\d+ › (.*?)\s*$", line)
            if t: out.add((t.group(1), t.group(2)))
    counts = {k: int(n) for n, k in re.findall(r"\n\s+(\d+) (passed|failed|flaky|skipped)", s)}
    return out, counts
lane = set()
for f, specs in ((f"r2/r2-{p}.log", ("s1", "c1", "r2")), (f"critic-r2/critic2-cure-{p}.log", ("c2",)), (f"r3/base3-{p}.log", ("r3",)), (f"critic-r3/critic3-base-{p}.log", ("c3",))):
    fl, _ = fails(L + f)
    lane |= {x for x in fl if x[0] in specs}
head, counts = fails(H + f"{p}.log")
print(f"{p}: head {counts}; the lane's reference fails {len(lane)} of these specs' cells")
for x in sorted(head - lane): print(f"  fails on the head only: {x[0]} › {x[1]}")
for x in sorted(lane - head): print(f"  fails on the reference only: {x[0]} › {x[1]}")
for x in sorted(head & lane): print(f"  fails on both: {x[0]} › {x[1]}")
