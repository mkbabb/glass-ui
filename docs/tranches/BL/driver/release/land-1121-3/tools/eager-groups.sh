#!/usr/bin/env bash
# eager-groups.sh: the demo's eager graph after each group of rows in turn, on the scratch tree's
# land3f commits (checked out one by one, then back to land3f). Each build under guarded and this
# seat's lock. Logs in ~/.dev-logs/glass-1121/land3/measure/groups/.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
L=/Users/mkbabb/.dev-logs/glass-1121/land3/measure/groups
LK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/tools/seatlock.py
G=/Users/mkbabb/.claude/guard/guarded
mkdir -p "$L"
[ -d "$S/.git" ] || exit 1
cd "$S" || exit 1
: > "$L/groups.txt"
for pair in "$@"; do
  name=${pair%%=*}; rev=${pair#*=}
  git -C "$S" checkout -q "$rev" || exit 1
  python3 "$LK" $G --timeout 20 -- npm run demo:dist:build > "$L/demo-$name.log" 2>&1
  echo "$name $(git -C "$S" rev-parse --short HEAD) rc=$? $(node /Users/mkbabb/.dev-logs/glass-1121/land/eager.mjs "$S/dist-demo")" | tee -a "$L/groups.txt"
  node /Users/mkbabb/.dev-logs/glass-1121/land/eager.mjs "$S/dist-demo" --files > "$L/files-$name.txt"
done
git -C "$S" checkout -q land3f
