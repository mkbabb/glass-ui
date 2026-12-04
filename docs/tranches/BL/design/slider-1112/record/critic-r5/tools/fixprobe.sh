#!/usr/bin/env bash
# fixprobe.sh: one candidate for the wrapper-capture tap, read only to test the cure's
# direction (not a lane patch). On the critic's 11.2.0 tree, branch `fixk` from `cure`:
# the tap's grab ends in the tap branch, where the tap commits. Then the unit set, the
# stream test, an app5 build as x20k, and the kf cell in Chromium. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r5
T=$D/trees/crit5-20
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
git -C "$T" checkout -q -B fixk cure
node - "$T/src/components/slider/Slider.vue" <<'JS'
const fs = require("fs"); const p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const a = `        if (target && !target.hasPointerCapture(event.pointerId) && own.value.join() !== before) {
            onRekaCommit([...own.value]);
        }
        return;`;
const b = `        if (target && !target.hasPointerCapture(event.pointerId)) {
            if (own.value.join() !== before) onRekaCommit([...own.value]);
            onLetGo(event);
        }
        return;`;
if (!s.includes(a)) { console.error("anchor not found"); process.exit(3); }
fs.writeFileSync(p, s.replace(a, b));
JS
git -C "$T" -c user.name=critic -c user.email=critic@localhost commit -q -am "critic r5: candidate, the tap's grab ends where the tap commits"
git -C "$T" diff cure fixk -- src > "$O/fixk.diff"
S=tests/components/ui/slider
cp "$O/tools/crit5.test.ts" "$T/$S/zz-crit5.test.ts"
cp "$D/record/critic-r4/tools/crit4-dock.test.ts" "$T/$S/zz-crit4-dock.test.ts"
cp "$D/record/critic-r4/tools/crit4-release.test.ts" "$T/$S/zz-crit4-release.test.ts"
( cd "$T" && npx vitest run --maxWorkers=2 --reporter=verbose $S tests/composables/dom/useDragVelocity.test.ts tests/components/dock > "$O/units-crit5-20-fixk.txt" 2>&1 ) || true
rm -f "$T/$S/zz-crit5.test.ts" "$T/$S/zz-crit4-dock.test.ts" "$T/$S/zz-crit4-release.test.ts"
echo "fixk units: $(grep -E '^ +Tests ' "$O/units-crit5-20-fixk.txt" | sed 's/^ *//')"
: > "$O/units-crit5-20-fixk-stream.txt"
for i in 1 2 3 4; do ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts 2>&1 | grep -E '^ +Tests ' ) >> "$O/units-crit5-20-fixk-stream.txt" || true; done
echo "fixk stream: $(grep -c 'passed (6)' "$O/units-crit5-20-fixk-stream.txt" | tr -d ' ')/4 with all six"
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty"; exit 4; }
"$O/tools/build.sh" "$T" app5 fixk:x20k
"$O/tools/build.sh" "$T" app4 fixk:x20d
"$O/tools/run.sh" chromium "$O/c-5fixk.json" x20k kf
PROBE=r4d "$O/tools/run.sh" chromium "$O/c-5fixk-r4d.json" x20d dock,grab
"$O/tools/run.sh" chromium "$O/c-5fixk-errs.json" x20d errs
git -C "$T" checkout -q cure
