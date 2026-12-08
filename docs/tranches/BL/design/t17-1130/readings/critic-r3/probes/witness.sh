#!/usr/bin/env bash
# witness.sh: the cure's new unit test files run on the base's, r3c's and the cure's sources.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/critic3
O=$D/readings/critic-r3
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
cd "$T" || exit 1
W=$(git -C "$T" diff --name-only --diff-filter=A base cure -- tests | grep -v '\.browser\.test\.ts$' | tr '\n' ' ')
echo "$W" > "$O/witness-files.txt"
for ref in base r3c; do
  git -C "$T" checkout -q -f "$ref" || exit 1
  for f in $W; do mkdir -p "$(dirname "$T/$f")"; git -C "$T" show "cure:$f" > "$T/$f"; done
  ~/.claude/guard/guarded --light --timeout 10 -- npx vitest run --maxWorkers=2 $W > "$O/witnesses-on-$ref.txt" 2>&1; echo "$ref exit $?" >> "$O/witness-log.txt"
  git -C "$T" checkout -q -f cure
  for f in $W; do git -C "$T" ls-files --error-unmatch "$f" >/dev/null 2>&1 || rm -f -- "${T:?}/${f:?}"; done
done
git -C "$T" checkout -q -f cure
rm -rf -- "$T/dist"; cp -R "$D/trees/critic3-out/lib-cure" "$T/dist"
~/.claude/guard/guarded --light --timeout 10 -- npx vitest run --maxWorkers=2 $W > "$O/witnesses-on-cure.txt" 2>&1; echo "cure exit $?" >> "$O/witness-log.txt"
