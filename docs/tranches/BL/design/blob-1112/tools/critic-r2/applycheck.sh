#!/usr/bin/env bash
# applycheck.sh: git apply --check of each row patch on three bases, alone and in
# LANDING's order, against a scratch index (no working tree is touched).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees
SCR=/private/tmp/claude-504/s/988127592248/scratchpad
ORDER="121 209 124 127c 127b 127a 127d 126 126b 122"
check() { # tree base-commit label
    local tree=$1 c=$2 label=$3
    [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || exit 9
    echo "== $label ($c)"
    local alone="" 
    for r in $ORDER; do
        export GIT_INDEX_FILE=$SCR/idx-$label
        git -C "$tree" read-tree "$c"
        if git -C "$tree" apply --cached --check "$D/row-$r.patch" 2>/dev/null; then alone="$alone $r:ok"; else alone="$alone $r:NO"; fi
    done
    echo "alone:$alone"
    export GIT_INDEX_FILE=$SCR/idx-$label
    git -C "$tree" read-tree "$c"
    local inorder=""
    for r in $ORDER; do
        if git -C "$tree" apply --cached "$D/row-$r.patch" 2>/dev/null; then inorder="$inorder $r:ok"; else inorder="$inorder $r:NO"; fi
    done
    echo "in order:$inorder"
    rm -f "$SCR/idx-$label"
    unset GIT_INDEX_FILE
}
check $T/crit2-base 6f83567 r1120
check $T/crit2-1112 dc8f2d0 r1112
check $T/crit2-1112 637d0ac r1112-ports
