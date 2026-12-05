#!/usr/bin/env bash
# capsule.sh (the round-16 critic, a copy of tools/r16/capsule.sh): the capsule slot's rows/M-26.patch as it stands, over this
# round's GM-12 and over round 12's (5d289cf5, r12/cure.patch), each on the release (trees/b16-cure's root commit) in
# a scratch index; then a three-way merge of dockMorphMeasure.ts (round 12's GM-12 as the base, this round's as one
# side, round 12's with M-26 as the other; git merge-file in the scratchpad), its conflicts' places in this round's
# file. Appended to readings/critic-r16/capsule-over-gm12.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
B=$L/trees/cr16-cure
[ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ] || exit 1
ROOT=$(git -C "$B" rev-list --max-parents=0 HEAD)
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/rows/M-26.patch
T=$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/c16m26.XXXX); trap 'rm -rf "$T"' EXIT
F=src/components/dock/composables/dockMorphMeasure.ts
{
echo "== $(date +%T) M-26 $(shasum -a 256 "$C" | cut -c1-16) ($(stat -f %Sm -t '%m-%d %T' "$C")), GM-12 this round $(shasum -a 256 "$L/cure.patch" | cut -c1-16)"
for row in "this round:$L/cure.patch" "round 12:$L/r12/cure.patch"; do
    name=${row%%:*}; p=${row#*:}
    GIT_INDEX_FILE=$T/index git -C "$B" read-tree "$ROOT"
    GIT_INDEX_FILE=$T/index git -C "$B" apply --cached "$p"
    if GIT_INDEX_FILE=$T/index git -C "$B" apply --cached "$C" 2>"$T/err"; then
        echo "over GM-12 $name: applies"
    else
        echo "over GM-12 $name: does not apply"; grep -E '^error' "$T/err" | sed 's/^/  /' | head -12
        if [ "$name" = "round 12" ]; then :; fi
    fi
done
# round 12 + M-26, as a file
GIT_INDEX_FILE=$T/index git -C "$B" read-tree "$ROOT"
GIT_INDEX_FILE=$T/index git -C "$B" apply --cached "$L/r12/cure.patch"
GIT_INDEX_FILE=$T/index git -C "$B" show ":$F" > "$T/base.ts"
GIT_INDEX_FILE=$T/index git -C "$B" apply --cached "$C"
GIT_INDEX_FILE=$T/index git -C "$B" show ":$F" > "$T/theirs.ts"
git -C "$B" show "HEAD:$F" > "$T/ours.ts"
cp "$T/ours.ts" "$T/merged.ts"
set +e; git merge-file -L this-round -L round-12 -L round-12+M-26 "$T/merged.ts" "$T/base.ts" "$T/theirs.ts"; n=$?; set -e
echo "three-way merge of $F: $n conflicts"
python3 - "$T/merged.ts" "$T/ours.ts" <<'PY'
import sys
lines = open(sys.argv[1]).read().split("\n")
mine = open(sys.argv[2]).read().split("\n")
def at(block, after):
    # the block's place in this round's file: the first run of its lines from `after` on
    for n in range(after, len(mine)):
        if mine[n:n + len(block)] == block: return n
    return None
i = 0; ours = 0; k = 0; seen = 0
while i < len(lines):
    l = lines[i]
    if l.startswith("<<<<<<< "):
        k += 1; j = i + 1; a = []
        while not lines[j].startswith("||||||| ") and not lines[j].startswith("======="): a.append(lines[j]); j += 1
        while not lines[j].startswith("======="): j += 1
        b = []; j += 1
        while not lines[j].startswith(">>>>>>> "): b.append(lines[j]); j += 1
        n = at(a, seen) if a else None
        if n is not None: seen = n + len(a)
        where = f"{n + 1}-{n + len(a)}" if n is not None else "?"
        print(f"  conflict {k}: this round's lines {where}: {(a[0].strip() if a else '(none)')[:90]}")
        print(f"     M-26 over round 12: {(b[0].strip() if b else '(none)')[:90]}")
        ours += len(a); i = j + 1; continue
    ours += 1; i += 1
PY
} >> "$L/readings/critic-r16/capsule-over-gm12.txt"
tail -40 "$L/readings/critic-r16/capsule-over-gm12.txt"
