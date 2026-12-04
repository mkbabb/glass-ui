#!/usr/bin/env bash
# export.sh <stack-tree> <base-tree>...: writes each row commit of <stack-tree> as
# <row>.patch in the lane folder, then checks every patch on a fresh clone of each base
# given: alone, and in the stack's order.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
ST=$1; shift
case "$ST" in "$DIR/trees"/*) ;; *) echo "refused: $ST" >&2; exit 9 ;; esac
[ "$(git -C "$ST" rev-parse --show-toplevel)" = "$ST" ]
rows=$(git -C "$ST" log --reverse --format='%h %s' | awk '$2 ~ /^row-/ {print $1":"$2}')
for r in $rows; do
    h=${r%%:*} name=${r#*:}
    git -C "$ST" diff "$h~1" "$h" > "$DIR/$name.patch"
    echo "wrote $name.patch ($(wc -l < "$DIR/$name.patch") lines)"
done
for base in "$@"; do
    [ "$(git -C "$base" rev-parse --show-toplevel)" = "$base" ]
    for r in $rows; do
        name=${r#*:}
        if git -C "$base" apply --check "$DIR/$name.patch" 2>/dev/null; then a=alone-ok; else a=alone-NO; fi
        echo "$(basename "$base") $name $a"
    done
    tmp=$DIR/trees/chk-$(basename "$base")
    [ ! -e "$tmp" ]
    git clone -q "$base" "$tmp"
    [ "$(git -C "$tmp" rev-parse --show-toplevel)" = "$tmp" ]
    for r in $rows; do
        name=${r#*:}
        if git -C "$tmp" apply "$DIR/$name.patch" 2>/dev/null; then echo "$(basename "$base") $name stacked-ok"; else echo "$(basename "$base") $name stacked-NO"; fi
    done
    rm -rf "$tmp"
done
