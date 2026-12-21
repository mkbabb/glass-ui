#!/usr/bin/env bash
# head3.sh <step>...: round 3 of the build seat: the reads of the landing's head, on trees/t
# at `land`, each step its own
# guarded run, logs in readings/round3/head/<step>.txt (part 1's tools/r3/head.sh, for part 2).
# Steps: build (the library, with the 11.4.0 packages' types in the tsconfig overlay),
# typecheck (after the build), demo (the demo build, kept for the boot graph), eager (the
# demo's eager graph), vitest (the whole suite, two workers), pack (npm pack --dry-run after
# the build), verify (verify:package), browser (test:browser in Chromium, part 1's set),
# browser-webkit (the same files in Playwright WebKit), regen (regen-exports, exact),
# dropdemo (the demo build removed, logged).
# (a copy of head.sh whose readings go to readings/round3/head/, with the pack set against
# round 2's head, readings/head/pack.json; round 2's readings stay where they are)
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T=$L/trees/t; G=/Users/mkbabb/.claude/guard/guarded; R=$L/readings/round3/head
P1=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/readings/r3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
cd "$T" || exit 2
for step in "$@"; do
  out=$R/$step.txt; echo "== $(date '+%H:%M:%S') $step at $(git -C "$T" rev-parse --short HEAD)" > "$out"
  case $step in
    build) "$L/tools/overlay.sh" on; $G --timeout 30 -- node node_modules/vite/bin/vite.js build >> "$out" 2>&1; rc=$?; "$L/tools/overlay.sh" off ;;
    typecheck) "$L/tools/overlay.sh" on; $G --light --timeout 20 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json' >> "$out" 2>&1; rc=$?; "$L/tools/overlay.sh" off ;;
    demo) $G --timeout 30 -- node node_modules/vite/bin/vite.js build --config "$L/tools/vite.demo.land.config.mts" >> "$out" 2>&1; rc=$? ;;
    eager) node "$L/tools/eager.mjs" "$T/dist-demo" head > "$R/eager-head.jsonl" 2>> "$out"; rc=$?; cat "$R/eager-head.jsonl" >> "$out" ;;
    vitest) $G --timeout 60 -- node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.land.config.mts" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/vitest.json" >> "$out" 2>&1; rc=$? ;;
    pack) $G --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/pack.json" 2>> "$out"; rc=$?; node "$L/tools/pack-diff.mjs" "$L/readings/head/pack.json" "$R/pack.json" > "$R/pack-diff.txt"; cat "$R/pack-diff.txt" >> "$out" ;;
    verify) $G --timeout 20 -- npm run verify:package >> "$out" 2>&1; rc=$? ;;
    browser) $G --timeout 45 -- node node_modules/vitest/vitest.mjs run --config "$L/tools/browser/vitest.browser.land.config.mts" --no-file-parallelism >> "$out" 2>&1; rc=$? ;;
    browser-webkit) $G --exclusive webkit --timeout 60 -- env GLASS_BROWSER=webkit node node_modules/vitest/vitest.mjs run --config "$L/tools/browser/vitest.browser.land.config.mts" --no-file-parallelism >> "$out" 2>&1; rc=$? ;;
    regen) node scripts/regen-exports.mjs >> "$out" 2>&1; rc=$? ;;
    dropdemo) "$L/tools/drop.sh" "the demo build, read by the boot graph and the unit suite" "$T/dist-demo" >> "$out" 2>&1; rc=$? ;;
    *) echo "no step $step"; rc=2 ;;
  esac
  echo "rc=$rc" >> "$out"
  echo "$step rc=$rc: $(grep -E 'Test Files|Tests |error TS|built in|✓ built|REFUSED|CLEAN|->|EXACT' "$out" | tail -3 | tr '\n' ' ')"
done
