#!/bin/bash
# layers.sh: the lane over names-1200, scroll-1200, corners-1200 and overlay-1200 (branch ahead2) with paths-1200's cascade:
# paths-1200's own edits to the two sheets this lane shares with it, and every other rule of glass's moved to components.glass.
# paths-1200's patch is cut from v11.4.0, where the names this lane is built on don't exist yet, so its tree can't hold the lane.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; W=$S/trees/w; P=$S/../paths-1200/cure.patch
[ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ]; test -z "$(git -C "$W" status --porcelain)"
trap 'git -C "$W" checkout -q -f master' EXIT
git -C "$W" checkout -q -B layers ahead2; ls -lT "$P" | awk '{print $6,$7,$8}'
for f in src/components/dialog/styles.css scripts/data/surface.json; do git -C "$W" apply --3way --include=$f "$P" 2>&1 | grep -E 'conflict|error' || true; done
python3 - "$W" <<'PY'
import pathlib, re, sys
T = pathlib.Path(sys.argv[1]); n = 0
for p in [*T.glob('src/**/*.css'), *T.glob('src/**/*.vue')]:
    s = p.read_text(); t = re.sub(r'@layer components(\s*\{)', r'@layer components.glass\1', s)
    t = re.sub(r'(@layer [^;{}]*?\b)components(\s*,[^;{}]*;)', r'\1components.glass\2', t)
    if t != s: p.write_text(t); n += 1
print(n, 'files in components.glass')
PY
git -C "$W" grep -nE '^@layer [^{]*;' -- src/styles | head -5
git -C "$W" add -A; git -C "$W" commit -qm layers; echo ok
