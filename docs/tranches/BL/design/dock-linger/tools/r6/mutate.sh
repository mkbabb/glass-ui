#!/usr/bin/env bash
# mutate.sh <name> <python-replace-old> <python-replace-new>: round 6, as round 5, on trees/r6:
# take one token or line out of useDockState.ts, run the rule file to readings/r6/mut-<name>.log,
# and restore the file with git -C on the tree's absolute path, checked to be its own root.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees/r6
F=$T/src/components/dock/composables/useDockState.ts
test -f "$F"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
python3 -I -c 'import sys; p,o,n=sys.argv[1:4]; s=open(p).read(); assert s.count(o)==1, o; open(p,"w").write(s.replace(o,n))' "$F" "$2" "$3"
bash $L/tools/r6/units.sh "$T" "$L/readings/r6/mut-$1.log" rule || true
git -C "$T" checkout -- src/components/dock/composables/useDockState.ts
git -C "$T" diff --quiet src/components/dock/composables/useDockState.ts HEAD 2>/dev/null || true
echo "restored r6: $(git -C "$T" diff --stat -- src/components/dock/composables/useDockState.ts | tail -1)"
