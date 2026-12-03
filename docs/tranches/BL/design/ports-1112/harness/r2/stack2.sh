#!/usr/bin/env bash
# stack2.sh <tree> <sibling.patch>...: for every ports row patch and every sibling patch
# that touch a common file, runs `git apply --check` both ways in <tree> (a round-2 tree
# under trees/, its own git root): the sibling over the row, and the row over the
# sibling. Each way applies the first patch to the working tree, checks the second, and
# puts the tree back with `git -C <tree> checkout -f` and the first patch's new files
# removed. A row cut over another row (52a over 44) takes that row first.
source "$(dirname "$0")/lib.sh"
set +e +o pipefail   # a check that fails is a reading, not an abort
P="$1"; shift
[ -d "$P/.git" ] || { echo "no tree at $P"; exit 9; }
D="$R2/patches"
ROWS="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 146-range-end-and-command-field-rings 64a-dock-holds-under-resting-pointer"
files() { grep -E '^\+\+\+ b/' "$1" | sed 's#^+++ b/##' | sort -u; }
added() { grep -B1 -E '^--- /dev/null' "$1" >/dev/null 2>&1 && awk '/^--- \/dev\/null/{getline; sub(/^\+\+\+ b\//,""); print}' "$1"; }
reset() { t "$P" checkout -q -f -- . ; for f in "$@"; do rm -f "$P/$f"; done; }
pre() { case "$1" in 52a-*) echo "$D/44-select-chevron-own-trigger.patch" ;; esac; }
for s in "$@"; do
    shared=0
    for r in $ROWS; do
        rp="$D/$r.patch"
        common=$(comm -12 <(files "$rp") <(files "$s") | tr '\n' ' ')
        [ -n "$common" ] || continue
        shared=1
        new=$( { added "$rp"; added "$s"; [ -n "$(pre "$r")" ] && added "$(pre "$r")"; } | sort -u)
        reset $new
        for q in $(pre "$r"); do t "$P" apply "$q"; done
        t "$P" apply "$rp" 2>/dev/null && { t "$P" apply --check "$s" 2>/dev/null && a="sibling over row: ok" || a="sibling over row: CONFLICT"; } || a="row does not apply here"
        reset $new
        if t "$P" apply "$s" 2>/dev/null; then
            for q in $(pre "$r"); do t "$P" apply "$q" 2>/dev/null; done
            t "$P" apply --check "$rp" 2>/dev/null && b="row over sibling: ok" || b="row over sibling: CONFLICT"
        else
            b="sibling does not apply here"
        fi
        reset $new
        echo "${r%%-*} x $(basename "$s") [$common]: $a; $b"
    done
    [ "$shared" = 1 ] || echo "no row shares a file with $s"
done
exit 0
