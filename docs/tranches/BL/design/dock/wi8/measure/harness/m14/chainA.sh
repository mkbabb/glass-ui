#!/usr/bin/env bash
# chainA.sh: MEASURE-14 part H.4, RU-382's dark step, one guarded run at a time: Chromium three takes (deciding), WebKit
# one take (printed), and the 6 % press layer under Reduce Motion in Chromium (printed). A VOID run (exit 86) is taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
r fivey chromium $T dist-s13 5641 -- node m14/fivey14.mjs 5641 ../logs/m14/fivey.chromium.json --takes 3 > ../logs/m14/fivey.chromium.txt 2>&1
r fivey-reduce chromium $T dist-s13 5641 -- node m14/fivey14.mjs 5641 ../logs/m14/fivey-reduce.chromium.json --takes 1 --reduce > ../logs/m14/fivey-reduce.chromium.txt 2>&1
r fivey webkit $T dist-s13 5641 -- node m14/fivey14.mjs 5641 ../logs/m14/fivey.webkit.json --engine webkit --takes 1 > ../logs/m14/fivey.webkit.txt 2>&1
echo done > ../logs/m14/chainA.done
