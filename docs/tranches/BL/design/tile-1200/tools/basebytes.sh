#!/bin/bash
# basebytes.sh: the base's library build, its payload and its one-Button page; then the cure's again from its own commit
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200; T=$D/trees/t; [ -z "$(git -C "$T" status --porcelain)" ]; cd "$T"
for p in "$(git -C "$T" rev-list --max-parents=0 HEAD):base" "master:cure"; do
    git -C "$T" checkout -q "${p%%:*}"; npx vite build > "$D/readings/${p##*:}-lib.log" 2>&1; npm run payload > "$D/readings/${p##*:}-payload.log" 2>&1 || true
    mkdir -p "$D/trees/x/pkg-${p##*:}"; rsync -a --delete dist package.json "$D/trees/x/pkg-${p##*:}/" --exclude node_modules; node "$D/tools/bytes.mjs" "${p##*:}"
done
