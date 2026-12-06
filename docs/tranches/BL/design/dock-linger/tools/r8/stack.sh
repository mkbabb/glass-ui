#!/usr/bin/env bash
# stack.sh <cure>: round 8's stack read, reusing the round-7 critic's trees/k7stk (git archive
# of 24cb192d1 without docs/, its own git root, the base its first commit) and its scratch
# trees/.k7stk-x. GM-12 (a763218bb) and M-26 (a3201a55f) have landed; each is read with git
# show from the release checkout and compared by patch id with the lane's row file. Every
# reset names the tree, after checking it is its own root. Leaves the tree at its base.
set -euo pipefail
CURE="$1"
G=/Users/mkbabb/Programming/glass-ui; D=$G/docs/tranches/BL/design; L=$D/dock-linger
R=/Users/mkbabb/Programming/.glass-release-1120; T=$L/trees/k7stk; X=$L/trees/.k7stk-x
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
mkdir -p "$X"
B=$(git -C "$T" rev-list --max-parents=0 HEAD)
at() { [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && git -C "$T" reset -q --hard "$1" && git -C "$T" clean -fdq; }
c() { git -C "$T" add -A && git -C "$T" -c user.name=r8 -c user.email=r8@local commit -qm "$1"; }
ok() { if git -C "$T" apply $2 "$1" 2>"$X/err"; then echo applies; else echo "FAILS: $(head -1 "$X/err")"; fi; }
src() { python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); print("".join(p for p in re.split(r"(?m)^(?=diff --git )", s) if re.match(r"diff --git a/(src|tests)/", p)), end="")' "$1"; }
part() { python3 -I -c 'import sys,re; s=open(sys.argv[1]).read(); print("".join(p for p in re.split(r"(?m)^(?=diff --git )", s) if p.startswith("diff --git") and sys.argv[2] in p.splitlines()[0]), end="")' "$1" "$2"; }
at "$B"
echo "base $(git -C "$T" log -1 --format=%s "$B") tree $(git -C "$T" rev-parse "$B^{tree}")"
git -C "$R" show a763218bb -- src tests > "$X/GM-12.l"; git -C "$R" show a3201a55f -- src tests > "$X/M-26.l"
src "$D/dock-rail/rows/GM-12.patch" > "$X/GM-12.r"; src "$D/capsule-slot/rows/M-26.patch" > "$X/M-26.r"
for n in GM-12 M-26; do echo "$n patch id: row $(git -C "$T" patch-id --stable < "$X/$n.r" | cut -c1-16) landed $(git -C "$T" patch-id --stable < "$X/$n.l" | cut -c1-16)"; done
echo "cure on the base: $(ok "$CURE" --check)"
git -C "$T" apply "$CURE"; c "cure r8"; K=$(git -C "$T" rev-parse HEAD); echo "cured tree $(git -C "$T" rev-parse HEAD^{tree})"
echo "cure reversed on the cured head: $(ok "$CURE" '-R --check')"
for n in GM-12 M-26; do
  at "$B"; echo "$n reversed on the base: $(ok "$X/$n.l" '-R --check')"
  at "$K"; echo "$n reversed under the cure: $(ok "$X/$n.l" '-R --check')"
  for f in README.md useDockState.ts GlassDock.vue GlassDock.capsule.test.ts dockMorphMeasure.ts run.css; do
    part "$X/$n.l" "$f" > "$X/$n.$f"; [ -s "$X/$n.$f" ] || continue
    at "$K"; echo "   $n's $f hunks reversed under the cure: $(ok "$X/$n.$f" '-R --check')"
    at "$B"; if git -C "$T" apply -R "$X/$n.$f" 2>/dev/null; then
      echo "   the cure on the base less $n's $f hunks: $(ok "$CURE" --check)"
      if git -C "$T" apply "$CURE" 2>/dev/null; then echo "   then $n's $f hunks on top: $(ok "$X/$n.$f" --check)"; if git -C "$T" apply "$X/$n.$f" 2>/dev/null; then git -C "$T" add -A; echo "   tree $(git -C "$T" write-tree)"; fi; fi
    else echo "   $n's $f hunks do not reverse on the base"; fi
  done
done
at "$B"; rm -f "$X/err"
echo "left at $(git -C "$T" log -1 --format='%h %s')"
