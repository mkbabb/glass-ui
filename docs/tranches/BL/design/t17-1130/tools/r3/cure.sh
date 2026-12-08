#!/usr/bin/env bash
# r3/cure.sh: rebuilds a cure branch (default `cure`) = the stack (11.2.2, tag `stack1122`) + every row, with one
# CHANGELOG 11.3.0 section holding each row's entries in row order; writes
# rows/<row>.patch (each against its parent: the stack, or the row it stacks on) and
# cure.patch (stack to cure). With a branch name other than `cure`, writes no patch.
# Run as: bash tools/r3/cure.sh [branch]
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
BASE=$(git -C "$T" rev-parse refs/tags/stack1122)
OUT=${1:-cure}
WRITE=0; [ "$OUT" = cure ] && WRITE=1
# row:parent (parent "-" = the base)
ROWS=(row-B16-textmark:- row-B19-depth:- row-B19-demo:row-B19-depth row-O388e:- row-O375-L3:- row-O375-L1:row-O375-L3 row-GC15:-)
G="git -C $T -c user.name=lane -c user.email=lane@local"
git -C "$T" checkout -q -f -B "$OUT" "$BASE"
mkdir -p "$D/rows"
section() { python3 -c '
import sys
s=sys.stdin.read()
m="A minor. Nothing is removed or renamed.\n\n"
if m not in s: sys.exit(0)
a=s.index(m)+len(m); b=s.index("\n## ",a)
print(s[a:b].rstrip("\n"))'; }
entries=""
for spec in "${ROWS[@]}"; do
  r=${spec%%:*}; p=${spec#*:}; [ "$p" = "-" ] && p=$BASE
  git -C "$T" rev-parse -q --verify "$r" >/dev/null || { echo "missing $r"; exit 1; }
  git -C "$T" diff "$p" "$r" -- . ':(exclude)CHANGELOG.md' | git -C "$T" apply --index --allow-empty --whitespace=nowarn
  mine=$(git -C "$T" show "$r:CHANGELOG.md" | section)
  theirs=$(git -C "$T" show "$p:CHANGELOG.md" | section)
  e=$(python3 -c '
import sys
mine,theirs=sys.argv[1],sys.argv[2]
blocks=[b for b in mine.split("\n\n") if b.strip()]
print("\n\n".join(b for b in blocks if b not in theirs))' "$mine" "$theirs")
  entries+="$e"$'\n\n'
  [ $WRITE = 1 ] && git -C "$T" diff "$p" "$r" > "$D/rows/$r.patch"
done
python3 - "$T/CHANGELOG.md" "$entries" <<'PY'
import sys
p,body=sys.argv[1],sys.argv[2]
s=open(p).read()
head="# Changelog\n\n"
s=head+"## 11.3.0 — unreleased\n\nA minor. Nothing is removed or renamed.\n\n"+body.rstrip("\n")+"\n\n"+s[len(head):]
open(p,"w").write(s)
PY
git -C "$T" add -A
$G commit -qm "cure: ${ROWS[*]}"
[ $WRITE = 1 ] && git -C "$T" diff "$BASE" cure > "$D/cure.patch"
echo "$OUT $(git -C "$T" rev-parse --short "$OUT") over $(git -C "$T" rev-parse --short "$BASE")"
