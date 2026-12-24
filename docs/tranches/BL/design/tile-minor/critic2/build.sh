#!/usr/bin/env bash
# build.sh ref:label:harness ...: builds a harness folder at each ref of trees/crit2 into trees/crit2/dist-c-<label>.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-minor; T=$D/trees/crit2
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
for p in "$@"; do IFS=: read -r r l h <<< "$p"
 git -C "$T" checkout -q "$r"; mkdir -p "$T/demo/__tile"; cp "$D/$h"/* "$T/demo/__tile/"
 ( cd "$T" && node node_modules/vite/bin/vite.js build --config "$D/critic2/vite.config.mts" --logLevel warn )
 mv "$T/dist-demo" "$T/dist-c-$l"; rm "$T"/demo/__tile/*
done
git -C "$T" checkout -q lane; echo built
