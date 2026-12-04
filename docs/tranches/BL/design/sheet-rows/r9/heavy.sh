#!/usr/bin/env bash
# heavy.sh: round 9's checks over the head as it stands, one heavy run, in turn:
#   1. the sheet, dialog, slider and _shared units and public-surface.spec.ts on rel and mb9
#      (two workers; no dist/ in the tree, so the spec's seven built-artifact cells fail alike);
#   2. vue-tsc on mb9, the source project and the test project;
#   3. the bytes on mb9: the library built, the package verifier against the committed ratchet
#      and at the figure it reports (the ratchet file put back), then public-surface.spec.ts
#      with that dist/; dist/ removed after.
# The tree ends on mb9, clean.
#   guarded --timeout 45 -- bash r9/heavy.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -- .bundle-ratchet 2>/dev/null || true; rm -rf "$T/dist"; t "$T" checkout -q -f mb9; t "$T" status --short | head -3; }
trap finish EXIT
rm -rf "$T/dist"
for b in rel mb9; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) units $b ($(t "$T" rev-parse --short HEAD), tree $(t "$T" rev-parse --short 'HEAD^{tree}'))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/slider tests/components/_shared tests/public-surface.spec.ts 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests " | tail -40 ) || true
done
t "$T" checkout -q mb9
echo "== $(date +%T) typecheck mb9 (tree $(t "$T" rev-parse --short 'HEAD^{tree}'))"
st=0; ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit ) > "$R9/readings/tsc-src.txt" 2>&1 || st=$?; tail -6 "$R9/readings/tsc-src.txt"; echo "src exit $st"
st=0; ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json ) > "$R9/readings/tsc-test.txt" 2>&1 || st=$?; tail -6 "$R9/readings/tsc-test.txt"; echo "test exit $st"
echo "== $(date +%T) bytes mb9: build @ $(t "$T" rev-parse --short HEAD)"
( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -3 )
echo "== verify against the committed ratchet ($(cat "$T/.bundle-ratchet"))"
( cd "$T" && node scripts/verify-export-types.mjs > /dev/null 2> "$R9/readings/verify-mb9.err" ) && echo "verify passed" || echo "verify failed"
grep -o "G-BUNDLE-RATCHET.\{0,200\}" "$R9/readings/verify-mb9.err" | head -1 || true
size=$(grep -o "forbidden: [0-9]*" "$R9/readings/verify-mb9.err" | grep -o "[0-9]*" || true)
if [ -n "$size" ]; then
    echo "$size" > "$T/.bundle-ratchet"
    echo "== verify with the ratchet at $size"
    ( cd "$T" && node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' ) || true
    t "$T" checkout -q -- .bundle-ratchet
fi
echo "== $(date +%T) public-surface.spec.ts with dist/"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts 2>&1 | grep -E "×|Test Files|Tests " | tail -8 ) || true
echo "== $(date +%T) done"
