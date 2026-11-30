#!/usr/bin/env bash
# apply-check.sh: on fresh archives (src, tests) of v11.1.1 and of release/11.1.2's head:
# this patch alone; with the colour-mix cure in both orders (and whether the two orders
# give the same files); cure.patch and cure-release-11.1.2.patch on the release head; and
# whether the two patches add and remove the same lines.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
A=$S/trees/critic-r3-apply/check; CM=$S/../colormix-crash/cure.patch; SP=$S/cure.patch; RV=$S/cure-release-11.1.2.patch
REL=/Users/mkbabb/Programming/.glass-release-1112
mk() { mkdir -p "$A/$1"; git -C "$2" archive "$3" -- src tests | tar -x -C "$A/$1"; git -C "$A/$1" init -q; }
ap() { (cd "$A/$1" && git apply --check "$2" 2>&1 && git apply "$2") > /dev/null 2>&1 && echo ok || echo "FAIL: $(cd "$A/$1" && git apply --check "$2" 2>&1 | head -2 | tr '\n' ' ')"; }
mk alone /Users/mkbabb/Programming/glass-ui v11.1.1; echo "v11.1.1, alone: $(ap alone $SP)"
mk sc /Users/mkbabb/Programming/glass-ui v11.1.1; echo "v11.1.1, this then colour-mix: $(ap sc $SP), $(ap sc $CM)"
mk cs /Users/mkbabb/Programming/glass-ui v11.1.1; echo "v11.1.1, colour-mix then this: $(ap cs $CM), $(ap cs $SP)"
diff -rq "$A/sc" "$A/cs" -x .git > /dev/null && echo "the two orders give the same files"
echo "files in common with colour-mix: $(comm -12 <(grep '^+++ b/' $SP | sort) <(grep '^+++ b/' $CM | sort) | wc -l | tr -d ' ')"
echo "release head: $(git -C $REL rev-parse --short HEAD)"
mk rel1 $REL HEAD; echo "release head, cure.patch: $(ap rel1 $SP)"
mk rel2 $REL HEAD; echo "release head, cure-release-11.1.2.patch: $(ap rel2 $RV)"
(cd "$A/rel2" && git apply --check -R "$CM" > /dev/null 2>&1) && echo "release head carries the colour-mix cure (it reverses)"
diff <(grep -E '^[+-]' $SP | grep -vE '^(\+\+\+|---) ') <(grep -E '^[+-]' $RV | grep -vE '^(\+\+\+|---) ') > /dev/null && echo "the two patches add and remove the same lines"
