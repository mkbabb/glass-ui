#!/usr/bin/env bash
# sites.sh: each site read at its ref with git grep only (nothing checked out or changed):
# its strips and what it sets on them, its hints and what they hold, and the tokens and
# props the hint and strip rows move.
set -u
SITES=(
 "atlas live line|$HOME/Programming/atlas|u/lv-atlas"
 "atlas|$HOME/Programming/atlas|origin/master"
 "sci-report|$HOME/Programming/sci-report|origin/master"
 "value.js|$HOME/Programming/value.js|origin/master"
 "keyframes.js|$HOME/Programming/keyframes.js|origin/master"
 "fourier|$HOME/Programming/fourier-analysis|origin/master"
 "daraksha|$HOME/Programming/daraksha|origin/master"
 "gaggle|$HOME/Programming/gaggle|origin/master"
 "gaggle redesign|$HOME/Programming/gaggle|origin/site-redesign"
 "Home Assistant|$HOME/Programming/hassio-config|hassos/master"
 "slides|$HOME/Programming/slides|origin/main"
)
P=(
 "strips|<SegmentedTabs"
 "strip CSS|\\.segmented-tab|segmented-indicator"
 "strip measures|(scrollWidth|data-overflow)"
 "hints|<TooltipContent"
 "providers|<TooltipProvider|delay-duration|delayDuration"
 "hint props|(side-offset|sideOffset|update-position-strategy|disable-hoverable-content|disableHoverableContent)"
 "hint tokens|--(tooltip-text|enter-tooltip-[a-z]+|reveal-exit-clock|fade-scroll-width)"
 "pager dots|<PagerDots"
 "selection engine|useSelectionGroup|useStripOverflow"
)
for s in "${SITES[@]}"; do
  IFS='|' read -r name dir ref <<< "$s"
  h=$(git -C "$dir" rev-parse --short=9 "$ref" 2>/dev/null) || { echo "## $name: $ref missing"; continue; }
  echo "## $name  $dir $ref $h"
  for p in "${P[@]}"; do
    label=${p%%|*}; re=${p#*|}
    out=$(git -C "$dir" grep -n -E -e "$re" "$ref" -- '*.vue' '*.ts' '*.tsx' '*.css' '*.js' '*.mjs' ':!*.lock' ':!package-lock.json' ':!docs' ':!*.md' ':!dist' ':!**/dist/**' ':!**/node_modules/**' ':!**/*.min.js' 2>/dev/null | sed "s|^$ref:||" | cut -c1-200)
    n=$(printf '%s' "$out" | grep -c . )
    echo "### $label ($n)"
    printf '%s\n' "$out" | head -24
  done
done
