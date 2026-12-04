#!/usr/bin/env bash
# bytes.sh: on trees/critic7 at mb, the library built, the package verifier against the
# committed ratchet and at the figure it reports, then public-surface.spec.ts with that dist/.
# The ratchet file is put back as committed and dist/ removed; the tree ends on mb, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
trap 't "$T" checkout -q -- .bundle-ratchet; rm -rf "$T/dist"; t "$T" checkout -q -f mb; t "$T" status --short | head -3' EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q mb
echo "== $(date +%T) mb: build @ $(t "$T" rev-parse --short HEAD)"
( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -3 )
echo "== verify against the committed ratchet ($(cat "$T/.bundle-ratchet"))"
( cd "$T" && node scripts/verify-export-types.mjs > /dev/null 2> "$C7/readings/verify-mb.err" ) && echo "verify passed" || echo "verify failed"
size=$(grep -o "forbidden: [0-9]*" "$C7/readings/verify-mb.err" | grep -o "[0-9]*" || true)
grep -o "G-BUNDLE-RATCHET.\{0,200\}" "$C7/readings/verify-mb.err" | head -1 || true
if [ -n "$size" ]; then
    echo "$size" > "$T/.bundle-ratchet"
    echo "== verify with the ratchet at $size"
    ( cd "$T" && node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' ) || true
    t "$T" checkout -q -- .bundle-ratchet
fi
echo "== $(date +%T) public-surface.spec.ts with dist/"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts 2>&1 | grep -E "×|Test Files|Tests " | tail -8 ) || true
