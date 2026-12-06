#!/usr/bin/env bash
# mutate.sh <name> <python-replace-old> <python-replace-new>: take one line out of trees/k4's
# useDockState.ts, run the rule file to readings/critic-r4/mut-<name>.log, and restore the file
# with git -C on the tree's absolute path. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees/k4
F=$T/src/components/dock/composables/useDockState.ts
test -f "$F"
python3 -I -c 'import sys; p,o,n=sys.argv[1:4]; s=open(p).read(); assert s.count(o)==1, o; open(p,"w").write(s.replace(o,n))' "$F" "$2" "$3"
bash $L/tools/critic-r4/units.sh "$T" "$L/readings/critic-r4/mut-$1.log" rule || true
git -C "$T" checkout -- src/components/dock/composables/useDockState.ts
git -C "$T" diff --quiet && echo "restored k4"
