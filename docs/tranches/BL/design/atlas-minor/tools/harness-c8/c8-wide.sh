#!/usr/bin/env bash
# c8-wide.sh <webkit|chromium> [tag] (round 8 build seat): c8-wide.mjs on r8-cure, served inside one
# guarded call (WebKit under the exclusive lock), so the guard stops the server with it.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r8"; L="$ITEM/tools/logs-r8"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) P=5593; X="--exclusive webkit" ;; chromium) P=5592; X="" ;; *) echo "usage: $0 webkit|chromium" >&2; exit 2 ;; esac
[ -d "$T/r8-cure/.git" ] || { echo "no tree r8-cure" >&2; exit 2; }
echo "$(date +%T) wide-$E${2:+-$2} queued" >> "$L/runs.log"
set +e
$G $X --timeout 10 -- bash -c "\"$HERE/serve.sh\" \"$T/r8-cure\" $P > \"$L/serve3-r8-cure-$E.log\" 2>&1 & \
 for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:$P/ && break; sleep 1; done; \
 echo \"\$(date +%T) wide-$E runs\"; cd \"$HERE\" && node c8-wide.mjs $E $P \"$D/wide-$E${2:+-$2}.json\"" > "$L/wide-$E${2:+-$2}.log" 2>&1
rc=$?
echo "$(date +%T) wide-$E${2:+-$2} rc=$rc" >> "$L/runs.log"
