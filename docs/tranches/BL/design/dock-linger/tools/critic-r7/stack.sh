#!/usr/bin/env bash
# stack.sh <rev> <cure>: the round-7 critic's stack read, in trees/k7stk cut from <rev> of
# release/11.2.0 (docs/ left out, its own git root). GM-12 (a763218bb) and M-26 (a3201a55f) have
# landed; each is read with git show from the release checkout and compared by patch id with the
# lane's row file. Every reset names the tree, after checking it is its own root.
set -euo pipefail
REV="$1"; CURE="$2"
G=/Users/mkbabb/Programming/glass-ui; D=$G/docs/tranches/BL/design; L=$D/dock-linger
R=/Users/mkbabb/Programming/.glass-release-1120; T=$L/trees/k7stk; X=$L/trees/.k7stk-x
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T" "$X"
git -C "$R" archive "$REV" ':(exclude)docs' | tar -x -C "$T"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 1; }
c() { git -C "$T" add -A && git -C "$T" -c user.name=k7 -c user.email=k7@local commit -qm "$1"; }
at() { [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && git -C "$T" reset -q --hard "$1"; }
ok() { if git -C "$T" apply $2 "$1" 2>"$X/err"; then echo applies; else echo "FAILS: $(head -1 "$X/err")"; fi; }
src() { python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); print("".join(p for p in re.split(r"(?m)^(?=diff --git )", s) if re.match(r"diff --git a/(src|tests)/", p)), end="")' "$1"; }
part() { python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); print("".join(p for p in re.split(r"(?m)^(?=diff --git )", s) if p.startswith("diff --git") and sys.argv[2] in p.splitlines()[0]), end="")' "$1" "$2"; }
c base; B=$(git -C "$T" rev-parse HEAD)
git -C "$R" show a763218bb -- src tests > "$X/GM-12.l"; git -C "$R" show a3201a55f -- src tests > "$X/M-26.l"
src "$D/dock-rail/rows/GM-12.patch" > "$X/GM-12.r"; src "$D/capsule-slot/rows/M-26.patch" > "$X/M-26.r"
for n in GM-12 M-26; do echo "$n patch id: row $(git -C "$T" patch-id --stable < "$X/$n.r" | cut -c1-16) landed $(git -C "$T" patch-id --stable < "$X/$n.l" | cut -c1-16)"; done
echo "cure on $REV: $(ok "$CURE" --check)"
git -C "$T" apply "$CURE"; c cure; K=$(git -C "$T" rev-parse HEAD); echo "cured tree $(git -C "$T" rev-parse HEAD^{tree})"
echo "cure reversed on the cured head: $(ok "$CURE" '-R --check')"
for n in GM-12 M-26; do
  at "$B"; echo "$n reversed on $REV: $(ok "$X/$n.l" '-R --check')"
  at "$K"; echo "$n reversed under the cure: $(ok "$X/$n.l" '-R --check')"
  for f in README.md useDockState.ts GlassDock.vue GlassDock.capsule.test.ts dockMorphMeasure.ts run.css; do
    part "$X/$n.l" "$f" > "$X/$n.$f"; [ -s "$X/$n.$f" ] || continue
    at "$K"; echo "   $n's $f hunks reversed under the cure: $(ok "$X/$n.$f" '-R --check')"
    at "$B"; if git -C "$T" apply -R "$X/$n.$f" 2>/dev/null; then echo "   the cure on $REV less $n's $f hunks: $(ok "$CURE" --check)"; else echo "   $n's $f hunks do not reverse on $REV"; fi
  done
done
at "$K"; rm -f "$X/err"
