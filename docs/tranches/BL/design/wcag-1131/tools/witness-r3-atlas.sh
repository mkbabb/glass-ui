#!/usr/bin/env bash
# witness-r3-atlas.sh: round 3's atlas witness, atlas's own recolour and elevation over glass
# (harness site=atlas). Starts after the wedding witness has ended (its end mark in runs.log),
# since the builds replace the pages that run serves. One heavy build of v11.3.0, of the
# mix-crash row with the cure, and of the cure; the mix page compared file by file with the
# cure's; then Chromium (browser pool) reads v11.3.0 and the cure, then WebKit (--exclusive
# webkit) the same. One guarded call at a time. Run from a shell, not inside guarded.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/t
G=~/.claude/guard/guarded
MX=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
log() { echo "$(date '+%F %T') witness r3 atlas: $*" >> "$D/logs/runs.log"; }
until grep -q 'R3-WITNESS-END' "$D/logs/runs.log"; do perl -e 'select(undef,undef,undef,10)'; done
log "builds queued (heavy)"
$G --timeout 20 -- bash "$D/tools/builds.sh" base: "mix:$MX,$D/cure.patch" "cure:$D/cure.patch" > "$D/logs/guard.builds.r3a.txt" 2>&1 || { log "builds rc=$?"; exit 1; }
if diff -r -q "$T/dist-mix" "$T/dist-cure" > "$D/logs/dist-mix-vs-cure.r3a.txt" 2>&1; then
  echo "dist-mix and dist-cure: identical, file by file" >> "$D/logs/dist-mix-vs-cure.r3a.txt"
fi
log "builds ended; $(tail -1 "$D/logs/dist-mix-vs-cure.r3a.txt"); Chromium chain queued"
$G --timeout 30 -- bash -c "set -e; bash $D/tools/cells.sh base 4674 atlas chromium; bash $D/tools/cells.sh cure 4675 atlas chromium" > "$D/logs/guard.chromium.r3a.txt" 2>&1 || log "Chromium chain rc=$?"
log "Chromium chain ended; WebKit chain queued on the exclusive lock"
$G --timeout 30 --exclusive webkit -- bash -c "set -e; bash $D/tools/cells.sh base 4684 atlas webkit; bash $D/tools/cells.sh cure 4685 atlas webkit" > "$D/logs/guard.webkit.r3a.txt" 2>&1 || log "WebKit chain rc=$?"
log "WebKit chain ended (R3A-WITNESS-END)"
