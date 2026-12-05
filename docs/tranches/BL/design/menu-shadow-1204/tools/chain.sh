#!/usr/bin/env bash
# chain.sh: the round's browser readings, each run in its own guarded call. Chromium: the
# test alone on the base (t), the patch (p), the mutant (m), and t and p on reka-ui
# 2.11.0. WebKit (--exclusive webkit): t and p, and p on reka-ui 2.11.0. Each to
# readings/<tree>-<engine>[-reka211].txt; a line per run in readings/chain.log.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
G=/Users/mkbabb/.claude/guard/guarded
V=tests/components/_shared/trigger-press-reka211.browser.test.ts
log() { echo "$(date '+%H:%M:%S') $*" >> "$L/readings/chain.log"; }
one() { # <guard flags...> -- <tree> <engine> <stem> [file]
  local flags=(); while [ "$1" != "--" ]; do flags+=("$1"); shift; done; shift
  log "start $*"
  "$G" ${flags[@]+"${flags[@]}"} --timeout 20 -- "$L/tools/run.sh" "$@" > /dev/null 2>> "$L/readings/chain.log"
  log "end $* rc=$? :: $(grep -E 'Tests ' "$L/readings/$3.txt" | tr -s ' ')"
}
# t chromium taken at 01:20 (readings/t-chromium.txt); the test files have not changed since
one -- p chromium p-chromium
one -- m chromium m-chromium
one -- t chromium t-chromium-reka211 "$V"
one -- p chromium p-chromium-reka211 "$V"
one --exclusive webkit -- t webkit t-webkit
one --exclusive webkit -- p webkit p-webkit
one --exclusive webkit -- p webkit p-webkit-reka211 "$V"
log "chain done"
