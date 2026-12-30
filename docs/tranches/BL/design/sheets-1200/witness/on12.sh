#!/bin/bash
# on12.sh <branch>: lays the lane (overlay..<branch>) on release/12.0.0 (branch rel12, an archive of 5d01bf65a without docs), as branch on12.
# Both ends take that branch's sublayer first, `components.glass`, so git merges three ways between like and like.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; W=$S/trees/w; [ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ]; test -z "$(git -C "$W" status --porcelain)"
g() { git -C "$W" "$@"; }
layered() { # <ref> <branch>
    g checkout -q -B "$2" "$1"
    python3 - "$W" <<'PY'
import pathlib, re, sys
T = pathlib.Path(sys.argv[1])
for p in [*T.glob('src/**/*.css'), *T.glob('src/**/*.vue')]:
    if '/dock/' in str(p): continue
    s = p.read_text(); t = re.sub(r'@layer components( *\{)', r'@layer components.glass\1', s)
    if t != s: p.write_text(t)
PY
    g add -A; g commit -qm layered --allow-empty
}
layered overlay l-under; layered "$1" l-over
g branch -f l-pick "$(g commit-tree "l-over^{tree}" -p l-under -m "sheets-1200: the Sheet on native scroll")"
g checkout -q -B on12 rel12; g cherry-pick l-pick || true; g diff --name-only --diff-filter=U
