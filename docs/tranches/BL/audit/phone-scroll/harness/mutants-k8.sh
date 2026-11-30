#!/usr/bin/env bash
# mutants-k8.sh <tree>: round 8's floor mutants, each a light guarded run of
# sheet-motion.test.ts on a scratch copy of the cured tree (never the tree the pages are
# built in). Each mutant swaps SheetContent.vue for a mutated copy and puts the original
# back. Every mutant must fail at least one test:
#   m1 no-reset:  the reopen from 0 keeps the close's floor (the round-7 critic's note 5);
#   m2 at-once:   a lower rung set on the way in becomes the floor in one frame;
#   m3 raised:    a higher rung set on the way in becomes the floor in one frame;
#   m4 live-clear: the floor clears when the sheet reaches the live lowest rung, whatever
#                 the floor shows (the round-7 clearing rule).
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
L="$HERE/logs/k8"
G=~/.claude/guard/guarded
cd "$1"
F=src/components/sheet/SheetContent.vue
cp -p "$F" "$L/SheetContent.vue.keep"
vt() { $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-motion.test.ts; }
mutate() { # mutate <name> <old> <new>
    python3 -I - "$F" "$2" "$3" <<'EOF'
import sys
p, old, new = sys.argv[1:4]
s = open(p).read()
assert s.count(old) == 1, old
open(p, "w").write(s.replace(old, new))
EOF
    vt > "$L/mutant-$1.log" 2>&1
    echo "$1 rc=$? $(grep -E 'Tests ' "$L/mutant-$1.log" | tr -s ' ')"
    cp -p "$L/SheetContent.vue.keep" "$F"
}
mutate m1-no-reset "            if (t <= 1e-4) seatFloor(lowestRung.value);" "            if (t <= 1e-4) void 0;"
mutate m2-at-once "    if (!floorSpring) {
        const row" "    if (rung < edgeFloor.value) return void seatFloor(rung);
    if (!floorSpring) {
        const row"
mutate m3-raised "    if (rung >= (floorSpring?.target ?? edgeFloor.value)) return;" "    if (rung >= (floorSpring?.target ?? edgeFloor.value)) return void seatFloor(rung);"
mutate m4-live-clear "t >= Math.max(floor, rung) - 1e-3" "t >= rung - 1e-3"
cmp -s "$F" "$L/SheetContent.vue.keep" && rm "$L/SheetContent.vue.keep" && echo "restored"
