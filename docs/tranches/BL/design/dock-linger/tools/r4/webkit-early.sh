#!/usr/bin/env bash
# webkit-early.sh <tag> <trees> <cells> <scheme> <motion>: queue one WebKit run for the
# exclusive lock now, and inside the lock wait until this seat's Chromium probe
# (and, while readings/r4/.seat-busy exists, its unit run) has ended before launching the
# browser, so the seat never runs two heavy runs at once.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
TAG="$1"; TR="$2"; CELLS="$3"; S="$4"; M="$5"
TREES=$(echo "$TR" | tr ',' '\n' | sed "s#^#$L/trees/#" | paste -sd, -)
echo "== webkit $TAG (queued early) $(date '+%H:%M:%S')"
~/.claude/guard/guarded --exclusive webkit --timeout 45 -- bash -c "while [ -e '$L/readings/r4/.seat-busy' ] || pgrep -f 'tools/r4/probe[.]mjs chromium' >/dev/null; do sleep 2; done; echo \"lock held, browser at \$(date '+%H:%M:%S')\"; exec node '$L/tools/r4/probe.mjs' webkit '$L/readings/r4/webkit-$TAG.json' '$TREES' '$CELLS' '$S' '$M'" > "$L/readings/r4/webkit-$TAG.log" 2>&1
echo "rc=$? $(date '+%H:%M:%S')"
