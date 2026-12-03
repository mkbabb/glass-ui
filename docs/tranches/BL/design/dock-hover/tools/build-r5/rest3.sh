#!/usr/bin/env bash
# rest3.sh: once rest2.sh is done, emptyPressPadEnd (the pad after the end region) on the round-4 critic's page of its
# form, rc.3 and the merge in WebKit, one guarded call under --exclusive webkit, not retried, and not started after
# rest2.sh's deadline (08:15 on 2026-12-03). Steps in readings/build-r5/chain-rest2.log.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
R=$H/readings/build-r5
STEPS=$R/chain-rest2.log
DEADLINE=$(date -j -f '%Y-%m-%d %H:%M' '2026-12-03 08:15' +%s)
until grep -q 'rest2 done' "$STEPS"; do sleep 10; done
if [ "$(date +%s)" -gt "$DEADLINE" ]; then echo "[$(date +%H:%M:%S)] not run probe-padEnd-webkit: past the deadline" >> "$STEPS"; exit 0; fi
echo "[$(date +%H:%M:%S)] start probe-padEnd-webkit" >> "$STEPS"
"$HOME/.claude/guard/guarded" --exclusive webkit --timeout 15 -- node "$H/tools/build-r5/probe-intent.mjs" webkit "$R/webkit-intent-padEnd.json" emptyPressPadEnd fixR4,rc3,merge all > "$R/probe-padEnd-webkit.log" 2>&1
rc=$?
echo "[$(date +%H:%M:%S)] end probe-padEnd-webkit exit $rc$(grep -m1 -o '^\[guarded\] REFUSED.*' "$R/probe-padEnd-webkit.log" | sed 's/^/ /')" >> "$STEPS"
