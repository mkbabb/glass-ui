#!/bin/bash
# build.sh <base|cure|on-lanes>: the witness site on trees/pkg-<name>, into trees/w-<name>.
set -e
F=$(cd "$(dirname "$0")/.." && pwd); cd "$F/witness/app"
PKG=$1 OUT="$F/trees/w-$1" ~/.claude/guard/guarded --timeout 15 -- "$F/trees/tree/node_modules/.bin/vite" build --config vite.config.ts --logLevel warn
echo "witness $1 $(date +%H:%M:%S)"
