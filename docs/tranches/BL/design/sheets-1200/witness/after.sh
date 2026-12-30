#!/bin/bash
# after.sh: lays the newest cuts of the lanes behind this one, in PLAN's order, on branch on12, as branch after12. Prints what git refuses.
set -uo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; W=$S/trees/w; [ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ] || exit 1
test -z "$(git -C "$W" status --porcelain)" || exit 1
git -C "$W" checkout -q -B after12 on12
# restraint-1200 lands its CHANGELOG text from its own file.
for l in material restraint tile; do X=(); [ $l = restraint ] && X=(--exclude=CHANGELOG.md); P=$S/../$l-1200/cure-on-ahead.patch; echo "== $l $(stat -f %Sm -t '%m-%d %H:%M:%S' "$P") $(shasum -a 256 "$P" | cut -c1-12) $(grep -c '^diff --git' "$P") files"
  if git -C "$W" apply "${X[@]:-"--index"}" --check --index "$P" 2>/tmp/after.err; then echo "applies clean"; git -C "$W" apply "${X[@]:-"--index"}" --index "$P"; else sort -u /tmp/after.err | grep '^error' | head -20; git -C "$W" apply "${X[@]:-"--index"}" --3way --index "$P" 2>&1 | grep -E "with conflicts|^error|^U " ; fi
  U=$(git -C "$W" diff --name-only --diff-filter=U); if [ -n "$U" ]; then echo "conflicts: $U"; git -C "$W" reset -q --hard; exit 2; fi; git -C "$W" add -A; git -C "$W" commit -qm "$l"; done
