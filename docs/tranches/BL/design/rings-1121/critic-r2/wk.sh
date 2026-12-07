#!/usr/bin/env bash
# wk.sh: every WebKit read in one hold of the WebKit lock, each script one browser in turn:
# the selected-Chip inks, the rows named by their words, then the ring sweep (motion on).
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/critic-r2 || exit 1
node inks2.mjs webkit readings/inks2-webkit.json; echo "inks2 rc=$?"
node rows2.mjs webkit readings/rows2-webkit.json; echo "rows2 rc=$?"
node probe.mjs webkit readings/webkit.json 0 0; echo "probe rc=$?"
