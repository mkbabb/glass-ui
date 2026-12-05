#!/usr/bin/env bash
# chain5.sh: round 2's final browser readings on release/11.2.0 at 90cb12268, after the
# touch block took the Dialog and Sheet with the spring off (trees/hp2 the patch, trees/ht2
# its tests alone): WebKit first, both trees in one guarded --exclusive webkit call, then
# Chromium, each tree its own guarded call; then the tests' type check on hp2. The source
# and the happy-dom case are as in chain4, whose unit and src readings stand. A line per
# step in readings/chain.log.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
G=/Users/mkbabb/.claude/guard/guarded
log() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/chain.log"; }
tests() { grep -E 'Tests ' "$L/readings/$1.txt" | tr -s ' ' | tr '\n' ' '; }
test -d "$L/trees/hp2/.git" && test -d "$L/trees/ht2/.git" || { log "chain5: trees missing"; exit 2; }
log "chain5 on 90cb12268 (patch $(shasum -a 256 "$L/rows/menu-shadow-1120.patch" | cut -c1-8))"

log "start webkit ht2 hp2"
"$G" --exclusive webkit --timeout 25 -- bash -c \
  "'$L/tools/run.sh' ht2 webkit r2f-ht-webkit > /dev/null; '$L/tools/run.sh' hp2 webkit r2f-hp-webkit > /dev/null" \
  2>> "$L/readings/chain.log"
log "end webkit rc=$? :: ht2 $(tests r2f-ht-webkit) :: hp2 $(tests r2f-hp-webkit)"

for t in ht2 hp2; do
  log "start chromium $t"
  "$G" --timeout 20 -- "$L/tools/run.sh" "$t" chromium "r2f-${t%2}-chromium" > /dev/null 2>> "$L/readings/chain.log"
  log "end chromium $t rc=$? :: $(tests "r2f-${t%2}-chromium")"
done

OUT="$L/readings/r2f-hp-tsc-tests.txt"
log "start tsc hp2 tsconfig.test.json"
( cd "$L/trees/hp2" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$OUT" 2>&1
  echo "rc=$?" >> "$OUT" )
log "end tsc tsconfig.test.json :: $(grep -c 'error TS' "$OUT") errors, $(tail -1 "$OUT")"
log "chain5 done"
