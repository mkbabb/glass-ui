#!/usr/bin/env bash
# stack.sh: how cure.patch applies with GM-12 and M-26, before and after each, on
# release/11.2.0 (b172fbfed) with MB-08 and atlas-minor's rows, in the order rc.5 lands
# them (MB-08, GM-12, M-26, M-5, M-4, M-11-dialog). A scratch tree, trees/stk, cut from
# the release checkout; each step is a commit there, each check a `git apply --check`.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/base
S=$L/trees/stk
MB=$D/sheet-rows/cure.patch; AM=$D/atlas-minor/cure.patch
GM=$D/dock-rail/rows/GM-12.patch; M26=$D/capsule-slot/rows/M-26.patch; CU=$L/cure.patch
for p in $MB $AM $GM $M26 $CU; do echo "$(shasum -a 256 "$p" | cut -c1-16)  ${p#$D/}"; done
[ -e "$S" ] && { echo "exists: $S"; exit 1; }
mkdir -p "$S"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive b172fbfed ':(exclude)docs' | tar -x -C "$S"
git -C "$S" init -q
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || { echo "not its own root"; exit 1; }
git -C "$S" add -A && git -C "$S" -c user.name=s -c user.email=s@l commit -qm b172fbfed
c() { git -C "$S" add -A && git -C "$S" -c user.name=s -c user.email=s@l commit -qm "$1"; git -C "$S" tag "$2"; }
ap() { git -C "$S" apply "$1"; }
chk() { if git -C "$S" apply --check "$2" 2>/tmp/.stk.err.$$; then echo "  $1: applies"; else echo "  $1: does NOT apply: $(head -2 /tmp/.stk.err.$$ | tr '\n' ' ')"; fi; rm -f /tmp/.stk.err.$$; }
rchk() { if git -C "$S" apply -R --check "$2" 2>/dev/null; then echo "  $1: reverses"; else echo "  $1: does not reverse"; fi; }
at() { test -d "$S/.git"; git -C "$S" reset -q --hard "$1"; git -C "$S" clean -qfd; echo "on $1:"; }
ap $MB; c "MB-08" mb
echo "on mb (MB-08 alone):"; chk GM-12 $GM; chk M-26 $M26; chk atlas-minor $AM; chk cure $CU
ap $AM; c "atlas-minor" am
echo "on am (MB-08, atlas-minor; the cure's base):"; chk GM-12 $GM; chk M-26 $M26; chk cure $CU
ap $CU; c "cure" amc
echo "on amc (the cure's base + cure):"; chk "GM-12 after the cure" $GM; chk "M-26 after the cure" $M26; rchk cure $CU
at mb; ap $GM; c "GM-12" mbg
echo "on mbg (MB-08, GM-12):"; chk M-26 $M26; chk atlas-minor $AM; chk cure $CU
ap $AM; c "atlas-minor" mbga
echo "on mbga (MB-08, GM-12, atlas-minor; rc.5's order without M-26):"; chk cure $CU; chk M-26 $M26
ap $CU; c "cure" mbgac
echo "on mbgac (+ cure):"; rchk cure $CU; rchk GM-12 $GM; chk M-26 $M26
at amc; ap $GM; c "GM-12 after cure" amcg
echo "on amcg (cure, then GM-12):"; echo "  tree equals mbgac: $([ "$(git -C "$S" rev-parse amcg^{tree})" = "$(git -C "$S" rev-parse mbgac^{tree})" ] && echo yes || echo no)"
if git -C "$S" apply --check $M26 2>/dev/null; then :; fi
echo "trees: am $(git -C "$S" rev-parse am^{tree} | cut -c1-8) amc $(git -C "$S" rev-parse amc^{tree} | cut -c1-8) mbgac $(git -C "$S" rev-parse mbgac^{tree} | cut -c1-8) amcg $(git -C "$S" rev-parse amcg^{tree} | cut -c1-8)"
