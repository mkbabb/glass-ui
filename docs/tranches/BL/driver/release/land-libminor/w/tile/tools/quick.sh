#!/usr/bin/env bash
# quick.sh: the unit files the tile touches, and the source's types, on the tree as it stands.
set -euo pipefail
T="$(cd "$(dirname "$0")/.." && pwd)/trees/t"; cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 toggle-group roving easing.contract tests/styles 2>&1 | tail -60 || true
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json && echo types clean
