#!/usr/bin/env bash
# chain4.sh: round 2's readings on release/11.2.0 at 90cb12268, the patch re-cut there
# (trees/hp2) and its tests alone (trees/ht2). The browser test, now with the Dialog and
# Sheet by touch and their spring on: WebKit first, both trees in one
# guarded --exclusive webkit call, then Chromium, each tree its own guarded call. Then the
# happy-dom suites over the surfaces the patch touches (two workers) on both trees, and the
# src and test type checks on hp2. A line per step in readings/chain.log.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
G=/Users/mkbabb/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/chain.log"; }
tests() { grep -E 'Tests ' "$L/readings/$1.txt" | tr -s ' ' | tr '\n' ' '; }
test -d "$L/trees/hp2/.git" && test -d "$L/trees/ht2/.git" || { log "chain4: trees missing"; exit 2; }
log "chain4 on 90cb12268 (patch $(shasum -a 256 "$L/rows/menu-shadow-1120.patch" | cut -c1-8))"

log "start webkit ht2 hp2"
"$G" --exclusive webkit --timeout 25 -- bash -c \
  "'$L/tools/run.sh' ht2 webkit r2-ht-webkit > /dev/null; '$L/tools/run.sh' hp2 webkit r2-hp-webkit > /dev/null" \
  2>> "$L/readings/chain.log"
log "end webkit rc=$? :: ht2 $(tests r2-ht-webkit) :: hp2 $(tests r2-hp-webkit)"

for t in ht2 hp2; do
  log "start chromium $t"
  "$G" --timeout 20 -- "$L/tools/run.sh" "$t" chromium "r2-${t%2}-chromium" > /dev/null 2>> "$L/readings/chain.log"
  log "end chromium $t rc=$? :: $(tests "r2-${t%2}-chromium")"
done

for t in ht2 hp2; do
  OUT="$L/readings/r2-${t%2}-unit.txt"
  log "start unit $t"
  ( cd "$L/trees/$t" && "$G" --timeout 20 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
      tests/components/_shared tests/components/menu tests/components/custom/menu \
      tests/components/custom/overlay tests/components/dialog tests/components/sheet \
      tests/components/select tests/components/popover.contract.test.ts \
      tests/components/custom/dock/GlassDock.seat-floats-portal.test.ts \
      tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts > "$OUT" 2>&1
    echo "rc=$?" >> "$OUT" )
  log "end unit $t :: $(grep -E 'Test Files|Tests ' "$OUT" | tr -s ' ' | tr '\n' ' ')"
done

for p in "src tsconfig.src.json" "tests tsconfig.test.json"; do
  set -- $p; OUT="$L/readings/r2-hp-tsc-$1.txt"
  log "start tsc hp2 $2"
  ( cd "$L/trees/hp2" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$2" > "$OUT" 2>&1
    echo "rc=$?" >> "$OUT" )
  log "end tsc $2 :: $(grep -c 'error TS' "$OUT") errors, $(tail -1 "$OUT")"
done
log "chain4 done"
