#!/usr/bin/env bash
# sites.sh: each consumer at the ref it ships from, read with git show and git grep only
# (no checkout): glass, keyframes.js and value.js as its manifests and lock pin them, and
# the lines that read what BM-3 changes. Writes readings/sites/<name>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
mkdir -p "$L/readings/sites"
P='spring-panel|ease-cartoon-punch|revealBloom|data-substrate-reveal|substrate-reveal|spring-[a-z]+-(duration|settle|arrival-duration|exit-duration)|enter-overlay-|exit-overlay-duration|route-zoom|playSpring|springKeyframes'
read_site() { # name repo ref
  local name=$1 repo=$2 ref=$3 out="$L/readings/sites/$1.txt"
  {
    echo "# $name: $repo @ $ref $(git -C "$repo" rev-parse --short "$ref") ($(git -C "$repo" log -1 --format=%cd --date=short "$ref"))"
    for m in $(git -C "$repo" ls-tree -r --name-only "$ref" | grep -E '(^|/)package\.json$' | grep -v -E 'node_modules|/docs/|evidence|\.backup'); do
      echo "## $m"; git -C "$repo" show "$ref:$m" | grep -n -E '"@mkbabb/(glass-ui|keyframes\.js|value\.js)"' ; done
    for k in $(git -C "$repo" ls-tree -r --name-only "$ref" | grep -E '(^|/)package-lock\.json$' | grep -v -E 'node_modules|/docs/|\.backup'); do
      echo "## $k"; git -C "$repo" show "$ref:$k" | grep -A1 -E '"node_modules/@mkbabb/(glass-ui|keyframes\.js|value\.js)"' | grep -E 'node_modules|"version"' | paste - - ; done
    echo "## readers"
    git -C "$repo" grep -n -I -E "$P" "$ref" -- ':!*.lock' ':!package-lock.json' ':!**/node_modules/**' ':!docs/**' ':!**/dist/**' ':!**/*.md' | sed "s#^$ref:##" | cut -c1-220
    echo "## reduced motion: layered transition utilities and motion-reduce variants (counts per file)"
    git -C "$repo" grep -c -I -E '(^|[" :])(hover:|group-hover:|focus:)?(translate-|scale-|-translate-|rotate-)[^ "]*' "$ref" -- '*.vue' '*.tsx' '*.html' ':!**/node_modules/**' ':!docs/**' 2>/dev/null | sed "s#^$ref:##" | awk -F: '$2>0' | head -40
    echo "## transition utilities"
    git -C "$repo" grep -c -I -E '(^|[" ])transition(-all|-transform)?([" ]|$)' "$ref" -- '*.vue' '*.tsx' '*.html' ':!**/node_modules/**' ':!docs/**' 2>/dev/null | sed "s#^$ref:##" | awk -F: '{s+=$2} END {print "files", NR, "occurrences", s}'
    echo "## motion-reduce"
    git -C "$repo" grep -c -I -E 'motion-reduce:|prefers-reduced-motion' "$ref" -- '*.vue' '*.tsx' '*.html' '*.css' ':!**/node_modules/**' ':!docs/**' 2>/dev/null | sed "s#^$ref:##" | awk -F: '{s+=$2} END {print "files", NR, "occurrences", s}'
  } > "$out" 2>&1
  echo "$name: $(wc -l < "$out") lines"
}
read_site sci-report /Users/mkbabb/Programming/sci-report origin/master
read_site atlas /Users/mkbabb/Programming/atlas u/lv-atlas
read_site value.js /Users/mkbabb/Programming/value.js origin/master
read_site keyframes.js /Users/mkbabb/Programming/keyframes.js origin/master
read_site fourier /Users/mkbabb/Programming/fourier-analysis origin/master
read_site daraksha /Users/mkbabb/Programming/daraksha origin/master
read_site gaggle /Users/mkbabb/Programming/gaggle origin/master
read_site hassio /Users/mkbabb/Programming/hassio-config origin/master
# Home Assistant's origin is the box itself, whose master is July's; the live line is the
# local master. gaggle's origin/master names no glass; its dashboard is on its live branches.
read_site hassio-master /Users/mkbabb/Programming/hassio-config master
read_site gaggle-tranche-c /Users/mkbabb/Programming/gaggle tranche-c
read_site gaggle-site-r-w6 /Users/mkbabb/Programming/gaggle site-r-w6
# The invitation has no remote: its master, and its newest branch.
read_site invitation-master /Users/mkbabb/Programming/wedding master
read_site invitation-r-1209 /Users/mkbabb/Programming/wedding r-1209
