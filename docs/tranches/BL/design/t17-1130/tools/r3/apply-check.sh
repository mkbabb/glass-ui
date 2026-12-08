#!/usr/bin/env bash
# apply-check.sh: on scratch indexes only (no working tree is touched), checks that
#   cure.patch applies to release/11.2.2 in the main repository and, over the lane's stack,
#   reproduces the cure's tree; each row patch applies on its parent; and the API lane's
#   cure.patch then applies over this one except CHANGELOG.md and boot-graph.test.ts.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui
D=$R/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
S=/private/tmp/claude-504/s/988127592248/scratchpad/apply
mkdir -p "$S"
ix() { GIT_INDEX_FILE="$S/$1.index" "${@:2}"; }
ix main git -C "$R" read-tree release/11.2.2
ix main git -C "$R" apply --cached "$D/cure.patch" && echo "cure.patch applies to release/11.2.2 ($(git -C "$R" rev-parse --short release/11.2.2))"
ix stack git -C "$T" read-tree refs/tags/stack1122
ix stack git -C "$T" apply --cached "$D/cure.patch"
a=$(ix stack git -C "$T" write-tree); b=$(git -C "$T" rev-parse cure^{tree})
[ "$a" = "$b" ] && echo "over the stack it reproduces the cure's tree ($a)" || echo "MISMATCH $a $b"
for spec in row-B16-textmark:- row-B19-depth:- row-B19-demo:row-B19-depth row-O388e:- row-O375-L3:- row-O375-L1:row-O375-L3 row-GC15:-; do
  r=${spec%%:*}; p=${spec#*:}; [ "$p" = - ] && p=refs/tags/stack1122
  ix row git -C "$T" read-tree "$p"
  if ix row git -C "$T" apply --cached "$D/rows/$r.patch"; then
    t=$(ix row git -C "$T" write-tree); [ "$t" = "$(git -C "$T" rev-parse "$r^{tree}")" ] && echo "$r applies on $p and gives its head's tree" || echo "$r applies, tree differs"
  else echo "$r does not apply on $p"; fi
done
ix main git -C "$R" apply --cached --exclude=CHANGELOG.md --exclude=tests/gates/boot-graph.test.ts "$D/../m1-api/cure.patch" && echo "the API lane's cure.patch applies over this cure on release/11.2.2, less CHANGELOG.md and boot-graph.test.ts"
for f in CHANGELOG.md tests/gates/boot-graph.test.ts; do ix main git -C "$R" apply --cached --check --include="$f" "$D/../m1-api/cure.patch" 2>/dev/null && echo "$f: applies" || echo "$f: both open the same block (hand merge)"; done
rm -f "$S"/*.index; rmdir "$S"
