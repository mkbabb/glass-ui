#!/usr/bin/env bash
# runs.sh <engine> <name> <probe args...>: one probe run, guarded (WebKit under the machine's WebKit lock),
# its JSON and log in readings/r2/<name>.{json,log}.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
cd "$D/tools/r2"
engine=$1 name=$2 probe=$3; shift 3
lock=(); [ "$engine" = webkit ] && lock=(--exclusive webkit)
~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 20 -- node "$probe" "$engine" "$D/readings/r2/$name.json" "$@" > "$D/readings/r2/$name.log" 2>&1 && echo "$name ok" || echo "$name exit $?"
