#!/usr/bin/env bash
# The owner's five previews in one run; ends them all when it ends. Run through guarded --light.
set -u
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; T=$B/driver/audit-server/trees; pids=()
trap 'kill "${pids[@]}" 2>/dev/null' EXIT INT TERM
for x in "today1141 5613" "lens 5618" "warm 5619" "toggle 5620" "grounds 5621"; do set -- $x
  node "$B/design/dock/owner-1229/trees/serve.mjs" "$T/$1" "$2" & pids+=($!); done
wait
