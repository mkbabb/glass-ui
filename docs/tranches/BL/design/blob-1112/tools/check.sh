#!/usr/bin/env bash
# check.sh: every row patch on each head, alone and in LANDING's order, on trees/alone
# (reset to each head in turn; git -C on its own root). Heads: the 11.2.0 base,
# release/11.1.2's head, and that head over the ports lane's 11.1.x order.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/alone
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
git -C "$T" fetch -q "$D/trees/b1112p" HEAD
tip=$(git -C "$T" rev-parse FETCH_HEAD)
heads="base:$(git -C "$D/trees/base" rev-parse HEAD) 11.1.2-head:$(git -C "$T" rev-parse "$tip~22") 11.1.2-head+ports:$(git -C "$T" rev-parse "$tip~10")"
rows="121 209 124 127c 127b 127a 127d 126 126b 122"
reset() { git -C "$T" reset -q --hard "$1"; git -C "$T" clean -q -fd -e node_modules; }
for h in $heads; do
    name=${h%%:*} ref=${h#*:}
    reset "$ref"
    line="$name ($(git -C "$T" log -1 --format=%s "$ref")) alone:"
    for r in $rows; do
        if git -C "$T" apply --check "$D/row-$r.patch" 2>/dev/null; then line="$line $r"; else line="$line [$r no]"; fi
    done
    line="$line | in order:"
    for r in $rows; do
        if git -C "$T" apply "$D/row-$r.patch" 2>/dev/null; then line="$line $r"; else line="$line [$r no]"; fi
    done
    echo "$line"
done
reset "$(git -C "$D/trees/base" rev-parse HEAD)"
