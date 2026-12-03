#!/usr/bin/env bash
# lib-bytes.sh <tree>...: builds the library in each of the round 2 critic's trees and reads
# the packed (unpacked-bytes) size with a dry-run pack, the lock chunk's bytes, and the
# public surface spec against the build. Writes nothing outside the tree's dist/.
#   guarded --timeout 30 -- ./lib-bytes.sh critic2-base critic2-cure
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
for label in "$@"; do
    case "$label" in critic2-base|critic2-cure) ;; *) echo "refused: $label" >&2; exit 9 ;; esac
    T=$PR/trees/$label
    [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
    cd "$T"
    echo "== $label @ $(git -C "$T" rev-parse --short HEAD), ratchet $(cat .bundle-ratchet)"
    start=$(date +%s)
    node node_modules/vite/bin/vite.js build --logLevel warn > "$PR/critic2/readings/lib-build-$label.log" 2>&1
    echo "built in $(( $(date +%s) - start )) s"
    npm pack --dry-run --json --ignore-scripts --silent 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const m=JSON.parse(s)[0];console.log("unpackedSize", m.unpackedSize, "files", m.entryCount)})'
    for f in dist/root-scroll-lock-*.js; do echo "$f raw $(wc -c < "$f" | tr -d ' ') gzip $(gzip -9c "$f" | wc -c | tr -d ' ')"; done
    grep -l "useRootScrollLock" dist/dom.js dist/glass-ui.js dist/composables/dom/index.d.ts 2>/dev/null | tr '\n' ' '; echo
    grep -ho 'from"./root-scroll-lock-[^"]*"\|from "./root-scroll-lock-[^"]*"' dist/*.js 2>/dev/null | sort | uniq -c
    for f in $(ls dist/*.css 2>/dev/null | grep -i sheet); do echo "$f raw $(wc -c < "$f" | tr -d ' ') gzip $(gzip -9c "$f" | wc -c | tr -d ' ')"; done
    if [ "$label" = critic2-cure ]; then
        node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts 2>&1 | grep -E 'Test Files|Tests |FAIL|×' | head -8
    fi
done
