#!/usr/bin/env bash
# heavy.sh <branches>: on each branch of trees/k2 (round 3), the library build and its packed bytes
# against .bundle-ratchet; the unit folders the rows touch (sheet, dialog, _shared, select, the
# slider files) and the public surface over that build, two workers; vue-tsc over the source and
# the tests. The tree ends on rel, clean.
#   guarded --timeout 60 -- bash tools/r3/heavy.sh h3,cure3
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
PACK=$TREES/k2-pack; mkdir -p "$PACK"
finish() { rm -rf "$T/dist"; s "$T" checkout -q -f rel; s "$T" status --short | head -3; }
trap finish EXIT
for b in ${1//,/ }; do
  [ -z "$(s "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
  s "$T" checkout -q "$b"
  echo "== $(date +%T) build and pack on $b (tree $(s "$T" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$T" && { node node_modules/vite/bin/vite.js build --logLevel error > /dev/null 2>&1 && echo "build rc=0" || echo "build rc=$?"; rm -f "${PACK:?}"/*.tgz; npm pack --ignore-scripts --silent --pack-destination "$PACK" > /dev/null 2>&1 && echo "pack rc=0" || echo "pack rc=$?"; } )
  tgz=$(ls "$PACK"/*.tgz | head -1)
  bytes=$(tar -xOzf "$tgz" | wc -c | tr -d ' ')
  echo "unpacked bytes $bytes; .bundle-ratchet $(cat "$T/.bundle-ratchet"); difference $(( bytes - $(cat "$T/.bundle-ratchet") ))"
  echo "== $(date +%T) units on $b, over its built dist"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/_shared tests/components/select tests/components/slider.contract.test.ts tests/components/slider.range-end-ring.test.ts tests/components/slider.stream.test.ts tests/public-surface.spec.ts 2>&1 | grep -E "×|FAIL|Test Files|Tests " | sort -u | tail -40 ) || true
  echo "== $(date +%T) vue-tsc on $b"
  ( cd "$T" && { node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$PACK/tsc-src.log" 2>&1 && echo "src rc=0" || echo "src rc=$?"; tail -4 "$PACK/tsc-src.log"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$PACK/tsc-test.log" 2>&1 && echo "tests rc=0" || echo "tests rc=$?"; grep -c "error TS" "$PACK/tsc-test.log" | sed "s/^/tests errors: /"; grep "error TS" "$PACK/tsc-test.log" | sed -E "s/\([0-9]+,[0-9]+\)//" | sort | uniq -c | head -8; } ) || true
  rm -rf "$T/dist"
  s "$T" checkout -q -f "$b"; s "$T" clean -q -fd -e node_modules
  s "$T" status --short | head -3
done
rm -rf "${PACK:?}"
echo "== $(date +%T) done"
