#!/bin/bash
# consumers.sh: each consumer's glass, keyframes.js and value.js ranges on origin/master,
# read with git show only (no checkout).
set -uo pipefail
P=/Users/mkbabb/Programming
for r in sci-report value.js keyframes.js fourier daraksha gaggle hassio-config; do
  d=$P/$r
  [ -d "$d/.git" ] || { echo "$r: no repo at $d"; continue; }
  for f in package.json web/package.json frontend/package.json app/package.json; do
    s=$(git -C "$d" show "origin/master:$f" 2>/dev/null) || continue
    echo "$r/$f @ $(git -C "$d" rev-parse --short origin/master): $(printf '%s' "$s" | python3 -I -c '
import json,sys
d=json.load(sys.stdin)
out=[]
for sec in ("dependencies","devDependencies","peerDependencies"):
    for k,v in (d.get(sec) or {}).items():
        if k.startswith("@mkbabb/"): out.append(f"{sec[:4]}:{k}={v}")
print(" ".join(out))')"
  done
done
