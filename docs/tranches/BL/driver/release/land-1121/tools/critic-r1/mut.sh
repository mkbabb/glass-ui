#!/bin/bash
# mut.sh: two mutations on the head, each read by its witness file, then put back.
#  M1 GlassDock.vue lines 834 and 850: the two trailing persistent regions lose @keydown (N27's bindings)
#  M2 useDragMorph.ts: the reflow guard `nearestValue(base) !== startValue` taken out (0010's three lines)
set -euo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
T=$LR/trees/critic-r1; R=$LR/readings/critic-r1; G=$HOME/.claude/guard/guarded
test -d "$T/src" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ]
cd "$T"
F1=src/components/dock/GlassDock.vue
sed -i '' -e '834s/^\( *\)@keydown="onFullKeydown"$/\1data-m1=""/' -e '850s/^\( *\)@keydown="onFullKeydown"$/\1data-m1=""/' $F1
echo "M1 diff lines: $(git -C "$T" diff --numstat -- $F1)"
set +e; $G --light --timeout 10 -- npx vitest run tests/components/custom/dock/GlassDock.linger.test.ts > "$R/mut-m1.log" 2>&1; echo "M1 rc=$?"; set -e
git -C "$T" checkout cand -- $F1
F2=src/composables/motion/morph/useDragMorph.ts
python3 - "$F2" <<'PY'
import sys
p=sys.argv[1]; s=open(p).read()
old="                spring &&\n                nearestValue(base) !== startValue\n"
assert old in s
s=s.replace(old,"                spring\n")
open(p,'w').write(s)
PY
echo "M2 diff lines: $(git -C "$T" diff --numstat -- $F2)"
set +e; $G --light --timeout 10 -- npx vitest run tests/composables/motion/useDragMorph.reflow.test.ts tests/composables/motion/useDragMorph.seat.test.ts > "$R/mut-m2.log" 2>&1; echo "M2 rc=$?"; set -e
git -C "$T" checkout cand -- $F2
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] && echo restored
