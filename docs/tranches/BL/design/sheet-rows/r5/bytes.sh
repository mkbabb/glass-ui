#!/usr/bin/env bash
# bytes.sh <label...>: tools/lib-bytes.sh's reading on trees/sr5 at each branch: the library
# built, the package verifier against the committed ratchet, then at the packed figure, the
# ratchet file put back as committed. The tree ends on mb6o, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
trap 't "$T" checkout -q -- .bundle-ratchet; t "$T" checkout -q -f mb6o; t "$T" status --short | head -3' EXIT
for label in "$@"; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    echo "== $label: build @ $(t "$T" rev-parse --short HEAD)"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -3 )
    echo "== verify against the committed ratchet ($(cat "$T/.bundle-ratchet"))"
    ( cd "$T" && node scripts/verify-export-types.mjs > /dev/null 2> "$R5/readings/verify-$label.err" ) || true
    grep -o "G-BUNDLE-RATCHET[^\n]*" "$R5/readings/verify-$label.err" | head -1 || true
    size=$(grep -o "forbidden: [0-9]*" "$R5/readings/verify-$label.err" | grep -o "[0-9]*" || true)
    if [ -n "$size" ]; then
        echo "$size" > "$T/.bundle-ratchet"
        echo "== verify with the ratchet at $size"
        ( cd "$T" && node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' ) || true
        t "$T" checkout -q -- .bundle-ratchet
    fi
    ls -la "$T/dist/components/sheet/detents/" 2>/dev/null | grep -c "d.ts" || true
done
