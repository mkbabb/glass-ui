#!/usr/bin/env bash
# heavy.sh <branches>: the library build, npm pack and its unpacked bytes against .bundle-ratchet,
# and vue-tsc over the source, on each branch of trees/k2. Ends on rel, clean.
#   guarded --timeout 20 -- bash critic/r2/heavy.sh rel,three,cure
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r2/lib.sh
PACK=$TREES/k2-pack; mkdir -p "$PACK"
finish() { rm -rf "$K/dist" "$PACK"; k "$K" checkout -q -f rel; k "$K" clean -q -fd -e node_modules; k "$K" status --short | head -3; }
trap finish EXIT
for b in ${1//,/ }; do
  [ -z "$(k "$K" status --porcelain)" ] || { echo "refused: $K is not clean" >&2; exit 9; }
  k "$K" checkout -q "$b"
  echo "== $(date +%T) $b (tree $(k "$K" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$K" && { node node_modules/vite/bin/vite.js build --logLevel error > /dev/null 2>&1 && echo "build rc=0" || echo "build rc=$?"; rm -f "$PACK"/*.tgz; npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack rc=$?"; } )
  tgz=$(ls "$PACK"/*.tgz | head -1)
  bytes=$(tar -xOzf "$tgz" | wc -c | tr -d ' ')
  echo "unpacked bytes $bytes; .bundle-ratchet $(cat "$K/.bundle-ratchet"); difference $(( bytes - $(cat "$K/.bundle-ratchet") ))"
  ( cd "$K" && { node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$PACK/tsc.log" 2>&1 && echo "vue-tsc src rc=0" || { echo "vue-tsc src rc=$?"; tail -5 "$PACK/tsc.log"; }; } )
  rm -rf "$K/dist"; k "$K" checkout -q -f "$b"; k "$K" clean -q -fd -e node_modules
done
echo "== $(date +%T) done"
