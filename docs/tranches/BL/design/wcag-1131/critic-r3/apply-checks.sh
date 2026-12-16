#!/usr/bin/env bash
# Round 3 critic: each row alone on v11.3.0, rows 1-9 against cure.patch, and cure.patch on
# the mix-crash row (--check, then --3way). Leaves the tree's index and worktree at v11.3.0.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
C=$R/trees/c1
MIX=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch
OUT=$R/critic-r3/logs/apply-checks.txt
test -d "$C/.git"
g() { git -C "$C" "$@"; }
T0=$(g write-tree)
echo "$(date '+%F %T') base index tree $T0" > "$OUT"
test -z "$(g diff --name-only)"
echo "mix row: $(ls -lT "$MIX" | awk '{print $5, $6, $7, $8, $9}') sha256 $(shasum -a 256 "$MIX" | cut -c1-12)" >> "$OUT"
for p in "$R"/rows/*.patch; do
  if g apply --check "$p" 2>>"$OUT"; then echo "alone ok  $(basename "$p")" >> "$OUT"; else echo "alone FAIL $(basename "$p")" >> "$OUT"; fi
done
# rows 1-9 in order, against cure.patch
for p in "$R"/rows/*.patch; do g apply "$p"; done
g diff > "$R/critic-r3/logs/rows-stacked.diff"
if cmp -s "$R/critic-r3/logs/rows-stacked.diff" "$R/cure.patch"; then echo "rows 1-9 == cure.patch byte for byte" >> "$OUT"; else echo "rows 1-9 DIFFER from cure.patch" >> "$OUT"; fi
g apply --numstat "$R/cure.patch" | awk '{a+=$1; d+=$2; n++} END {print "cure.patch numstat: " n " files, +" a " -" d}' >> "$OUT"
g apply -R "$R/cure.patch"
test -z "$(g diff --name-only)"
# the mix-crash row first, then cure.patch
g apply "$MIX"
if g apply --check "$R/cure.patch" 2>>"$OUT"; then echo "cure on mix: --check ok" >> "$OUT"; else echo "cure on mix: --check FAIL" >> "$OUT"; fi
g add -A -- CHANGELOG.md src/components/dock/README.md
if g apply --3way "$R/cure.patch" >>"$OUT" 2>&1; then echo "cure on mix: --3way ok" >> "$OUT"; else echo "cure on mix: --3way FAIL" >> "$OUT"; fi
g diff --cached --name-only | sort > "$R/critic-r3/logs/mix-cure.files.txt"
if g ls-files -u | grep -q .; then echo "unmerged entries present" >> "$OUT"; else echo "no unmerged entries" >> "$OUT"; fi
echo "$(date '+%F %T') stack left in worktree: mix row + cure (index reset to base below)" >> "$OUT"
g read-tree "$T0"
echo "index back at $(g write-tree)" >> "$OUT"
