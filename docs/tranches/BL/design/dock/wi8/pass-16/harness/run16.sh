#!/usr/bin/env bash
# run16.sh <chromium|webkit> <base|tip> <tag> <seats16's arguments...>: one browser run in one guarded run, the pages served by a child
# that stops with it, then m15/cont15.py over the rows. SIT16=1: the caller already holds the guarded WebKit slot.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; HH=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/harness
E="$1" B="$2" N="$3"; shift 3; PT=4811; [ "$E" = webkit ] && PT=4821; [ "$B" = tip ] && PT=$((PT+1))
export NODE_OPTIONS="--require $HH/m14/gpu.cjs" GPU14_LOG="$P/readings/logs/renderer.log"
G=(~/.claude/guard/guarded --cpu-cores 0 --timeout 30 --); [ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 20 --); [ "${SIT16:-}" = 1 ] && G=(env)
"${G[@]}" bash "$P/harness/serve16.sh" "$P/trees/t16" "p-$B" "$PT" -- node "$P/harness/seats16.mjs" "$PT" "$N-$B" --engine "$E" "$@" || { echo "$N-$B.$E rc=$?"; exit 1; }
python3 -I "$HH/m15/cont15.py" "$P/readings/rows/$N-$B.$E.json.gz" > "$P/readings/logs/$N-$B.$E.txt"; tail -1 "$P/readings/logs/$N-$B.$E.txt"
