#!/usr/bin/env bash
# capsule-now.sh (round 12): the capsule slot's rows/M-26.patch as it stands now, over this round's GM-12 and over
# round 11's, each on trees/b12-base (release/11.2.0 at b172fbfed), in a scratch index; appended to
# readings/r12/capsule-over-gm12.txt with the time, the patch's sha256 and, over this round's, the merged tree and
# the lines where the copy is placed, its CSS animations cancelled and its fade begun.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
B=$L/trees/b12-base
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/rows/M-26.patch
T=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/m26.XXXX); trap 'rm -rf "$T"' EXIT
export GIT_INDEX_FILE=$T/index
F=src/components/dock/composables/dockMorphMeasure.ts
{
echo "== $(date +%T) M-26 now $(shasum -a 256 "$C" | cut -c1-16) ($(stat -f %Sm -t %T "$C"))"
for row in "this round:$L/cure.patch" "round 11:$L/r11/cure.patch"; do
    name=${row%%:*}; p=${row#*:}
    git -C "$B" read-tree HEAD
    git -C "$B" apply --cached "$p"
    if git -C "$B" apply --cached "$C" 2>"$T/err"; then
        tree=$(git -C "$B" write-tree)
        echo "over GM-12 $name: applies; tree $tree"
        if [ "$name" = "this round" ]; then
            git -C "$B" cat-file -p "$tree:$F" | grep -n -E 'region\.after\(ghost\)|css\.cancel\(\)|fadeOut\(ghost|showsNow\) continue' | sed 's/^/  /'
        fi
    else
        echo "over GM-12 $name: does not apply"; head -3 "$T/err" | sed 's/^/  /'
    fi
done
} >> "$L/readings/r12/capsule-over-gm12.txt"
tail -8 "$L/readings/r12/capsule-over-gm12.txt"
