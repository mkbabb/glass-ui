#!/usr/bin/env bash
# census.sh <out.tsv>: one line a hit, for every name this lane removes or changes, at each ref in refs.txt.
set -euo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200
P=/Users/mkbabb/Programming
OUT=$1; : > "$OUT"
KEYS=("useFadingScroll|UseFadingScroll" "normalizeHorizontalScrollLeft" "FadingScroll" "fading-scroll" "fade-start|fade-end|fadeStart|fadeEnd" "fade-scroll-width" "useScrollChrome|UseScrollChrome" "velocityGate" "scroll-chrome|chrome-collapse-t|chrome-shrink-depth|chrome-rise-px|chrome-fade-depth|chrome-shadow-lift" "useTabDragMorph" "useSelectionIndicator|UseSelectionIndicator" "data-scroll-reveal|scroll-reveal--inline|scroll-reveal-range-end|scroll-reveal-rise" "scroll-cascade" "ease-scroll-spring" "styles/drag\.css|glass-drag-" "gl-fade-(start-in|end-out)|gl-reveal-in|gl-cascade-build|gl-chrome-collapse")
EXC=(":!docs" ":!**/docs/**" ":!*.md" ":!**/dist/**" ":!**/*.map" ":!**/*.min.js" ":!**/*.lock" ":!**/*.tsv" ":!**/*.json" ":!**/custom_components/**/*.js" ":!**/www/**")
while read -r site repo ref; do
  sha=$(git -C "$P/$repo" rev-parse --short "$ref")
  for k in "${KEYS[@]}"; do
    { git -C "$P/$repo" grep -nE "$k" "$ref" -- . "${EXC[@]}" || true; } | cut -c1-320 | awk -v s="$site" -v r="$ref" -v h="$sha" -v k="$k" "{sub(\"^\" r \":\",\"\"); print s\"\t\"r\"\t\"h\"\t\"k\"\t\"\$0}" >> "$OUT"
  done
done < $F/tools/refs.txt
for k in "${KEYS[@]}"; do
  { git -C $P/gregg grep --no-index -nE "$k" -- src index.html 2>/dev/null || true; } | cut -c1-320 | awk -v k="$k" "{print \"gregg\tworking-tree\t-\t\"k\"\t\"\$0}" >> "$OUT"
done
