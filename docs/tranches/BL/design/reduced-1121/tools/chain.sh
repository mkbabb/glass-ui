#!/usr/bin/env bash
# chain.sh <tag>: the witness matrix, Chromium then Playwright WebKit (under the machine's WebKit lock), one
# after the other, each one guarded browser run; trees base and cure, light and dark, reduce and no-preference.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
TAG="${1:-r1}"; R=$L/readings/$TAG; mkdir -p "$R"
CELLS=dialog,sheet,dsheet,tooltip,accordion,fadeless,scrim,aurora,specular,pair,toggle,menurow,vt-rerank,vt-zoom,expand,dock-vs,dock-vf,dock-ps,submenu,theme
cd "$L/tools" || exit 1
echo "$(date '+%F %T') chromium queued"
$G --timeout 40 -- node probe.mjs chromium "$R/chromium.json" base,${TREE:-cure} "$CELLS" light,dark reduce,no-preference > "$R/chromium.log" 2>&1
echo "$(date '+%F %T') chromium rc=$?"
echo "$(date '+%F %T') webkit queued"
$G --exclusive webkit --timeout 40 -- node probe.mjs webkit "$R/webkit.json" base,${TREE:-cure} "$CELLS" light,dark reduce,no-preference > "$R/webkit.log" 2>&1
echo "$(date '+%F %T') webkit rc=$?"
