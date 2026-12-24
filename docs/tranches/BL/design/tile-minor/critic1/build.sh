#!/usr/bin/env bash
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-minor; T=$D/trees/crit1
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
grep -qx demo/__tile "$T/.git/info/exclude" || printf 'demo/__tile\ndist-demo\ndist-c-*\n' >> "$T/.git/info/exclude"
for p in ${P:-v0:base lane:cure stack:stack}; do
 git -C "$T" checkout -q "${p%%:*}"; mkdir -p "$T/demo/__tile"; cp $D/critic1/harness/* "$T/demo/__tile/"
 ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$D/critic1/vite.config.mts" --logLevel warn )
 mv "$T/dist-demo" "$T/dist-c-${p##*:}"
done
git -C "$T" checkout -q lane; echo built
