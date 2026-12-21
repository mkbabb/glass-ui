#!/usr/bin/env bash
# h3m14m.sh <engine>: MEASURE-13 part M, m12m/h3m.sh on the one tree (.s13-tree, dist-s13, hdist-s13, wdist-s13); its header: h3m.sh <engine>: MEASURE-12 part M, part H.3's remaining cells on the one build (m12/b8.sh's lines), run INSIDE one
# guarded run (WebKit: --exclusive webkit, 2287), one browser at a time: row128 (fine, coarse), `:443`'s steps on the
# demo page and its crop on the harness pages, `:1386`'s cell on the harness pages, the grid's read (WebKit), and the
# corner's three shapes with RU-260's arms read (armsread on the tip). Logs logs/m14m-h3-*.<engine>.*; crops crops-m12/m14m-*.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E="$1"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
C="$H/../crops-m12/m14m"; mkdir -p "$C"; cd "$H"
echo "== $(date +%T) row128"; bash m12/serve12.sh "$T" dist-s13 5611 -- bash -c "node m12/row128.mjs 5611 $C/row128 $L/m14m-row128-fine.$E.json --engine $E --cell fine; node m12/row128.mjs 5611 $C/row128 $L/m14m-row128-coarse.$E.json --engine $E --cell coarse" > "$L/m14m-h3-row128.$E.txt" 2>&1
echo "== $(date +%T) 443 steps"; bash m12/serve12.sh "$T" dist-s13 5611 -- node m12/p443.mjs steps 5611 "$L/m14m-p443-steps.$E.json" --engine "$E" > "$L/m14m-h3-steps.$E.txt" 2>&1
echo "== $(date +%T) 443 crop"; bash m12/hserve12.sh "$T" hdist-s13 5614 -- node m12/p443.mjs crop 5614 "$C/p443" "$L/m14m-p443-crop.$E.json" --engine "$E" > "$L/m14m-h3-h443.$E.txt" 2>&1
echo "== $(date +%T) 1386"; bash m12/hserve12.sh "$T" hdist-s13 5614 -- node m12/c1386.mjs 5614 "$L/m14m-c1386.$E.json" --engine "$E" > "$L/m14m-h3-h1386.$E.txt" 2>&1
[ "$E" = webkit ] && { echo "== $(date +%T) grid"; bash m12/serve12.sh "$T" dist-s13 5611 -- node m12/gridread12.mjs 5611 "$C/grid-webkit" "$L/m14m-grid.webkit.json" --engine webkit > "$L/m14m-h3-grid.webkit.txt" 2>&1; }
echo "== $(date +%T) arms"; node m12/armsread.mjs "$E" "tip=$T/wdist-s13" > "$L/m14m-h3-arms.$E.txt" 2>&1
echo "== $(date +%T) done"
