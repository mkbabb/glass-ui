#!/usr/bin/env bash
# The previews added on 31 December, beside up-all.sh's five. Run through guarded --light.
set -u
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL; T=$B/driver/audit-server/trees; pids=()
trap 'kill "${pids[@]}" 2>/dev/null' EXIT INT TERM
for x in "grow 5622" "still 5623"; do set -- $x
  node "$B/design/dock/owner-1229/trees/serve.mjs" "$T/$1" "$2" & pids+=($!); done
wait
