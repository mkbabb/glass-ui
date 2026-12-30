#!/bin/bash
# census.sh: every line of a site this lane's rows can reach, at the refs in refs.txt. Reads only.
set -e; H="$(cd "$(dirname "$0")" && pwd)"; P=~/Programming
PAT='sheet-(content|detent|grip|scroller|carrier|rung)|data-slot="sheet"|SheetContent|SidePlacement|sheetSlideTransform|settleHorizon|throwDistance|projectRest|nearestRung|resolveRelease|springOmega|ProjectionRow|useSheetDetents|--detent-t|--_detent-size|--_sheet-|--sheet-(floor|enter-skew|fade|seam)|glass-graded-halo|update:detent|:detents?=|[^-]\bdetents?:'
while read -r site repo ref; do
  echo "== $site $ref $(git -C $P/$repo log -1 --format='%h %cd' --date=format:'%m-%d %H:%M' "$ref")"
  git -C $P/$repo grep -n -I -E -e "$PAT" "$ref" -- ':!docs' ':!*.md' ':!*/dist/*' ':!*.json' ':!*.min.*' ':!*.html' ':!vendor' | sed "s|^$ref:||" | cut -c1-230 || true
done < "$H/refs.txt"
echo "== gregg (no commit)"; cd $P/gregg && { git grep --no-index -n -I -E -e "$PAT" -- ':!node_modules' ':!*/node_modules/*' ':!dist' ':!*.md' ':!*.json' ':!*.html' 2>/dev/null | grep -v node_modules | cut -c1-230 || true; }
