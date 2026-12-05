#!/usr/bin/env bash
# units2.sh: round 2's unit reads, run under guarded. (1) the cure's two run-mark files over the
# base source (copied into trees/b, then restored); (2) the cure: the dock suite and tests/styles;
# (3) mutant A, the cure without its third arm (a current element inside a declared seat), on the
# two run-mark files, then restored. Each restore is a git -C on a checked tree path.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
B=$L/trees/b; C=$L/trees/c
F1=tests/components/custom/dock/GlassDock.run-mark.test.ts
F2=tests/components/custom/dock/GlassDock.run-mark-pager.test.ts
M=src/components/dock/composables/useDockRunMark.ts
test -d "$B/.git" && test -d "$C/.git" || { echo "no trees"; exit 2; }
cp "$C/$F1" "$B/$F1" && cp "$C/$F2" "$B/$F2"
"$L/tools/unit.sh" b r2-unit-base-testonly "$F1" "$F2"
git -C "$B" checkout -- tests && git -C "$B" status --short
"$L/tools/unit.sh" c r2-unit-cure-dock-styles tests/components/custom/dock tests/styles
python3 - "$C/$M" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = ", :scope ${SEAT} ${CURRENT}`;"
assert s.count(old) == 1
open(p, "w").write(s.replace(old, "`;"))
PY
git -C "$C" diff > "$L/readings/r2-mutant-A.diff"
"$L/tools/unit.sh" c r2-unit-mutant-A "$F1" "$F2"
git -C "$C" checkout -- src && git -C "$C" status --short
