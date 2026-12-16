#!/usr/bin/env bash
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/critique-r3
cd "$C/../trees/critic2"
node node_modules/vite/bin/vite.js build --config "$C/vite.fix.config.mts"
ls -la "$C/out"
