#!/usr/bin/env bash
# r1112.sh: MEASURE-10 part H8 (RU-186). release/11.1.2 exists (tip 7d760cd54, v11.1.2 at 0a1b23b31), so its own tests
# for RU-146's cures are read at its tip and run on the tenth's tree beside the cells. The dock unit files the branch has
# and the tenth's tree lacks are copied in from 7d760cd54, run with vitest (--maxWorkers=2), and removed; the tests both
# trees hold are diffed (any difference in form printed), and the release's form of the overlay file runs beside the
# tree's own under another name. The tree's src is checked clean after. Log: logs/m10-r1112.txt.
set -u; H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
L="$H/../logs/m10-r1112.txt"; REF=7d760cd5441553f46b6e227be7e5dde9fc4edc2a; M=/Users/mkbabb/Programming/glass-ui
D=tests/components/custom/dock
NEW="GlassDock.shadow-root-press.test.ts useDockSpring.frame-cap.test.ts GlassDock.persistent-hover.test.ts"
{
echo "== release/11.1.2 at $REF, $(date '+%F %T') (load $(sysctl -n vm.loadavg))"
for f in $NEW; do git -C "$M" show "$REF:$D/$f" > "$T/$D/$f"; done
# the release's form of the overlay file, beside the tree's own: its two #collapsed cases (hard cell 6's expand half)
git -C "$M" show "$REF:$D/GlassDock.collapse-closes-overlays.test.ts" > "$T/$D/GlassDock.collapse-closes-overlays.r1112.test.ts"
(cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- node_modules/.bin/vitest run $(for f in $NEW; do printf '%s ' "$D/$f"; done) "$D/GlassDock.collapse-closes-overlays.r1112.test.ts" --maxWorkers=2 --reporter=verbose 2>&1 | grep -E "✓|×|FAIL|Tests |Test Files|Error|expected|Cannot|not found" | head -80)
for f in $NEW GlassDock.collapse-closes-overlays.r1112.test.ts; do rm -f "$T/$D/$f"; done
echo "-- the tests both trees hold, in form (release/11.1.2 against the tenth's tree)"
for f in $D/GlassDock.collapse-closes-overlays.test.ts tests-visual/release-11-0-2.spec.ts tests-visual/release-10-1-3.spec.ts; do
  n=$(git -C "$M" show "$REF:$f" | diff - "$T/$f" | grep -c '^[<>]'); echo "$f: $n line(s) differ"
  git -C "$M" show "$REF:$f" | diff - "$T/$f" | head -40
done
python3 "$H/pm/clean.py" "$T"
echo "== done $(date '+%F %T')"
} > "$L" 2>&1
