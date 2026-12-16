#!/usr/bin/env python3
"""bytes.py <from-ref> <to-ref>: the raw and gzip bytes (level 9) of every shipped source
file (src/, CSS, Vue and TS, tests and READMEs left out) that differs between two refs of
the lane's tree, and the totals. Reads the blobs with git show; builds nothing."""
import gzip, subprocess, sys
T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/trees/t"
a, b = sys.argv[1], sys.argv[2]
names = subprocess.run(["git", "-C", T, "diff", "--name-only", a, b], capture_output=True, text=True, check=True).stdout.split()
def blob(ref, path):
    r = subprocess.run(["git", "-C", T, "show", f"{ref}:{path}"], capture_output=True)
    return r.stdout if r.returncode == 0 else b""
rows = []
tot = [0, 0, 0, 0]
for n in names:
    if not n.startswith("src/") or not n.endswith((".css", ".vue", ".ts")):
        continue
    x, y = blob(a, n), blob(b, n)
    gx, gy = len(gzip.compress(x, 9)), len(gzip.compress(y, 9))
    rows.append((n, len(x), len(y), gx, gy))
    for i, v in enumerate((len(x), len(y), gx, gy)):
        tot[i] += v
print(f"| file | raw {a} | raw {b} | Δ raw | gzip {a} | gzip {b} | Δ gzip |\n|---|---|---|---|---|---|---|")
for n, x, y, gx, gy in rows:
    print(f"| `{n}` | {x} | {y} | {y - x:+d} | {gx} | {gy} | {gy - gx:+d} |")
print(f"| **total, {len(rows)} files** | {tot[0]} | {tot[1]} | {tot[1] - tot[0]:+d} | {tot[2]} | {tot[3]} | {tot[3] - tot[2]:+d} |")
