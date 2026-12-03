#!/usr/bin/env bash
# lib-bytes.sh: builds the library in the cure tree, runs the package verifier against the
# committed ratchet (a growth fails it), then with the ratchet set to the packed size (CLEAN
# expected), and puts the ratchet file back as committed.
#   guarded --timeout 30 -- tools/r2/lib-bytes.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
P="$TREES/cure"; t "$P" rev-parse --short HEAD > /dev/null
put_back() { t "$P" checkout -q -- .bundle-ratchet; t "$P" status --short .bundle-ratchet; }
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
ls -l dist/root-scroll-lock-*.js dist/composables/dom/index.d.ts 2>/dev/null
for f in dist/root-scroll-lock-*.js; do printf "%s gzip %s\n" "$f" "$(gzip -9c "$f" | wc -c | tr -d ' ')"; done
