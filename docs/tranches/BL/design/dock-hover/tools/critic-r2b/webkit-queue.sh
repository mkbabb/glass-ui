#!/usr/bin/env bash
# webkit-queue.sh: this round's Playwright WebKit readings, one guarded call (--exclusive webkit) each, in turn:
# the core witness cells (all four combinations), a few extra cells (two combinations), the 10.1.3 spec whole on the
# cure, and its 11.1.4 cell on 11.1.3. A refused or stopped call is logged and the queue goes on to the next.
set -u
H="$(cd "$(dirname "$0")/../.." && pwd)"
S="$H/tools/critic-r2b"; R="$H/readings/critic-r2b"
G=~/.claude/guard/guarded
cd "$S" || exit 2
$G --exclusive webkit --timeout 40 -- node probe.mjs webkit "$R/webkit-core.json" rest,slow,restSearch,face,crossEF,crossFE,tap,touchHover base,cure all > "$R/webkit-core.log" 2>&1
echo "webkit-core exit $?"
$G --exclusive webkit --timeout 30 -- node probe.mjs webkit "$R/webkit-extra.json" vRest,vFace,zoomRest,tipSearch,openSeat,pairFold base,cure two > "$R/webkit-extra.log" 2>&1
echo "webkit-extra exit $?"
$G --exclusive webkit --timeout 45 -- "$S/r1013.sh" webkit c2-cure > "$R/r1013-webkit-c2-cure.log" 2>&1
echo "r1013 webkit cure exit $?"
$G --exclusive webkit --timeout 20 -- "$S/r1013.sh" webkit c2-base "11.1.4" > "$R/r1013-webkit-c2-base-1114.log" 2>&1
echo "r1013 webkit base 11.1.4 exit $?"
