#!/usr/bin/env bash
# chain3.sh: the final readings, on release/11.2.0 as it stood at the final cut
# (76414be25: rc.5's sheet, Reduce Motion, capsule and atlas rows landed) with the final
# patch (hp), the test alone (ht) and the mutant (hm); and the final patch on the round's
# starting base 7985347cf (p). Each run in its own guarded call; WebKit with --exclusive.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
G=/Users/mkbabb/.claude/guard/guarded
V11=tests/components/_shared/trigger-press-reka211.browser.test.ts
V12=tests/components/_shared/trigger-press-reka212.browser.test.ts
log() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/chain.log"; }
one() {
  local flags=(); while [ "$1" != "--" ]; do flags+=("$1"); shift; done; shift
  log "start $*"
  "$G" ${flags[@]+"${flags[@]}"} --timeout 20 -- "$@" > /dev/null 2>> "$L/readings/chain.log"
  log "end $* rc=$?"
}
tsc() { # <tree> <stem> [-p tsconfig.test.json]
  local T="$L/trees/$1" OUT="$L/readings/$2.txt"; shift 2
  test -d "$T/.git" || return
  log "start tsc $T $*"
  ( cd "$T" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit "$@" > "$OUT" 2>&1; echo "rc=$?" >> "$OUT" )
  log "end tsc $OUT :: $(grep -c 'error TS' "$OUT") errors, $(tail -1 "$OUT")"
}
log "chain3 on 76414be25 (patch 9c00a713)"
one -- "$L/tools/run.sh" ht chromium ht-chromium
one -- "$L/tools/run.sh" hp chromium hp-chromium
one -- "$L/tools/run.sh" hm chromium hm-chromium
one -- "$L/tools/run.sh" hp chromium hp-chromium-reka211 "$V11"
one -- "$L/tools/run.sh" hp chromium hp-chromium-reka212 "$V12"
one -- "$L/tools/run.sh" p chromium p-final-chromium
one --exclusive webkit -- "$L/tools/run.sh" ht webkit ht-webkit
one --exclusive webkit -- "$L/tools/run.sh" hp webkit hp-webkit
one -- "$L/tools/unit.sh" ht ht-unit
one -- "$L/tools/unit.sh" hp hp-unit
one -- "$L/tools/unit.sh" hm hm-unit
one -- "$L/tools/unit.sh" p p-final-unit
P="$L/trees/hp"; test -d "$P/.git"
rm -f "$P/$V11" "$P/$V12"; rm -rf "$P/vendor212"
log "hp scratch removed: $(git -C "$P" status --short | grep -v node_modules | tr '\n' ' ')"
tsc hp hp-tsc-src
tsc hp hp-tsc-tests -p tsconfig.test.json
tsc ht ht-tsc-tests -p tsconfig.test.json
log "chain3 done"
