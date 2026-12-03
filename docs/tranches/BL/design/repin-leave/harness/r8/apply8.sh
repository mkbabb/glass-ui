#!/usr/bin/env bash
# apply8.sh (repin-leave round 8): the landing form on the heads cut since round 7, 11.1.4
# (dc0b47007) and 11.2.0-rc.3 (d515ec44b), in a scratch git index (git apply --cached, no
# fuzz; no tree is touched): alone; whether the rows round 7 listed are in each head (a reverse
# check); and beside the rows still named for 11.2.0, in both orders, with the files each pair
# shares. Logs: harness/r8/logs/apply8.txt.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
export SCRATCH="${SCRATCH:?set SCRATCH}"
REPO=/Users/mkbabb/Programming/glass-ui
RL=$(cd ../.. && pwd); BL=$(cd ../../../.. && pwd); C6=$RL/critic6
LAND=$RL/landing.patch
P=$BL/design/m1-ports; A=$BL/design/m1-asks; DH=$BL/design/dock-hover; AM=$BL/design/atlas-minor/rows
RC3=("$P/M-8.patch" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$P/M-11.patch" "$P/M-12.patch" "$P/M-25.patch" "$BL/design/slider-tint/G-RC1-7.patch" "$A/M-13.over-M-10.patch")
NEXT=("press-idle|$DH/press-idle.patch" "M-11-dialog|$P/M-11-dialog.patch" "M-4.over-phone|$AM/5-M-4.over-phone.patch" "M-5|$AM/4-M-5.patch" "M-5.over-repin|$AM/4-M-5.over-repin.patch")
files() { grep '^diff --git' "$1" | sed 's#.* b/##' | sort -u; }
shared() { comm -12 <(files "$1") <(files "$2") | tr '\n' ' '; }
IDX="$SCRATCH/r8-rev-index-$$"
inhead() { GIT_INDEX_FILE="$IDX" git -C "$REPO" read-tree "$1"
  if GIT_INDEX_FILE="$IDX" git -C "$REPO" apply --cached --check -R --whitespace=nowarn "$2" 2>/dev/null; then echo "  $(basename "$2"): in $1 (reverses clean)"
  else echo "  $(basename "$2"): not in $1 as cut"; fi; }
{
echo "# $(date '+%F %T')"
echo "## the heads"
for b in release/11.1.2 release/11.2.0; do echo "$b: $(git -C "$REPO" log -1 --format='%h %ci %s' "$b" | cut -c1-90)"; done
echo "## the patches read"
for p in "$LAND" "$DH/cure.patch" "${RC3[@]}" "${NEXT[@]#*|}"; do echo "$(shasum -a 256 "$p" | cut -c1-8) $(date -r "$p" '+%b %d %H:%M') ${p#$BL/}"; done
echo "## the landing form alone"
for h in dc0b47007 d515ec44b; do $C6/stack7.sh "$h" "$LAND"; done
echo "## round 7's rows, in the heads"
inhead dc0b47007 "$DH/cure.patch"
for p in "${RC3[@]}"; do inhead d515ec44b "$p"; done
rm -f "$IDX"
echo "## the rows still named for 11.2.0, beside the landing form on d515ec44b, both orders"
$C6/compose6c.sh d515ec44b "$LAND" "${NEXT[@]}"
echo "## M-11-dialog after M-4 (its stated order), then the landing form; and the landing form first"
$C6/stack7.sh d515ec44b "$AM/5-M-4.over-phone.patch" "$P/M-11-dialog.patch" "$LAND"
$C6/stack7.sh d515ec44b "$LAND" "$AM/5-M-4.over-phone.patch"
echo "## the files the landing form shares with each"
for row in "${NEXT[@]}"; do echo "${row%%|*}: $(shared "$LAND" "${row#*|}")"; done
} > logs/apply8.txt 2>&1
echo done
