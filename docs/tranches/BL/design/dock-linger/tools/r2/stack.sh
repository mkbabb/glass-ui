#!/usr/bin/env bash
# stack.sh <rev> <cure.patch>: how the cure applies with the rows around it in rc.5, before
# and after each, on an archive of release/11.2.0 at <rev> (without docs/) in trees/r2stk,
# its own git root. Each step is a tagged commit there; each check a `git apply --check`.
# rc.5's order (atlas-minor's LANDING): MB-08, GM-12, M-26, M-5, M-4, M-11-dialog, then
# this row; the touch-press row and the atlas relay's G-1 are read beside it.
set -euo pipefail
REV="$1"; CU="$2"
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=$L/trees/r2stk
MB=$D/sheet-rows/cure.patch; AM=$D/atlas-minor/cure.patch
GM=$D/dock-rail/rows/GM-12.patch; M26=$D/capsule-slot/rows/M-26.patch
TP=$D/dock-press-1204/rows/press-1120.patch; G1=$D/atlas-relay-1204/rows/G-1.patch
I26="--include=src/components/dock/composables/useDockState.ts --include=src/components/dock/README.md"
for p in "$MB" "$AM" "$GM" "$M26" "$TP" "$G1" "$CU"; do echo "$(shasum -a 256 "$p" | cut -c1-16)  ${p#$D/}"; done
[ -e "$S" ] && { echo "exists: $S"; exit 1; }
mkdir -p "$S"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$REV" ':(exclude)docs' | tar -x -C "$S"
git -C "$S" init -q
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || { echo "not its own root"; exit 1; }
c() { git -C "$S" add -A && git -C "$S" -c user.name=s -c user.email=s@l commit -qm "$1" && git -C "$S" tag "$1"; }
chk() { if git -C "$S" apply --check ${3:-} "$2" 2>/dev/null; then echo "  $1: applies"; else echo "  $1: does NOT apply: $(git -C "$S" apply --check ${3:-} "$2" 2>&1 | head -1)"; fi; }
rchk() { if git -C "$S" apply -R --check "$2" 2>/dev/null; then echo "  $1: reverses"; else echo "  $1: does not reverse"; fi; }
at() { test -d "$S/.git"; git -C "$S" reset -q --hard "$1"; git -C "$S" clean -qfd; echo "on $1:"; }
tree() { git -C "$S" rev-parse "$1^{tree}" | cut -c1-8; }
c base
git -C "$S" apply "$MB"; c mb
echo "on mb (MB-08):"; chk GM-12 "$GM"; chk "M-26 whole" "$M26"; chk atlas-minor "$AM"; chk cure "$CU"
git -C "$S" apply "$AM"; c am
echo "on am (MB-08, atlas-minor; the cure's base):"; chk GM-12 "$GM"; chk "M-26 whole" "$M26"; chk "M-26's two shared files" "$M26" "$I26"; chk touch-press "$TP"; chk G-1 "$G1"; chk cure "$CU"
git -C "$S" apply "$CU"; c amc
echo "on amc (+ cure):"; chk "GM-12 after" "$GM"; chk "M-26 whole after" "$M26"; chk "M-26's two shared files after" "$M26" "$I26"; chk "touch-press after" "$TP"; chk "G-1 after" "$G1"; rchk cure "$CU"
at mb; git -C "$S" apply "$GM"; c mbg
echo "on mbg (MB-08, GM-12):"; chk "M-26 whole" "$M26"; chk "M-26's two shared files" "$M26" "$I26"; chk atlas-minor "$AM"; chk cure "$CU"
git -C "$S" apply $I26 "$M26"; c mbgm
git -C "$S" apply "$AM"; c mbgma
echo "on mbgma (MB-08, GM-12, M-26's two shared files, atlas-minor: rc.5's order to here):"; chk cure "$CU"
git -C "$S" apply "$CU"; c mbgmac
echo "on mbgmac (+ cure):"; rchk cure "$CU"; rchk GM-12 "$GM"; chk touch-press "$TP"; chk G-1 "$G1"
at amc; git -C "$S" apply "$GM"; c amcg
git -C "$S" apply $I26 "$M26"; c amcgm
echo "cure first, then GM-12 and M-26's two files: tree $(tree amcgm); rc.5's order: tree $(tree mbgmac); same: $([ "$(tree amcgm)" = "$(tree mbgmac)" ] && echo yes || echo no)"
at mbgmac; git -C "$S" apply "$TP"; git -C "$S" apply "$G1"; c full
echo "full (rc.5's order, then touch-press and G-1): tree $(tree full)"
git -C "$S" log --oneline full | head -12
# M-26 whole, where it applies (its re-cut sits on GM-12): rc.5's order in full.
at mbg
if git -C "$S" apply --check "$M26" 2>/dev/null; then
    git -C "$S" apply "$M26"; c mbgW
    git -C "$S" apply "$AM"; c mbgWa
    echo "on mbgWa (MB-08, GM-12, M-26 whole, atlas-minor: rc.5's order to here):"; chk cure "$CU"
    git -C "$S" apply "$CU"; c mbgWac
    echo "on mbgWac (+ cure):"; rchk cure "$CU"; rchk "M-26 whole" "$M26"; chk touch-press "$TP"; chk G-1 "$G1"
    at amcg; echo "  on amcg (cure, then GM-12): M-26 whole $(git -C "$S" apply --check "$M26" 2>/dev/null && echo applies || echo 'does NOT apply')"
    git -C "$S" apply "$M26"; c amcgW
    echo "cure first, then GM-12 and M-26 whole: tree $(tree amcgW); rc.5's order: tree $(tree mbgWac); same: $([ "$(tree amcgW)" = "$(tree mbgWac)" ] && echo yes || echo no)"
    at mbgWac; git -C "$S" apply "$TP"; git -C "$S" apply "$G1"; c fullW
    echo "fullW (rc.5's order with M-26 whole, then touch-press and G-1): tree $(tree fullW)"
fi
