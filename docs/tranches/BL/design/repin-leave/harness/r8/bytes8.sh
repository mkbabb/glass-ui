#!/usr/bin/env bash
# bytes8.sh (repin-leave round 8): the heads cut since round 7, 11.1.4 (dc0b47007) and
# 11.2.0-rc.3 (d515ec44b), each archived into trees/r8-<name> (harness/r7/mk-tree.sh) and its
# library built (vite build, dist/) before and after the landing form, which is applied with
# git apply in the tree (git -C, no fuzz) and committed. The base build is kept as a package
# (package.json and dist) in trees/r8-<name>-pkg. Then tools/bytes.py and the eager-closure
# reader over each pair; daraksha (origin/master 2ae018b, trees/r7-daraksha) on all four
# through its own check-budget.mjs; keyframes' embed (kf62g 4519dce8, trees/r7-kf) on all four,
# read by harness/r7/probe-embed.mjs (one headless Chromium per read); and harness/r6's unit
# suites, the critics' cells and the source typecheck on 11.1.4 with the landing form. Glass is
# seated in each site's tree as a copy. Logs: harness/r8/logs. Run under the guard.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
HERE="$(pwd)"; RL="$(cd ../.. && pwd)"; T="$RL/trees"; R7="$(cd ../r7 && pwd)"; D2="$(cd ../r2/daraksha && pwd)"
REC="$HERE/logs/budget"; mkdir -p "$REC"
for pair in r114:dc0b47007 rc3:d515ec44b; do
  n=r8-${pair%%:*}; rev=${pair#*:}
  [ -d "$T/$n" ] || "$R7/mk-tree.sh" "$rev" "$n" || exit 2
  [ -d "$T/$n" ] || exit 2
  (cd "$T/$n" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$n-base.log" 2>&1 || { echo "$n base build failed"; exit 1; }
  rm -rf "$T/$n-pkg"; mkdir -p "$T/$n-pkg"; cp "$T/$n/package.json" "$T/$n-pkg/"; cp -R "$T/$n/dist" "$T/$n-pkg/dist"
  git -C "$T/$n" apply --whitespace=nowarn "$RL/landing.patch" || { echo "$n: landing does not apply"; exit 1; }
  git -C "$T/$n" add -A && git -C "$T/$n" -c user.name=rl -c user.email=rl@local commit -q -m "apply landing.patch"
  (cd "$T/$n" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$n-land.log" 2>&1 || { echo "$n landing build failed"; exit 1; }
  python3 -I "$RL/tools/bytes.py" "$T/$n-pkg/dist" "$T/$n/dist" > "$REC/lib-bytes-$n.txt"
  for d in "$n-pkg" "$n"; do node "$D2/closure.mjs" "$T/$d/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$d.txt" 2>&1; done
  for d in "$n-pkg" "$n"; do "$D2/daraksha-budget.sh" "$T/r7-daraksha" "$T/$d" "$d" "$REC"; done
done
rm -f "$REC/embed.jsonl"
for d in r8-r114-pkg r8-r114 r8-rc3-pkg r8-rc3; do
  G="$T/r7-kf/node_modules/@mkbabb/glass-ui"
  rm -rf "$G"; mkdir -p "$G"; cp "$T/$d/package.json" "$G/"; cp -R "$T/$d/dist" "$G/dist"
  (cd "$T/r7-kf" && rm -rf dist/gh-pages/embed && node node_modules/vite/bin/vite.js build --mode gh-pages-embed --logLevel warn) > "$REC/kf-embed-$d.log" 2>&1 || { echo "$d embed build failed"; continue; }
  node "$R7/probe-embed.mjs" "$T/r7-kf/dist/gh-pages" "$d" "$REC/embed.jsonl" >> "$REC/kf-embed-$d.log" 2>&1 || echo "$d embed read failed"
done
C4="$RL/critic4/tests"; C6="$RL/critic6/tests"; U="$T/r8-r114"
cp "$C4/relay-scroll.test.ts" "$C4/hidden-focus.test.ts" "$C6/sub-edges.test.ts" "$U/tests/components/_shared/"
(cd "$U" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/_shared/relay-scroll.test.ts \
   tests/components/_shared/hidden-focus.test.ts tests/components/_shared/sub-edges.test.ts) > "$HERE/logs/units-r8-r114-cells.log" 2>&1
rm -f "$U/tests/components/_shared/relay-scroll.test.ts" "$U/tests/components/_shared/hidden-focus.test.ts" "$U/tests/components/_shared/sub-edges.test.ts"
(cd "$U" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
   tests/components/_shared tests/components/dialog tests/components/sheet \
   tests/components/popover.contract.test.ts tests/components/select \
   tests/components/select.contract.test.ts tests/components/menu \
   tests/components/tooltip.contract.test.ts tests/components/toast.contract.test.ts \
   tests/components/toast.queue.test.ts tests/styles/route-motion.test.ts \
   tests/composables/motion tests/composables/useSpring.test.ts \
   tests/composables/useSpringMount.test.ts) > "$HERE/logs/units-r8-r114.log" 2>&1
(cd "$U" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json) > "$HERE/logs/tsc-r8-r114.log" 2>&1 && echo "tsc pass" || echo "tsc FAIL"
for n in r8-r114 r8-rc3; do tail -1 "$REC/lib-bytes-$n.txt"; done
grep -H 'Scripture\|total\|exit' "$REC"/r8-*.check-budget.txt
cut -c1-200 "$REC/embed.jsonl"
grep -hE 'Test Files|Tests ' "$HERE/logs/units-r8-r114-cells.log" "$HERE/logs/units-r8-r114.log"
