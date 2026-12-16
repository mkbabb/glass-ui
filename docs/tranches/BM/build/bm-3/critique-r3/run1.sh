#!/usr/bin/env bash
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/critique-r3
cd "$C/../trees/critic2"
node node_modules/vite/bin/vite.js build --config "$C/vite.player.config.mts"
ls -la "$C/out"
diff <(sed 's#trees/[a-z0-9]*/##g' "$C/out/player-critic.js") <(sed 's#trees/[a-z0-9]*/##g' "$C/../proof/out/player-cure.js") && echo "the lane's player bundle equals mine"
