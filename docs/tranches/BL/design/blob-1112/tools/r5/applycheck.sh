#!/usr/bin/env bash
# applycheck.sh: git apply --check of each row patch, alone and in LANDING's order,
# against a scratch index (no working tree is touched), on three heads: release/11.2.0's
# head (trees/r5base, 49cc730ea, the five landed rows in it), release/11.1.2's head and that head
# over the ports lane's 11.1.x order (both commits of trees/b1112p, read only).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees
SCR=/private/tmp/claude-504/s/988127592248/scratchpad
mkdir -p "$SCR"
check() { # tree base-commit label order...
    local tree=$1 c=$2 label=$3; shift 3
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || exit 9
    echo "== $label ($(git -C "$tree" log -1 --format='%h %s' "$c"))"
    export GIT_INDEX_FILE=$SCR/idx-r5-$label
    local alone="" inorder=""
    for r in "$@"; do
        git -C "$tree" read-tree "$c"
        if git -C "$tree" apply --cached --check "$D/row-$r.patch" 2>/dev/null; then alone="$alone $r:ok"; else alone="$alone $r:NO"; fi
    done
    echo "alone:$alone"
    git -C "$tree" read-tree "$c"
    for r in "$@"; do
        if git -C "$tree" apply --cached "$D/row-$r.patch" 2>/dev/null; then inorder="$inorder $r:ok"; else inorder="$inorder $r:NO"; fi
    done
    echo "in order:$inorder"
    unset GIT_INDEX_FILE
    rm -f "$SCR/idx-r5-$label"
}
check "$T/r5base" "$(git -C "$T/r5base" log --format=%H --grep="^base 49cc730ea" -1)" r1120 209 124 127c 127a 127d-test
ALL="121 209 124 127c 127b 127a 127d 127d-test 126 126b 122"
check "$T/b1112p" "$(git -C "$T/b1112p" log --format=%h --grep='^base 7d760cd54' -1)" r1112 $ALL
check "$T/b1112p" "$(git -C "$T/b1112p" log --format=%h --grep='^ports 64a' -1)" r1112-ports $ALL
