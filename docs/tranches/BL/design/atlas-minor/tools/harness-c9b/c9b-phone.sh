#!/usr/bin/env bash
# c9b-phone.sh <chromium|webkit> (critic, round 9, second round): atlas's phone route (the first
# build round's r5-probe.mjs, sheet-390 and sheet-heavy-390) on c9b-base and c9b-cure, both served
# inside one guarded call (WebKit under --exclusive webkit). Ports 58x4..5. Nothing is retried.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-c9b"; T="$I/trees"; D="$I/tools/data-c9b"; L="$I/tools/logs-c9b"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=9; EX="--exclusive webkit" ;; chromium) X=8; EX="" ;; *) exit 2 ;; esac
P1=58${X}4; P2=58${X}5
TREES="c9b-base:$P1 c9b-cure:$P2"
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$H/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-phone-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
echo "$(date +%T) phone $E queued" >> "$L/runs.log"
set +e
$G $EX --timeout 15 -- bash -c "echo \"\$(date +%T) phone $E starts\" >> \"$L/runs.log\"; $SERVE; node r5-probe.mjs $E base=$P1,cure=$P2 $D/phone-$E.json sheet-390,sheet-heavy-390" > "$L/phone-$E.log" 2>&1
echo "$(date +%T) phone $E rc=$?" >> "$L/runs.log"
