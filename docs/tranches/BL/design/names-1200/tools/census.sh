#!/usr/bin/env bash
# census.sh <out.tsv>: one line a hit, for every name this lane removes, at each ref in refs.txt, source, tests and pages.
# Columns: site, ref, sha, key, path:line:text. gregg has no commit, so its working tree is read.
set -euo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200
P=/Users/mkbabb/Programming
OUT=$1; : > "$OUT"
KEYS=("fourier-math" "dftFromPoints|partialSumAt|positionsAt" "BasisComponent" "cartoon-punch" "[lL]oupe" "HandMark|[^a-z]handmark" "[-]-hm-|[^a-zA-Z]hm-(ink|mark|band|reveal|guide)" "(^|[^A-Za-z0-9_])hm([^A-Za-z0-9]|$)|\\bhm" "data-shape|trigger=.?.?in-view|hand-?drawn" "handLine|handRing|handBand|strokeRibbon|minJerk|markDuration" "ring-shadow|shadow-focus-ring" "btn-press" "capsule-hover" "LiquidReveal" "MetricStack|MetricRow|metric-stack|metric-row" "stage-min" "WARP_RESPONSE|WARP_ZETA|constellation-warp-|ConstellationWarpConfig|warpCfg" "DISSOLVE_DIALECTS|[dD]issolveDialect" "EasingCurve[^a-zA-Z]|easing-curve-travel" "dist/(handmark|fourier-math|components/(handmark|metric))")
EXC=(":!docs" ":!**/docs/**" ":!*.md" ":!**/dist/**" ":!**/*.map" ":!**/*.min.js" ":!**/*.lock" ":!**/*.tsv" ":!**/*.json" ":!**/custom_components/**/*.js" ":!**/www/**" ":!www" ":!bench" ":!**/*.jsonl" ":!**/screenshots/**" ":!work" ":!**/audit/**")
while read -r site repo ref; do
  sha=$(git -C "$P/$repo" rev-parse --short "$ref")
  for k in "${KEYS[@]}"; do
    { git -C "$P/$repo" grep -nIE -e "$k" "$ref" -- . "${EXC[@]}" || true; } | cut -c1-400 | awk -v s="$site" -v r="$ref" -v h="$sha" -v k="${k//\\/\\\\}" '{sub("^" r ":",""); print s"\t"r"\t"h"\t"k"\t"$0}' >> "$OUT"
  done
done < "$F/tools/refs.txt"
for k in "${KEYS[@]}"; do
  { git -C "$P/gregg" grep --no-index -nIE -e "$k" -- src index.html scripts 2>/dev/null || true; } | cut -c1-400 | awk -v k="${k//\\/\\\\}" '{print "gregg\tworking-tree\t-\t"k"\t"$0}' >> "$OUT"
done
