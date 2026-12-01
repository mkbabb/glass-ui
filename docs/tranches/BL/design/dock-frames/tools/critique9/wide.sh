#!/usr/bin/env bash
# wide.sh <repo> <ref> <sweep.txt>: every line at <ref> that names any glass motion register by a
# loose pattern (springs, route, entrance, reveal, the liquid press, the field control, the dock's
# resize and press, the tab indicator, the view-transition pair, the spring animate-* utilities, and
# glass's script clocks), printed only where round 8's sweep did not print the same path:line.
set -euo pipefail
repo="$1"; ref="$2"; sweep="$3"
pat='spring|--route-|--enter-(menu|overlay)|--reveal-|liquid-spatial|field-control|dock-resize|dock-motion|dock-press|tab-indicator|--vt-(duration|ease)|animate-(fade-in|scale-in|slide-up|dock-in)|springPreset|SPRING_PRESETS|entranceRegister|ENTRANCE|routeGrammar|ROUTE_GRAMMAR|useStagger|motionTempo|readExitClock|runExitClock'
git -C "$repo" grep -n -I -i -E -e "$pat" "$ref" -- . ':!**/node_modules/**' ':!**/dist/**' ':!**/*.md' ':!docs/**' ':!**/docs/**' ':!**/*.json' ':!**/*.lock' ':!**/www/glass/**' ':!**/*.map' ':!**/*.min.*' ':!**/CHANGELOG*' \
 | sed -E "s/^$ref://" | while IFS= read -r line; do
  key="$(printf '%s' "$line" | cut -d: -f1,2)"
  grep -qF "$key:" "$sweep" || printf '%s\n' "$line" | cut -c1-260
done
