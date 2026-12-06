#!/usr/bin/env bash
# stack.sh: branch `three` = rel + wheel, armed, offscrim; branch `cure` = three + handover. Each
# row goes in as its diff from rel, by a three-way apply; where two rows add lines side by side
# (the wheel and the hand-over in SheetContent's attribute object) both are kept. Ends on rel.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2/lib.sh
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
put() {
  local b=$1
  if ! t "$T" diff --no-color rel "$b" -- src tests | t "$T" apply --3way --whitespace=nowarn - 2>/dev/null; then
    for f in $(t "$T" diff --name-only --diff-filter=U); do
      python3 -I - "$T/$f" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
s2 = re.sub(r"<<<<<<< [^\n]*\n(.*?\n)=======\n(.*?\n)>>>>>>> [^\n]*\n", lambda m: m.group(1) + m.group(2), s, flags=re.S)
assert "<<<<<<<" not in s2 and s2 != s
open(p, "w").write(s2)
PY
      echo "kept both sides in $f for $b"
    done
  fi
  t "$T" add -A src tests
  t "$T" commit -q -m "$b"
}
t "$T" checkout -q -B three rel
for b in wheel armed offscrim; do put "$b"; done
echo "three $(t "$T" rev-parse --short=12 'three^{tree}')"
t "$T" checkout -q -B cure three
put handover
echo "cure $(t "$T" rev-parse --short=12 'cure^{tree}')"
t "$T" diff --stat rel cure | tail -1
t "$T" checkout -q rel
t "$T" status --short | head -3
