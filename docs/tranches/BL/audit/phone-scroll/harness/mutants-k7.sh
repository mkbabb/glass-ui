#!/usr/bin/env bash
# mutants-k7.sh: round 7's focused unit runs and mutation checks, each a light guarded
# run. Each mutation swaps one source file for a mutant and puts the original back with
# its own time (cp -p), so the tree's demo build stays newer than its sources.
#   cure:  the edge floor held at the lowest rung (sheet-motion.test.ts must fail);
#   slide: the sixth round's release (a refusal read one tick after asking) and the close
#          with no peak (sheet-travel.test.ts must fail).
set -u
cd "$(dirname "$0")"
L="$PWD/logs/k7"
G=~/.claude/guard/guarded
T="$(cd .. && pwd)/trees"
vt() { $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@"; }

cd "$T/k7-cure"
vt tests/components/sheet tests/components/_shared/root-scroll-lock.test.ts tests/components/_shared/overlay-outside.test.ts tests/composables/motion/exit-clock.test.ts tests/components/dialog > "$L/vitest-k7-cure-sheet.log" 2>&1; echo "cure sheet rc=$?"
vt tests/components/sheet/sheet-motion.test.ts tests/components/sheet/sheet-reach.test.ts > "$L/vitest-k7-cure-motion.log" 2>&1; echo "cure motion rc=$?"
F=src/components/sheet/SheetContent.vue
cp -p "$F" ../SheetContent.vue.keep
sed -i '' 's/const edgeFloor = computed(() => (edgeFloorAt.value < 0 ? lowestRung.value : edgeFloorAt.value));/const edgeFloor = computed(() => lowestRung.value);/' "$F"
grep -q "computed(() => lowestRung.value)" "$F" && echo "mutant in: edge floor at the lowest rung"
vt tests/components/sheet/sheet-motion.test.ts > "$L/mutant-edge-always.log" 2>&1; echo "edge-always rc=$?"
cp -p ../SheetContent.vue.keep "$F" && rm ../SheetContent.vue.keep

cd "$T/k7-slide"
vt tests/components/sheet tests/components/dialog tests/composables/motion/exit-clock.test.ts > "$L/vitest-k7-slide-sheet.log" 2>&1; echo "slide sheet rc=$?"
for i in 1 2 3; do vt tests/components/sheet/sheet-travel.test.ts > "$L/vitest-slide-travel-$i.log" 2>&1; echo "slide travel $i rc=$?"; done
U=src/components/sheet/detents/use.ts
cp -p "$U" ../use.ts.keep
python3 -I - <<'EOF'
p='src/components/sheet/detents/use.ts'
s=open(p).read()
old='''        seatSpring("rung", t.value, velocity);
        if (target === 0) {
            // A release toward the edge asks the host to close and leaves the box where the
            // finger left it, its spring seated at the finger's speed: the close the host's
            // answer starts, whenever it comes, leaves at that speed, and a rung the host
            // writes instead settles from there with it.
            requestClose();
            return;
        }
        settle(target, "rung");'''
new='''        seatSpring("rung", t.value, velocity);
        if (target === 0) {
            const fling = velocity;
            requestClose();
            void nextTick(() => {
                if (!open.value || dragging.value) return;
                seatSpring("rung", t.value, fling);
                settle(seatedRung(), "rung");
            });
            return;
        }
        settle(target, "rung");'''
assert s.count(old)==1
open(p,'w').write(s.replace(old,new))
print("mutant in: the sixth round's release")
EOF
vt tests/components/sheet/sheet-travel.test.ts > "$L/mutant-slide-r6release.log" 2>&1; echo "r6 release rc=$?"
cp -p ../use.ts.keep "$U"
sed -i '' 's/const at = Math.min(1, Math.max(now ? (held.value ?? 0) : value, peak));/const at = Math.min(1, now ? (held.value ?? 0) : value) + 0 * peak;/' "$U"
grep -q "+ 0 \* peak" "$U" && echo "mutant in: no peak"
for i in 1 2 3; do vt tests/components/sheet/sheet-travel.test.ts > "$L/mutant-slide-nopeak-$i.log" 2>&1; echo "no peak $i rc=$?"; done
cp -p ../use.ts.keep "$U" && rm ../use.ts.keep
cmp -s "$U" <(cd .. && cat k7-slide/"$U") && echo "use.ts restored"
