#!/usr/bin/env bash
# engine.sh <chromium|webkit> <tag> <cells> <scheme> <motion>: one guarded run of the critic's
# probe over both trees (base c2b0, cure c2), to readings/critic-r2/<engine>-<tag>.json.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
E="$1"; TAG="$2"; CELLS="$3"; S="$4"; M="$5"
G=(~/.claude/guard/guarded --timeout 40 --)
[ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 40 --)
echo "== $E $TAG $(date '+%H:%M:%S')"
"${G[@]}" node "$L/tools/critic-r2/probe.mjs" "$E" "$L/readings/critic-r2/$E-$TAG.json" "${TREES:-$L/trees/c2b0,$L/trees/c2}" "$CELLS" "$S" "$M" > "$L/readings/critic-r2/$E-$TAG.log" 2>&1
echo "rc=$? $(date '+%H:%M:%S')"
grep -E 'REFUSED|stopped|killed' "$L/readings/critic-r2/$E-$TAG.log" | head -3
