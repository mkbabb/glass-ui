#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tag> <trees> <cells> <schemes> <motions>: one guarded run of the
# probe (WebKit under --exclusive webkit), to readings/critic-r5/<engine>-<tag>.json. <trees> is a
# comma list of tree names under trees/; a name may carry "#cell+cell". The round-5 critic. Never retries.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E="$1"; TAG="$2"; TR="$3"; CELLS="$4"; S="$5"; M="$6"
TREES=$(echo "$TR" | tr ',' '\n' | sed "s#^#$L/trees/#" | paste -sd, -)
G=(~/.claude/guard/guarded --timeout 45 --)
[ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 45 --)
echo "== $E $TAG $(date '+%H:%M:%S')"
"${G[@]}" node "$L/tools/critic-r5/probe.mjs" "$E" "$L/readings/critic-r5/$E-$TAG.json" "$TREES" "$CELLS" "$S" "$M" > "$L/readings/critic-r5/$E-$TAG.log" 2>&1
echo "rc=$? $(date '+%H:%M:%S')"
grep -E 'REFUSED|stopped|killed|"error"' "$L/readings/critic-r5/$E-$TAG.log" | head -5 || true
