#!/usr/bin/env bash
# rebase2.sh: carries round 1's rows (r1/<row>, round 2's first cures included) onto the stack
# (release/11.2.1). Each row's diff less CHANGELOG.md is applied 3-way; its 11.3.0 entries are
# put back as a fresh 11.3.0 section over the stack's CHANGELOG.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
R1BASE=$(git -C "$T" rev-list --max-parents=0 master | tail -1)
section() { python3 -c '
import sys
s=sys.stdin.read()
m="A minor. Nothing is removed or renamed.\n\n"
if m not in s: sys.exit(0)
a=s.index(m)+len(m); b=s.index("\n## ",a)
print(s[a:b].rstrip("\n"))'; }
put_section() { # file, body: replaces or adds the 11.3.0 section
python3 - "$1" "$2" <<'PY'
import sys
p,body=sys.argv[1],sys.argv[2]
s=open(p).read()
head="# Changelog\n\n"
assert s.startswith(head)
rest=s[len(head):]
if rest.startswith("## 11.3.0"):
    rest=rest[rest.index("\n## ",1)+1:]
if body.strip():
    rest="## 11.3.0 (unreleased)\n\nA minor. Nothing is removed or renamed.\n\n"+body.rstrip("\n")+"\n\n"+rest
open(p,"w").write(head+rest)
PY
}
for spec in row-B16-textmark:- row-B19-depth:- row-B19-demo:row-B19-depth row-O388e:- row-O375-L1:- row-GC15:-; do
  r=${spec%%:*}; p=${spec#*:}
  if [ "$p" = "-" ]; then r1p=$R1BASE; np=stack; else r1p=r1/$p; np=$p; fi
  git -C "$T" checkout -q -f -B "$r" "$np"
  git -C "$T" diff "$r1p" "r1/$r" -- . ':(exclude)CHANGELOG.md' | git -C "$T" apply -3 --index --allow-empty --whitespace=nowarn
  mine=$(git -C "$T" show "r1/$r:CHANGELOG.md" | section)
  [ "$p" = "-" ] && pbody="" || pbody=$(git -C "$T" show "$np:CHANGELOG.md" | section)
  [ -n "$pbody" ] && body="$pbody"$'\n\n'"$(python3 -c '
import sys
mine,theirs=sys.argv[1],sys.argv[2]
print("\n\n".join(b for b in mine.split("\n\n") if b.strip() and b not in theirs))' "$mine" "$pbody")" || body="$mine"
  put_section "$T/CHANGELOG.md" "$body"
  git -C "$T" add -A
  $G commit -qm "$(git -C "$T" log -1 --format=%s "r1/$r" | sed 's/, round 2.*//') (over 11.2.1)"
  echo "$r $(git -C "$T" rev-parse --short HEAD) on $np"
done
