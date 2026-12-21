#!/usr/bin/env bash
# The 11.4.0 landing, part 4. head.sh <dir> <step>...: the release's readings of the committed
# head in the release worktree, each step its own guarded run (g.sh, which waits out a disk
# refusal) through the seat's one heavy-run slot, logs in readings/<dir>/<step>.txt.
# Steps: build (the library), typecheck, pack (npm pack --dry-run after the build, set against
# part 3's pack at cc6edbad5, whose packed files e107a8169 does not change), vitest (the whole
# unit suite, two workers), verify (verify:package), demo (the demo build), eager (the demo's
# eager boot graph, the boot-graph gate's build-arm measure), browser (test:browser, Chromium).
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
W=/Users/mkbabb/Programming/.glass-release-1140
G=$L4/tools/g.sh; P=$L4/tools/seat.sh
R=$L4/readings/$1; shift; mkdir -p "$R"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test "$(git -C "$W" branch --show-current)" = release/11.4.0
test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
cd "$W"
for step in "$@"; do
    out=$R/$step.txt
    echo "== $(date '+%H:%M:%S') $step at $(git -C "$W" rev-parse --short HEAD)" > "$out"
    rc=0
    case $step in
        build) "$G" --timeout 20 -- "$P" npm run build >> "$out" 2>&1 || rc=$? ;;
        typecheck) "$G" --light --timeout 20 -- "$P" npm run typecheck >> "$out" 2>&1 || rc=$? ;;
        pack) { "$G" --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/pack.json" 2>> "$out" || rc=$?; }
              node "$L4/tools/pack-diff.mjs" /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/readings/r2/head/pack.json "$R/pack.json" > "$R/pack-diff.txt" || rc=$?
              cat "$R/pack-diff.txt" >> "$out" ;;
        vitest) "$G" --timeout 45 -- "$P" npx vitest run --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/vitest.json" >> "$out" 2>&1 || rc=$? ;;
        verify) "$G" --timeout 15 -- "$P" npm run verify:package >> "$out" 2>&1 || rc=$? ;;
        demo) "$G" --timeout 20 -- "$P" npm run demo:dist:build >> "$out" 2>&1 || rc=$? ;;
        eager) node "$L4/tools/eager.mjs" "$W/dist-demo" head > "$R/eager.jsonl" 2>> "$out" || rc=$?; cat "$R/eager.jsonl" >> "$out" ;;
        browser) "$G" --timeout 30 -- "$P" npx vitest run --config vitest.browser.config.ts --maxWorkers=2 >> "$out" 2>&1 || rc=$? ;;
        *) echo "no step $step" >> "$out"; rc=2 ;;
    esac
    echo "rc=$rc" >> "$out"
    echo "$(date '+%H:%M:%S') $step rc=$rc: $(grep -E 'Test Files|Tests |error TS|built in|CLEAN|->|REFUSED|bytes' "$out" | tail -3 | tr '\n' ' ' | cut -c1-300)" | tee -a "$L4/readings/head.log"
    if [ "$rc" -eq 75 ]; then echo "REFUSED (zone): stop" | tee -a "$L4/readings/head.log"; exit 75; fi
done
