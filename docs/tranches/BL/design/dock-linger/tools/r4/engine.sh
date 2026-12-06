#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tag> <trees> <cells> <schemes> <motions>: one guarded run of the
# round-4 probe (WebKit under --exclusive webkit), to readings/r4/<engine>-<tag>.json. <trees>
# is a comma list of tree names under trees/ (r4b0 the base, r4x round 3's cure, r4 the cure);
# a name may carry "#cell+cell" to read only those cells on it.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E="$1"; TAG="$2"; TR="$3"; CELLS="$4"; S="$5"; M="$6"
TREES=$(echo "$TR" | tr ',' '\n' | sed "s#^#$L/trees/#" | paste -sd, -)
G=(~/.claude/guard/guarded --timeout 45 --)
[ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 45 --)
echo "== $E $TAG $(date '+%H:%M:%S')"
"${G[@]}" node "$L/tools/r4/probe.mjs" "$E" "$L/readings/r4/$E-$TAG.json" "$TREES" "$CELLS" "$S" "$M" > "$L/readings/r4/$E-$TAG.log" 2>&1
echo "rc=$? $(date '+%H:%M:%S')"
grep -E 'REFUSED|stopped|killed|"error"' "$L/readings/r4/$E-$TAG.log" | head -5 || true
