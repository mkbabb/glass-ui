#!/usr/bin/env bash
# carry.sh: carries each row from the v11.2.1 stack (tag `stack`, round 2's heads r2/<row>)
# onto the 11.2.2 stack (tag `stack1122`). A row's diff against its old parent, less
# CHANGELOG.md, is applied three-way over its new parent; its 11.3.0 entries are put back
# as one 11.3.0 section over the new parent's CHANGELOG. A row that conflicts stops the run
# with its tree left for the hand merge (finish it with `carry.sh --commit <row:parent>`).
# Run as: bash tools/r3/carry.sh [row:parent[:oldparent] ...]   ("-" = the stack)
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G=(git -C "$T" -c user.name=lane -c user.email=lane@local)
COMMIT_ONLY=0
[ "${1:-}" = "--commit" ] && { COMMIT_ONLY=1; shift; }
ROWS=("$@")
[ ${#ROWS[@]} -gt 0 ] || ROWS=(row-B16-textmark:- row-B19-depth:- row-B19-demo:row-B19-depth row-O388e:- row-O375-L3:- row-O375-L1:row-O375-L3:- row-GC15:-)
section() { python3 -c '
import sys
s=sys.stdin.read()
m="A minor. Nothing is removed or renamed.\n\n"
if m not in s: sys.exit(0)
a=s.index(m)+len(m); b=s.index("\n## ",a)
print(s[a:b].rstrip("\n"))'; }
put_section() { python3 - "$1" "$2" <<'PY'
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
for spec in "${ROWS[@]}"; do
  IFS=: read -r r p op <<<"$spec"
  if [ "$p" = "-" ]; then oldp=stack; newp=stack1122; else oldp=r2/$p; newp=$p; fi
  # A third field names the old parent where it differs ("-" = the old stack).
  if [ -n "${op:-}" ]; then [ "$op" = "-" ] && oldp=stack || oldp=r2/$op; fi
  if [ $COMMIT_ONLY = 0 ]; then
    "${G[@]}" checkout -q -f -B "$r" "$newp"
    if ! git -C "$T" diff --binary "$oldp" "r2/$r" -- . ':(exclude)CHANGELOG.md' | git -C "$T" apply --3way --index --allow-empty --whitespace=nowarn; then
      echo "$r: conflicts, merge by hand"; git -C "$T" status --short | grep -E '^(UU|AA|DU|UD)' || true
      exit 2
    fi
  fi
  mine=$(git -C "$T" show "r2/$r:CHANGELOG.md" | section)
  theirs=$(git -C "$T" show "$oldp:CHANGELOG.md" | section)
  pbody=$(git -C "$T" show "$newp:CHANGELOG.md" | section)
  body=$(python3 -c '
import sys
mine,theirs,pbody=sys.argv[1:4]
own=[b for b in mine.split("\n\n") if b.strip() and b not in theirs]
print("\n\n".join([x for x in [pbody]+own if x.strip()]))' "$mine" "$theirs" "$pbody")
  put_section "$T/CHANGELOG.md" "$body"
  git -C "$T" add -A
  msg=$(git -C "$T" log -1 --format=%s "r2/$r" | sed -E 's/ \(over (v?11\.2\.1|11\.2\.1)\)//g')
  "${G[@]}" commit -qm "$msg (over 11.2.2)"
  echo "$r $(git -C "$T" rev-parse --short HEAD) on $newp"
done
