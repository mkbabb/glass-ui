#!/usr/bin/env bash
# apply-check.sh: the round-4 critic's apply checks, on fresh archives each its own git
# root under trees/critic-r4-apply/ (src, tests, scripts and tests-visual, the four top
# directories either patch touches):
#   this patch alone on v11.1.1, and beside the colour-mix cure in both orders (are the
#   two results the same files?); cure.patch and cure-release-11.1.2.patch on
#   release/11.1.2's head, and whether the head carries the colour-mix cure; whether the
#   two patches add and remove the same lines; and the release patch beside dock-frames'
#   11.1.2 patch in both orders, naming each hunk that does not apply and whether a line
#   is changed by both.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
A=$S/trees/critic-r4-apply
G=/Users/mkbabb/Programming/glass-ui
REL=/Users/mkbabb/Programming/.glass-release-1112
CM=$S/../colormix-crash/cure.patch
SP=$S/cure.patch
RV=$S/cure-release-11.1.2.patch
DF=$S/../dock-frames/cure-11.1.2.patch
rm -rf "$A"
mk() { mkdir -p "$A/$1"; git -C "$2" archive "$3" -- src tests scripts tests-visual | tar -x -C "$A/$1"; git -C "$A/$1" init -q; }
ap() { if out=$(cd "$A/$1" && git apply --check "$2" 2>&1); then (cd "$A/$1" && git apply "$2") && echo ok; else echo "FAIL: $(echo "$out" | head -3 | tr '\n' ' ')"; fi; }
echo "patch sha $(shasum -a 256 "$SP" | cut -c1-12); release patch $(shasum -a 256 "$RV" | cut -c1-12); colour-mix $(shasum -a 256 "$CM" | cut -c1-12); dock-frames $(shasum -a 256 "$DF" | cut -c1-12)"
mk alone "$G" v11.1.1; echo "v11.1.1, this patch alone: $(ap alone "$SP")"
mk sc "$G" v11.1.1; echo "v11.1.1, this then colour-mix: $(ap sc "$SP"), $(ap sc "$CM")"
mk cs "$G" v11.1.1; echo "v11.1.1, colour-mix then this: $(ap cs "$CM"), $(ap cs "$SP")"
diff -rq "$A/sc" "$A/cs" -x .git > /dev/null && echo "the two orders give the same files" || echo "the two orders DIFFER"
echo "files in common with colour-mix: $(comm -12 <(grep '^+++ b/' "$SP" | sort) <(grep '^+++ b/' "$CM" | sort) | wc -l | tr -d ' ')"
echo "release head: $(git -C "$REL" rev-parse --short HEAD); worktree clean: $(git -C "$REL" status --porcelain | wc -l | tr -d ' ') changed paths"
mk rel1 "$REL" HEAD; echo "release head, cure.patch: $(ap rel1 "$SP")"
mk rel2 "$REL" HEAD; echo "release head, cure-release-11.1.2.patch: $(ap rel2 "$RV")"
mk rel3 "$REL" HEAD
(cd "$A/rel3" && git apply --check -R "$CM" > /dev/null 2>&1) && echo "release head carries the colour-mix cure (it reverses)" || echo "release head does NOT carry the colour-mix cure"
echo "release head with the release patch, colour-mix reverses: $(cd "$A/rel2" && git apply --check -R "$CM" > /dev/null 2>&1 && echo ok || echo FAIL)"
diff <(grep -E '^[+-]' "$SP" | grep -vE '^(\+\+\+|---) ') <(grep -E '^[+-]' "$RV" | grep -vE '^(\+\+\+|---) ') > /dev/null && echo "the two patches add and remove the same lines" || echo "the two patches DIFFER in added or removed lines"
echo "files in common with dock-frames: $(comm -12 <(grep '^+++ b/' "$RV" | sort) <(grep '^+++ b/' "$DF" | sort) | sed 's#^+++ b/##' | tr '\n' ' ')"
for order in "df sp" "sp df"; do
    name=train-${order// /-}
    mk "$name" "$REL" HEAD
    line="$name:"
    for p in $order; do
        f=$RV; [ "$p" = df ] && f=$DF
        if (cd "$A/$name" && git apply --check "$f" > /dev/null 2>&1); then
            (cd "$A/$name" && git apply "$f") && line="$line $p ok"
        else
            rej=$(cd "$A/$name" && git apply --reject "$f" 2>&1 | grep -E '^(Rejected|error)' | tr '\n' ' ')
            line="$line $p FAIL [$rej]"
        fi
    done
    echo "$line"
done
