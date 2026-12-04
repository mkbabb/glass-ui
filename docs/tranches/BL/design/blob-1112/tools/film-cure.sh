#!/usr/bin/env bash
# film-cure.sh: row 121's browser film of the cure, the hero at rest for 30 s (past the
# beat the base filmed at 19.9 s), on Chromium's GPU lane, then in WebKit.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=~/.claude/guard/guarded
$G --timeout 10 -- $D/tools/run.sh $D/tools/film.mjs chromium-gpu $D/readings/film-cure-chromium-gpu.json cure hero 30
node $D/tools/analyze-film.mjs $D/readings/film-cure-chromium-gpu.json > $D/readings/film-cure-chromium-gpu.log
$G --exclusive webkit --timeout 10 -- $D/tools/run.sh $D/tools/film.mjs webkit $D/readings/film-cure-webkit.json cure hero 30
node $D/tools/analyze-film.mjs $D/readings/film-cure-webkit.json > $D/readings/film-cure-webkit.log
echo film-done
