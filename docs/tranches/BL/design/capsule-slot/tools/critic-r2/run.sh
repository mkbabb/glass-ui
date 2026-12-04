#!/usr/bin/env bash
# run.sh: the critic's round-2 browser runs, one probe invocation per guarded call, in order.
# Chromium first, then Playwright WebKit under --exclusive webkit. Readings in readings/critic-r2/.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/tools/critic-r2
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/readings/critic-r2
G=~/.claude/guard/guarded
export TREE=critic-r2 BASE=critic-r2b
p() { # p <engine> <out> <cells> [widths] [schemes]
  local ex=(); [ "$1" = webkit ] && ex=(--exclusive webkit)
  echo "== $(date +%H:%M:%S) $1 $2 $3 IDENT_Q=${IDENT_Q:-} PHASES_EXTRA=${PHASES_EXTRA:-} RM_EXTRA=${RM_EXTRA:-}"
  $G --timeout 30 ${ex[@]+"${ex[@]}"} -- node "$C/probe.mjs" "$1" "$R/$2" "$3" "${4:-390,1440}" "${5:-light,dark}" > "$R/${2%.json}.log" 2>&1
  echo "   rc=$? $(date +%H:%M:%S)"
}
for E in ${ENGINES:-chromium webkit}; do
  p $E $E-ident.json ident
  IDENT_Q="cap=0&pe=1&collapse=closed" p $E $E-ident-pe.json ident
  IDENT_Q="cap=0&collapse=closed&on=press&bm=static" p $E $E-ident-static.json ident
  IDENT_Q="cap=0&collapse=closed&orient=vertical" p $E $E-ident-vert.json ident 1440
  p $E $E-extra.json idle,gap390
  PHASES_EXTRA="bm=static" p $E $E-phases-static.json phases
  p $E $E-phases.json phases
  RM_EXTRA="bm=static" p $E $E-rm-static.json rm
  p $E $E-rest.json press,keys,tracker,twin,stage,leave,pad,inflight
done
echo "== done $(date +%H:%M:%S)"
