#!/usr/bin/env bash
# sites.sh: each site read at its ref with git grep only (nothing checked out or changed):
# the radius and shadow tokens it sets, its Chip shapes, Avatar squares, the glass classes
# whose corner or shadow 11.4.0 moves, and any opaque or seated attribute already in use.
set -u
SITES=(
 "atlas|$HOME/Programming/atlas|u/lv-atlas"
 "sci-report|$HOME/Programming/sci-report|origin/master"
 "value.js|$HOME/Programming/value.js|origin/master"
 "keyframes.js|$HOME/Programming/keyframes.js|origin/master"
 "fourier|$HOME/Programming/fourier-analysis|origin/master"
 "daraksha|$HOME/Programming/daraksha|origin/master"
 "gaggle|$HOME/Programming/gaggle|origin/site-redesign"
 "Home Assistant|$HOME/Programming/hassio-config|hassos/master"
 "slides|$HOME/Programming/slides|origin/main"
 "the invitation|$HOME/Programming/wedding|master"
)
P=(
 "radius tokens set|--radius(-[a-z0-9-]+)?[[:space:]]*:"
 "shadow tokens set|--(shadow-card|card-cast[a-z-]*|glass-shadow-[a-z]+|glass-under-shadow-[a-z]+)[[:space:]]*:"
 "Chip shapes|(<Chip[^>]*shape=|chipAttrs\\(|chipVariants\\(|glass-chip--)"
 "Avatar square|shape=\"square\""
 "role utilities|rounded-(pill|control|tab|field|badge|bar|strip|card|panel|dialog|media|button)([^a-z-]|$)"
 "glass-capsule|glass-capsule([^a-z-]|$)"
 "opaque or seated|(data-glass|data-seats|prefers-reduced-transparency)"
 "relay reads|var\\(--radius-(ctx|inset|floor)\\)"
)
for s in "${SITES[@]}"; do
  IFS='|' read -r name dir ref <<< "$s"
  h=$(git -C "$dir" rev-parse --short=9 "$ref" 2>/dev/null) || { echo "## $name: $ref missing"; continue; }
  echo "## $name  $dir $ref $h"
  for p in "${P[@]}"; do
    label=${p%%|*}; re=${p#*|}
    out=$(git -C "$dir" grep -n -E -e "$re" "$ref" -- ':!*.lock' ':!package-lock.json' ':!docs' ':!*.md' ':!dist' ':!**/dist/**' 2>/dev/null | sed "s|^$ref:||" | cut -c1-170)
    n=$(printf '%s' "$out" | grep -c . )
    echo "### $label ($n)"
    printf '%s\n' "$out" | head -14
  done
done
