#!/usr/bin/env bash
# apply-check.sh: round 4's apply checks, on fresh archives (src, tests) of v11.1.1 and
# of release/11.1.2's head, each its own git root under trees/r4-apply/:
#   this patch alone on v11.1.1; beside the colour-mix cure in both orders (and whether
#   the two orders give the same files); cure.patch and cure-release-11.1.2.patch on the
#   release head; whether the head carries the colour-mix cure; whether the two patches
#   add and remove the same lines; and, on full archives of the head without docs/,
#   this row's release patch beside dock-frames' 11.1.2 patch in both orders, naming
#   each hunk that does not apply.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
A=$S/trees/r4-apply
G=/Users/mkbabb/Programming/glass-ui
REL=/Users/mkbabb/Programming/.glass-release-1112
CM=$S/../colormix-crash/cure.patch
SP=$S/cure.patch
RV=$S/cure-release-11.1.2.patch
DF=$S/../dock-frames/cure-11.1.2.patch
rm -rf "$A"
mk() { mkdir -p "$A/$1"; git -C "$2" archive "$3" -- src tests | tar -x -C "$A/$1"; git -C "$A/$1" init -q; }
ap() { if out=$(cd "$A/$1" && git apply --check "$2" 2>&1); then (cd "$A/$1" && git apply "$2") && echo ok; else echo "FAIL: $(echo "$out" | head -2 | tr '\n' ' ')"; fi; }
echo "patch: $(shasum -a 256 "$SP" | cut -c1-12), release patch: $(shasum -a 256 "$RV" | cut -c1-12)"
mk alone "$G" v11.1.1; echo "v11.1.1, alone: $(ap alone "$SP")"
mk sc "$G" v11.1.1; echo "v11.1.1, this then colour-mix: $(ap sc "$SP"), $(ap sc "$CM")"
mk cs "$G" v11.1.1; echo "v11.1.1, colour-mix then this: $(ap cs "$CM"), $(ap cs "$SP")"
diff -rq "$A/sc" "$A/cs" -x .git > /dev/null && echo "the two orders give the same files"
echo "files in common with colour-mix: $(comm -12 <(grep '^+++ b/' "$SP" | sort) <(grep '^+++ b/' "$CM" | sort) | wc -l | tr -d ' ')"
echo "release head: $(git -C "$REL" rev-parse --short HEAD)"
mk rel1 "$REL" HEAD; echo "release head, cure.patch: $(ap rel1 "$SP")"
mk rel2 "$REL" HEAD; echo "release head, cure-release-11.1.2.patch: $(ap rel2 "$RV")"
mk rel3 "$REL" HEAD
(cd "$A/rel3" && git apply --check -R "$CM" > /dev/null 2>&1) && echo "release head carries the colour-mix cure (it reverses)"
echo "release head, cure-release-11.1.2.patch then a reverse of colour-mix: $(cd "$A/rel2" && git apply --check -R "$CM" > /dev/null 2>&1 && echo ok || echo FAIL)"
diff <(grep -E '^[+-]' "$SP" | grep -vE '^(\+\+\+|---) ') <(grep -E '^[+-]' "$RV" | grep -vE '^(\+\+\+|---) ') > /dev/null && echo "the two patches add and remove the same lines"
echo "files in common with dock-frames: $(comm -12 <(grep '^+++ b/' "$RV" | sort) <(grep '^+++ b/' "$DF" | sort) | sed 's#^+++ b/##' | tr '\n' ' ')"
for order in "df sp" "sp df"; do
    name=train-${order// /-}
    mkdir -p "$A/$name"
    git -C "$REL" archive HEAD -- . ':(exclude)docs' | tar -x -C "$A/$name"
    git -C "$A/$name" init -q
    line="$name:"
    for p in $order; do
        f=$RV; [ "$p" = df ] && f=$DF
        if (cd "$A/$name" && git apply --check "$f" > /dev/null 2>&1); then
            (cd "$A/$name" && git apply "$f") && line="$line $p ok"
        else
            line="$line $p FAIL"
            rej=$(cd "$A/$name" && git apply --reject "$f" 2>&1 | grep -E '^(Rejected|error)' | tr '\n' ' ')
            line="$line [$rej]"
        fi
    done
    echo "$line"
done
