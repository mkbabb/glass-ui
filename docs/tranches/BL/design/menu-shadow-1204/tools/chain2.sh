#!/usr/bin/env bash
# chain2.sh: the round's second set, each run in its own guarded call: the test on reka-ui
# 2.12.0 (t, p; Chromium and WebKit), the focus reading (t, p; Chromium and WebKit, and
# WebKit on reka-ui 2.11.0), the
# unit suites (t, p, stk), then p's scratch files removed and its tests type-checked.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
G=/Users/mkbabb/.claude/guard/guarded
V12=tests/components/_shared/trigger-press-reka212.browser.test.ts
VF=tests/components/_shared/trigger-press-focus.browser.test.ts
log() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/chain.log"; }
one() { # <guard flags...> -- <script> <args...>
  local flags=(); while [ "$1" != "--" ]; do flags+=("$1"); shift; done; shift
  log "start $*"
  "$G" ${flags[@]+"${flags[@]}"} --timeout 20 -- "$@" > /dev/null 2>> "$L/readings/chain.log"
  local rc=$?; log "end $* rc=$rc"
}
one -- "$L/tools/run.sh" t chromium t-chromium-reka212 "$V12"
one -- "$L/tools/run.sh" p chromium p-chromium-reka212 "$V12"
one -- "$L/tools/run.sh" t chromium t-chromium-focus "$VF"
one -- "$L/tools/run.sh" p chromium p-chromium-focus "$VF"
one --exclusive webkit -- "$L/tools/run.sh" t webkit t-webkit-reka212 "$V12"
one --exclusive webkit -- "$L/tools/run.sh" p webkit p-webkit-reka212 "$V12"
one --exclusive webkit -- "$L/tools/run.sh" t webkit t-webkit-focus "$VF"
one --exclusive webkit -- "$L/tools/run.sh" p webkit p-webkit-focus "$VF"
one --exclusive webkit -- "$L/tools/run.sh" t webkit t-webkit-reka211-focus tests/components/_shared/trigger-press-reka211-focus.browser.test.ts
one --exclusive webkit -- "$L/tools/run.sh" p webkit p-webkit-reka211-focus tests/components/_shared/trigger-press-reka211-focus.browser.test.ts
one -- "$L/tools/unit.sh" t t-unit
one -- "$L/tools/unit.sh" p p-unit
one -- "$L/tools/unit.sh" stk stk-unit
P="$L/trees/p"; test -d "$P/.git"
rm -f "$P/tests/components/_shared/trigger-press-reka211.browser.test.ts" "$P/tests/components/_shared/trigger-press-reka211-focus.browser.test.ts" "$P/$V12" "$P/$VF"
rm -rf "$P/vendor212"
log "p scratch removed: $(git -C "$P" status --short | grep -v node_modules | tr '\n' ' ')"
log "start tsc tests p"
( cd "$P" && "$G" --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$L/readings/p-tsc-tests.txt" 2>&1; echo "rc=$?" >> "$L/readings/p-tsc-tests.txt" )
log "end tsc tests p :: $(tail -1 "$L/readings/p-tsc-tests.txt")"
log "chain2 done"
