#!/usr/bin/env bash
# stack.sh: rebuilds the cure branch in trees/s1 as rel with each row's branch picked in order
# (wheel, armed, handover, offscrim); the one overlap, two lines added side by side in
# SheetContent's bindings, is kept whole. The tree ends on the cure, clean.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
g() { t "$T" -c user.name=lane -c user.email=lane@local "$@"; }
[ -z "$(g status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
g checkout -q -B cure rel
for b in wheel armed handover offscrim; do
  if ! g cherry-pick "$b" >/dev/null 2>&1; then
    python3 -I - "$T/src/components/sheet/SheetContent.vue" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
s2 = re.sub(r"<<<<<<< [^\n]*\n(.*?\n)=======\n(.*?\n)>>>>>>> [^\n]*\n", lambda m: m.group(1) + m.group(2), s, flags=re.S)
assert "<<<<<<<" not in s2 and s2 != s
open(p, "w").write(s2)
PY
    g add -A
    GIT_EDITOR=true g cherry-pick --continue >/dev/null
  fi
done
g log --oneline -5
g diff --stat rel cure | tail -1
