#!/usr/bin/env bash
# ratchet.sh <ref>...: builds the library at each ref in trees/r1 and counts its packed
# content the way the bundle ratchet does (npm pack --ignore-scripts, then every file's
# bytes); one line per ref in readings/r2/ratchet.txt. The tree is left at the last ref.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
S=/private/tmp/claude-504/s/988127592248/scratchpad/pack
mkdir -p "$S"
cd "$T"
for ref in "$@"; do
  git -C "$T" checkout -q "$ref"
  npx vite build > "$D/readings/r2/ratchet-build-$ref.txt" 2>&1
  rm -f -- "${S:?}"/*.tgz
  npm pack --ignore-scripts --json --silent --pack-destination "$S" > "$S/pack-$ref.json"
  bytes=$(tar -xOzf "$S"/*.tgz | wc -c | tr -d ' ')
  files=$(python3 -c "import json,sys;print(len(json.load(open(sys.argv[1]))[0]['files']))" "$S/pack-$ref.json")
  python3 -c "import json,sys;[print(f['path'],f['size']) for f in json.load(open(sys.argv[1]))[0]['files']]" "$S/pack-$ref.json" > "$D/readings/r2/ratchet-files-$ref.txt"
  echo "$(date '+%H:%M:%S') $ref $(git -C "$T" rev-parse --short HEAD) datum $(cat .bundle-ratchet | tr -d '\n') unpacked $bytes files $files" >> "$D/readings/r2/ratchet.txt"
done
