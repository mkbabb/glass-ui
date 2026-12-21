#!/usr/bin/env bash
# s14/namescensus.sh: MEASURE-14 part S, S7 (ORCH-LINES-13 item 2). Read only, no build: which of the dock's 80 counted
# names (m14/names14.mjs) could go without dropping a site's use. At each site's newest committed branch (and gregg, the
# tracker and scaena by grep on their working trees), code and tests alike, `git grep` for the names part H's census and
# the v11.0.2 usage audit (audit/dock-usage/SURFACE.md) judged unused or nearly: graspHeld, isTransitioning, isHeld, an
# exposed `faces`, the root attributes of SURFACE.md's eleven, DockLayer's icon, collapsedLabel and showSwitcher. Nothing
# in any site is changed. Log: logs/s14/names-census.txt.
P=~/Programming
newest() { git -C "$1" for-each-ref --sort=-committerdate --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null | grep -v HEAD | head -1; }
PAT='graspHeld|isTransitioning|\bisHeld\b|\.faces\(|data-glass-dock-owner|data-glass-dock-portal|data-glass-dock-face|data-crossfading|data-held\b|data-backdrop-mode|<DockLayer\b[^>]*:?icon|collapsed-label|collapsedLabel|show-switcher|showSwitcher'
for spec in atlas:$P/atlas sci-report:$P/sci-report "Home Assistant:$P/hassio-config" value.js:$P/value.js keyframes.js:$P/keyframes.js fourier:$P/fourier-analysis daraksha:$P/daraksha gaggle:$P/gaggle slides:$P/slides wedding:$P/wedding speedtest:$P/speedtest parkway:$P/parkway reddit:$P/reddit k12cyber:$P/k12cyber; do
  n="${spec%%:*}"; r="${spec#*:}"; rf=$(newest "$r"); [ -z "$rf" ] && { echo "== $n: no ref"; continue; }
  echo "== $n $rf ($(git -C "$r" log -1 --format='%h %cs' "$rf"))"
  git -C "$r" grep -n -I -E "$PAT" "$rf" -- '*.vue' '*.ts' '*.tsx' '*.js' '*.mjs' '*.css' ':!**/node_modules/**' ':!**/dist/**' ':!**/www/glass/**' ':!**/tranches/**' ':!**/archive/**' ':!**/bench/**' 2>/dev/null | cut -c1-200
done
for wt in "gregg:$P/gregg/src" "the tracker:$HOME/Documents/wedding-venue-scout/dashboard/src" "scaena:$P/scaena/apps/web/src"; do
  n="${wt%%:*}"; d="${wt#*:}"; echo "== $n (working tree)"; [ -d "$d" ] && grep -rn -E "$PAT" "$d" 2>/dev/null | cut -c1-200
done
echo "== glass's own reads of an exposed member: DockLayerGroup reads DockCrossfade's faces through its ref"
git -C /Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8 grep -n 'crossfade.value?.faces' HEAD -- src/components/dock
