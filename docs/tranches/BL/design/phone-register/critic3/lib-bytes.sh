#!/usr/bin/env bash
# lib-bytes.sh <tree>: the round 3 critic's library build in trees/<tree>, the package verifier
# against the committed ratchet, then with the ratchet at the packed figure; the ratchet file is
# put back from a copy (no git checkout). Run through guarded.
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
P="$PR/trees/$1"
case "$1" in critic3-base|critic3-cure) ;; *) echo "refused: $1" >&2; exit 9 ;; esac
[ -d "$P/.git" ] && [ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ] || { echo "refused: not its own root" >&2; exit 9; }
cp "$P/.bundle-ratchet" "$PR/critic3/.ratchet-$1"
trap 'cp "$PR/critic3/.ratchet-$1" "$P/.bundle-ratchet"; rm -f "$PR/critic3/.ratchet-$1" "$P/verify.err"; git -C "$P" status --short .bundle-ratchet' EXIT
cd "$P"
echo "== build $1 @ $(git -C "$P" rev-parse --short HEAD)"
node node_modules/vite/bin/vite.js build --logLevel warn 2>&1 | tail -2
echo "== verify against the committed ratchet ($(cat .bundle-ratchet))"
node scripts/verify-export-types.mjs > /dev/null 2> verify.err || true
grep -o "G-BUNDLE-RATCHET.\{0,200\}" verify.err | head -2 || true
size=$(grep -o "forbidden: [0-9]*" verify.err | grep -o "[0-9]*" | head -1 || true)
if [ -n "$size" ]; then
  echo "$size" > .bundle-ratchet
  echo "== verify with the ratchet at $size"
  node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' || true
else
  node scripts/verify-export-types.mjs | grep -o '"ratchet":{[^}]*}' || true
fi
echo "== npm pack --dry-run"
npm pack --dry-run --json 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s)[0];console.log("unpackedSize",j.unpackedSize,"size",j.size,"files",j.entryCount)})'
for f in dist/root-scroll-lock-*.js dist/components/sheet/styles.css README.md; do [ -f "$f" ] && printf "%s raw %s gzip %s\n" "$f" "$(wc -c < "$f" | tr -d ' ')" "$(gzip -9c "$f" | wc -c | tr -d ' ')"; done
grep -l "useRootScrollLock" dist/*.d.ts dist/composables/dom/*.d.ts 2>/dev/null | head
