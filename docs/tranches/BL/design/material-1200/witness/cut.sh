#!/bin/bash
# cut.sh: rows/01..10 and cure.patch from master's ten commits, cure-on-ahead.patch from the two stacks; proves the rows add up and the patch applies to 11.5.0
set -e
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$M/trees/t; B=4684008; N=(z13 h1 h2 h5 csb shadow-card primary tests gates docs)
test -d "$T/.git"; cs=($(git -C "$T" rev-list --reverse $B..master)); [ ${#cs[@]} = 10 ]
P=(--binary --full-index); i=0
for c in "${cs[@]}"; do n=$(printf %02d $((i+1)))-${N[$i]}; s=$(git -C "$T" log -1 --format=%s "$c"); [ "$s" = "${N[$i]}" ] || { echo "row $n is '$s'"; exit 1; }; git -C "$T" diff "${P[@]}" "$c~" "$c" > "$M/rows/$n.patch"; i=$((i+1)); done
git -C "$T" diff "${P[@]}" $B master > "$M/cure.patch"; git -C "$T" diff "${P[@]}" ahead onahead > "$M/cure-on-ahead.patch"
D=$(mktemp -d "$1/prove.XXXX"); git -C /Users/mkbabb/Programming/glass-ui archive 222fe6487 -- . ':!docs' | tar -x -C "$D"; cd "$D"; git init -q; git add -A; git apply --index --check "$M/cure.patch" && echo "cure.patch applies to 222fe6487"
for p in "$M"/rows/[01]*.patch; do git apply --index "$p"; done; a=$(git write-tree); git read-tree --empty; rm -rf "${D:?}"/*; cd /
b=$(git -C "$T" rev-parse master^{tree}); echo "rows give $a, master is $b"; rm -rf "$D"
cd "$M"; for f in cure.patch cure-on-ahead.patch rows/*.patch; do echo "| \`$f\` | \`$(shasum -a 256 "$f" | cut -c1-12)…\`, $(stat -f '%z bytes, %Sm' -t '%m-%d %H:%M:%S' "$f") |"; done
