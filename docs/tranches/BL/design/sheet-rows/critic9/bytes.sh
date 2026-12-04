#!/usr/bin/env bash
# bytes.sh: the library built at mb9, the package verifier against the committed ratchet and at
# the figure it reports (the ratchet file put back), public-surface.spec.ts with that dist/; then
# vue-tsc on mb9's source. dist/ removed after; the tree ends on mb9, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -- .bundle-ratchet 2>/dev/null || true; rm -rf "$T/dist"; t "$T" checkout -q -f mb9; t "$T" status --short | head -3; }
trap finish EXIT
rm -rf "$T/dist"
t "$T" checkout -q mb9
echo "== $(date +%T) bytes mb9: build @ $(t "$T" rev-parse --short HEAD) (tree $(t "$T" rev-parse --short 'HEAD^{tree}'))"
( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -3 )
echo "== verify against the committed ratchet ($(cat "$T/.bundle-ratchet"))"
( cd "$T" && node scripts/verify-export-types.mjs > /dev/null 2> "$C9/readings/verify-mb9.err" ) && echo "verify passed" || echo "verify failed"
size=$(grep -o "forbidden: [0-9]*" "$C9/readings/verify-mb9.err" | grep -o "[0-9]*" || true)
grep -o '[0-9]\{7\} > [0-9]\{7\}' "$C9/readings/verify-mb9.err" | head -1 || true
if [ -n "$size" ]; then
    echo "$size" > "$T/.bundle-ratchet"
    echo "== verify with the ratchet at $size"
    ( cd "$T" && node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' ) || true
    t "$T" checkout -q -- .bundle-ratchet
fi
echo "== $(date +%T) public-surface.spec.ts with dist/"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts 2>&1 | grep -E "×|Test Files|Tests " | tail -8 ) || true
echo "== $(date +%T) typecheck mb9 source"
st=0; ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit ) > "$C9/readings/tsc-src.txt" 2>&1 || st=$?; tail -4 "$C9/readings/tsc-src.txt"; echo "src exit $st"
echo "== $(date +%T) done"
