#!/usr/bin/env bash
# webkit-c.sh: the critic's cells in WebKit (engine.sh's first three). Run it under guarded
# --exclusive webkit.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
cd "$HERE" || exit 1
node probe-c.mjs webkit "$R/webkit-c.json" rim,arim,run,kfocus,focus,veil r4-base,r5-cure; echo "webkit -c exit $?"
node probe-c.mjs webkit "$R/webkit-c-r3.json" veil r4-cure; echo "webkit -c-r3 exit $?"
node probe-c.mjs webkit "$R/webkit-c-o29.json" rim,arim o29-base,r5-o29; echo "webkit -c-o29 exit $?"
