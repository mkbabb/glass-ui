#!/usr/bin/env bash
# heavy.sh: on trees/base and trees/work in turn, the library build, its packed bytes against
# .bundle-ratchet, and the units that read the built dist (the public surface and the shipped
# backdrop pairs); dist and the pack are removed after each.
#   guarded --timeout 40 -- bash tools/heavy.sh
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
PACK=$L/cache/pack; mkdir -p "$PACK"
for t in base work; do
  T=$L/trees/$t; [ -d "$T/src" ] || { echo "no tree $T"; exit 9; }
  echo "== $(date +%T) build and pack on $t"
  ( cd "$T" && { node node_modules/vite/bin/vite.js build --logLevel error > "$PACK/build-$t.log" 2>&1 && echo "build rc=0" || { echo "build rc=$?"; tail -5 "$PACK/build-$t.log"; }; rm -f "$PACK"/*.tgz; npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack rc=$?"; } )
  tgz=$(ls "$PACK"/*.tgz | head -1)
  bytes=$(tar -xOzf "$tgz" | wc -c | tr -d ' ')
  echo "unpacked bytes $bytes; .bundle-ratchet $(cat "$T/.bundle-ratchet"); difference $(( bytes - $(cat "$T/.bundle-ratchet") ))"
  echo "== $(date +%T) dist units on $t"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts tests/styles/backdrop-prefix-normalization.test.ts 2>&1 | grep -E "×|FAIL|Test Files|Tests " | sort -u | tail -20 ) || true
  rm -rf "$T/dist" "$PACK"/*.tgz
done
rm -rf "$PACK"
echo "== $(date +%T) done"
