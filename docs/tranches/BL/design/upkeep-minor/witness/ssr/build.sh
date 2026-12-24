#!/bin/bash
# build.sh <tree> <name>: the server and client builds into trees/ssr-<name>.
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; export SRC="$1" SSR_OUT="$H/../../trees/ssr-$2"; mkdir -p "$SSR_OUT"
cd "$SRC"; V="$SRC/node_modules/.bin/vite"
~/.claude/guard/guarded -- bash -c "'$V' build --config '$H/vite.config.mjs' --mode development --ssr && '$V' build --config '$H/vite.config.mjs' --mode development" > "$SSR_OUT.log" 2>&1
