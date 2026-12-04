#!/usr/bin/env bash
# fix-127a-types.sh: re-lays row-127a and row-127d-test on trees/r4next with 127a's test
# typed for the tests config (`prev` holds a frame's colour, a number[]). Every git
# command names the tree's own root, checked first.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/r4next
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
c127c=$(git -C "$T" log --format=%H --grep='^row-127c$' -1)
[ -n "$c127c" ]
git -C "$T" reset -q --hard "$c127c"
git -C "$T" clean -q -fd -e node_modules -e .rel-vite.config.ts
c() { git -C "$T" -c user.email=seat@local -c user.name=seat commit -q -m "$1"; }
git -C "$T" apply --index "$D/row-127a.patch"
F=$T/tests/components/custom/blob/blob-palette-ease.test.ts
n=$(grep -c '^    let prev = start;$' "$F")
[ "$n" = 1 ] || { echo "unexpected count $n" >&2; exit 9; }
python3 - "$F" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
a = "    let prev = start;\n    for (let i = 24; i > 0; i--) {"
assert s.count(a) == 1
s = s.replace(a, "    let prev: number[] = start;\n    for (let i = 24; i > 0; i--) {")
open(p, "w").write(s)
PY
git -C "$T" add "$F"
c row-127a
git -C "$T" apply --index "$D/row-127d-test.patch"
c row-127d-test
git -C "$T" log --oneline
