#!/usr/bin/env bash
# export.sh <stack-tree>: writes each row commit of <stack-tree> (commits whose subject
# starts "row-") as <row>.patch in the lane folder.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
ST=$1
case "$ST" in "$D/trees"/*) ;; *) echo "refused: $ST" >&2; exit 9 ;; esac
[ "$(git -C "$ST" rev-parse --show-toplevel)" = "$ST" ]
git -C "$ST" log --reverse --format='%h %s' | awk '$2 ~ /^row-/ {print $1, $2}' | while read -r h name; do
    git -C "$ST" diff "$h~1" "$h" > "$D/$name.patch"
    echo "wrote $name.patch ($(wc -l < "$D/$name.patch") lines)"
done
