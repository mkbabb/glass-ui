#!/usr/bin/env bash
# stack.sh <rev> <cure>: how the cure stacks with GM-12 and M-26, on round 6's stack tree
# trees/r6stk, reused (its first commit is git archive <rev> of release/11.2.0, docs/ left out,
# its own git root, node_modules a link). Both rows have landed (a763218bb, a3201a55f); each is
# read from the release checkout with git show and compared by patch id with the lane's row file.
# Each check starts from the commit it names with git -C <tree> reset --hard, only after the
# tree is checked to be its own root. Scratch files go to trees/.r6stk-landed, also reused.
set -euo pipefail
REV="$1"; CURE="$2"
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design
L=$D/dock-linger
R=/Users/mkbabb/Programming/.glass-release-1120
T=$L/trees/r6stk
X=$L/trees/.r6stk-landed
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
test -d "$X"
c() { git -C "$T" add -A && git -C "$T" -c user.name=r7stk -c user.email=r7stk@local commit -qm "$1"; }
at() { [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && git -C "$T" reset -q --hard "$1"; }
ok() { if git -C "$T" apply $2 "$1" 2>"$X/err"; then echo "applies"; else echo "FAILS: $(head -2 "$X/err" | tr '\n' ' ')"; fi; }
pid() { git -C "$T" patch-id --stable < "$1" | cut -c1-16; }
BASE=$(git -C "$T" log --all --format=%H --grep="^release/11.2.0 $REV" | tail -1)
at "$BASE"
git -C "$R" show a763218bb -- src tests > "$X/GM-12.landed.patch"
git -C "$R" show a3201a55f -- src tests > "$X/M-26.landed.patch"
echo "rev $REV (tree base $(git -C "$T" rev-parse --short HEAD)); cure $(shasum -a 256 "$CURE" | cut -c1-16)"
for n in GM-12 M-26; do
  case $n in GM-12) F=$D/dock-rail/rows/GM-12.patch;; M-26) F=$D/capsule-slot/rows/M-26.patch;; esac
  python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); parts=re.split(r"(?m)^(?=diff --git )", s); print("".join(p for p in parts if re.match(r"diff --git a/(src|tests)/", p)), end="")' "$F" > "$X/$n.row.patch"
  echo "$n: row file $(shasum -a 256 "$F" | cut -c1-16), patch id over src+tests $(pid "$X/$n.row.patch"); landed $(pid "$X/$n.landed.patch")"
  echo "   files shared with the cure: $(comm -12 <(grep -E '^diff --git' "$X/$n.landed.patch" | awk '{print $3}' | sort -u) <(grep -E '^diff --git' "$CURE" | awk '{print $3}' | sort -u) | sed 's#^a/##' | paste -sd' ' -)"
done
echo "1. cure on $REV: $(ok "$CURE" --check)"
at "$BASE"; ok "$CURE" "" >/dev/null; c "cure r7"; CURED=$(git -C "$T" rev-parse HEAD)
echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"
for n in GM-12 M-26; do
  at "$CURED"; echo "2. $n taken out under the cure: $(ok "$X/$n.landed.patch" "-R --check")"
  at "$BASE"; echo "   $n taken out on $REV: $(ok "$X/$n.landed.patch" "-R --check")"
  if git -C "$T" apply -R "$X/$n.landed.patch" 2>/dev/null; then
    c "-$n"; echo "   the cure on $REV without $n: $(ok "$CURE" --check)"
    if git -C "$T" apply "$CURE" 2>/dev/null; then c "+cure"; echo "   then $n back on top: $(ok "$X/$n.landed.patch" "")"; c "+$n"; echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"; fi
  fi
  at "$CURED"
  for part in README.md useDockState.ts GlassDock.vue dockMorphMeasure.ts capsule.test.ts; do
    python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); parts=re.split(r"(?m)^(?=diff --git )", s); print("".join(p for p in parts if p.startswith("diff --git") and sys.argv[2] in p.splitlines()[0]), end="")' "$X/$n.landed.patch" "$part" > "$X/$n.$part.patch"
    [ -s "$X/$n.$part.patch" ] && echo "   under the cure, $n's $part hunks reversed: $(ok "$X/$n.$part.patch" "-R --check")"
  done
done
at "$CURED"; echo "3. the cure reversed on the cured head: $(ok "$CURE" "-R --check")"
# 4. GM-12's README hunks taken out of <rev>, then the cure, then those hunks back on top.
at "$BASE"
git -C "$T" apply -R "$X/GM-12.README.md.patch" && c "-GM-12 README"
echo "4. the cure without GM-12's README hunks: $(ok "$CURE" --check)"
git -C "$T" apply "$CURE" && c "+cure"
echo "   then GM-12's README hunks on top: $(ok "$X/GM-12.README.md.patch" "")"; c "+GM-12 README"
echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"
at "$BASE"
