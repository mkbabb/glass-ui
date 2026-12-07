#!/usr/bin/env bash
# lane-eager.sh: the demo's eager graph after each group of this landing's rows, built in
# the scratch tree with src (and demo) taken from each tag, then put back to the branch head.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
L=/Users/mkbabb/.dev-logs/glass-1121/land2
[ -d "$S/.git" ] && [ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || exit 1
[ -z "$(git -C "$S" status --porcelain --untracked-files=no)" ] || { echo "dirty"; exit 1; }
restore() { git -C "$S" checkout -q land2 -- src demo; git -C "$S" reset -q; }
trap restore EXIT
cd "$S" || exit 1
for tag in fission-top fission-press; do
  git -C "$S" checkout -q "$tag" -- src demo
  ~/.claude/guard/guarded --timeout 20 -- npm run demo:dist:build > "$L/lane-eager-$tag.log" 2>&1
  echo "$tag $(node /Users/mkbabb/.dev-logs/glass-1121/land/eager.mjs "$S/dist-demo")"
  restore
done
