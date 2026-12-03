#!/usr/bin/env bash
# apply7.sh (repin-leave round 7): where the landing form and the cure apply, in a scratch git
# index (git apply --cached, no fuzz; no tree is touched), through the round-6 critic's
# critic6/stack7.sh (patches in order) and critic6/compose6c.sh (a patch alone, then beside
# each lane's in both orders), and which files each pair shares. Logs: harness/r7/logs/apply7.txt.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
export SCRATCH="${SCRATCH:?set SCRATCH}"
RL=$(cd ../.. && pwd); BL=$(cd ../../../.. && pwd); C6=$RL/critic6
LAND=$RL/landing.patch; CURE=$RL/cure.patch
P=$BL/design/m1-ports; A=$BL/design/m1-asks; DH=$BL/design/dock-hover
RC3=("$P/M-8.patch" "$P/M-9.over-dock-frames.patch" "$P/M-10.over-dock-frames.patch" "$P/M-11.patch" "$P/M-12.patch" "$P/M-25.patch" "$BL/design/slider-tint/G-RC1-7.patch" "$A/M-13.over-M-10.patch")
M4=$BL/design/atlas-minor/rows/5-M-4.over-phone.patch
files() { grep '^diff --git' "$1" | sed 's#.* b/##' | sort -u; }
shared() { comm -12 <(files "$1") <(files "$2") | tr '\n' ' '; }
{
echo "# $(date '+%F %T')"
echo "## the patches read"
for p in "$LAND" "$CURE" "$DH/cure.patch" "$DH/press-idle.patch" "${RC3[@]}" "$M4"; do echo "$(shasum -a 256 "$p" | cut -c1-8) $(date -r "$p" '+%b %d %H:%M') ${p#$BL/}"; done
echo "## the landing form alone"
$C6/stack7.sh 330a187a5 "$LAND"
$C6/stack7.sh 2ffa97b9e "$LAND"
echo "## release/11.1.2 at 330a187a5: 11.1.4's dock rows, then the landing form; and the landing form first"
$C6/stack7.sh 330a187a5 "$DH/cure.patch" "$DH/press-idle.patch" "$LAND"
$C6/stack7.sh 330a187a5 "$LAND" "$DH/cure.patch" "$DH/press-idle.patch"
echo "## release/11.2.0 at 2ffa97b9e: rc.3's rows in their landing order, then the landing form; and the landing form first"
$C6/stack7.sh 2ffa97b9e "${RC3[@]}" "$LAND"
$C6/stack7.sh 2ffa97b9e "$LAND" "${RC3[@]}"
echo "## each of those beside the landing form, both orders, on its head"
$C6/compose6c.sh 330a187a5 "$LAND" "dock-hover cure|$DH/cure.patch" "dock-hover press-idle|$DH/press-idle.patch"
$C6/compose6c.sh 2ffa97b9e "$LAND" $(for p in "${RC3[@]}"; do [ "$(basename "$p")" = M-13.over-M-10.patch ] || printf '%s ' "$(basename "$p" .patch)|$p"; done)
echo "## the files the landing form shares with each"
for p in "$DH/cure.patch" "$DH/press-idle.patch" "${RC3[@]}" "$M4"; do echo "$(basename "$p"): $(shared "$LAND" "$p")"; done
echo "## atlas-minor's M-4 over the phone, on each head, alone and beside the landing form"
$C6/stack7.sh 330a187a5 "$M4"
$C6/stack7.sh 2ffa97b9e "$M4"
$C6/stack7.sh 2ffa97b9e "$LAND" "$M4"
echo "## the cure on v11.1.1, alone and beside each lane's patch (critic6's list)"
$C6/compose6c.sh v11.1.1 "$CURE"
} > logs/apply7.txt 2>&1
echo done
