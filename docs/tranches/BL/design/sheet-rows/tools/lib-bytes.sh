#!/usr/bin/env bash
# lib-bytes.sh <tree>: builds the library in trees/<tree> at its HEAD, runs the package
# verifier against the committed ratchet (a growth fails it), then with the ratchet set to the
# packed size, and puts the ratchet file back as committed. Prints the sheet stylesheet's size.
#   guarded --timeout 30 -- tools/lib-bytes.sh pr
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/$1"; t "$P" rev-parse --short HEAD > /dev/null
put_back() { t "$P" checkout -q -- .bundle-ratchet; t "$P" status --short | head -3; }
trap put_back EXIT
cd "$P"
echo "== build @ $(t "$P" rev-parse --short HEAD)"
node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -3
echo "== verify against the committed ratchet ($(cat .bundle-ratchet))"
node scripts/verify-export-types.mjs > /dev/null 2> verify.err || true
grep -o "G-BUNDLE-RATCHET[^\n]*" verify.err | head -1
size=$(grep -o "forbidden: [0-9]*" verify.err | grep -o "[0-9]*" || true); rm -f verify.err
if [ -n "$size" ]; then
    echo "$size" > .bundle-ratchet
    echo "== verify with the ratchet at $size"
    node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}'
fi
for f in $(grep -l 'sheet-content-region' dist/styles/*.css dist/*.css 2>/dev/null | head -3); do printf "%s raw %s gzip %s\n" "$f" "$(wc -c < "$f" | tr -d ' ')" "$(gzip -9c "$f" | wc -c | tr -d ' ')"; done
