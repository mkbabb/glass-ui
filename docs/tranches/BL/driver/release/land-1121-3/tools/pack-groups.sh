#!/usr/bin/env bash
# pack-groups.sh name=rev...: the library build and npm pack's unpacked size after each group of
# rows in turn, on the scratch tree's commits (checked out one by one, then back to land3f). Each
# build under guarded and this seat's lock. Logs in ~/.dev-logs/glass-1121/land3/measure/packs/.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
L=/Users/mkbabb/.dev-logs/glass-1121/land3/measure/packs
LK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/tools/seatlock.py
G=/Users/mkbabb/.claude/guard/guarded
mkdir -p "$L"
[ -d "$S/.git" ] || exit 1
cd "$S" || exit 1
for pair in "$@"; do
  name=${pair%%=*}; rev=${pair#*=}
  git -C "$S" checkout -q "$rev" || exit 1
  python3 "$LK" $G --timeout 20 -- npm run build > "$L/build-$name.log" 2>&1; rc=$?
  $G --light -- npm pack --dry-run --json --ignore-scripts > "$L/pack-$name.json" 2> "$L/pack-$name.err"
  echo "$name $(git -C "$S" rev-parse --short HEAD) build rc=$rc $(python3 -c "import json,sys; d=json.load(open(sys.argv[1]))[0]; print('unpacked', d['unpackedSize'], 'files', d['entryCount'])" "$L/pack-$name.json")" | tee -a "$L/packs.txt"
done
git -C "$S" checkout -q land3f
