#!/usr/bin/env bash
# dev15.sh <tree|-> <chromium|webkit> -- <cmd...>: MEASURE-15 part S. One guarded run: the tree's dev server on a free port
# (private Vite cache), then <cmd> with BASE set to it, from harness/s15. Chromium gets the GPU and ANGLE flags (m14/gpu.cjs).
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; H="$W/docs/tranches/BL/design/dock/wi8/measure/harness"
if [ "${DEV15_IN:-}" != 1 ]; then T="$1"; [ "$T" = - ] && T="$W"
  case "$2" in webkit) F=(--exclusive webkit --timeout 60);; *) F=(--cpu-cores 0 --timeout 60);; esac
  DEV15_IN=1 exec ~/.claude/guard/guarded "${F[@]}" -- bash "$0" "$T" "${@:2}"; fi
T="$1"; shift 3; cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$T/.w15-vite.config.ts"
export GLASS_REL_VITE_CACHE="$T/node_modules/.vite/s15"; [ -L "$T/node_modules" ] && export GLASS_REL_VITE_CACHE="$T/.vite-s15"
P=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close();});')
(cd "$T" && exec node /Users/mkbabb/Programming/glass-ui/node_modules/vite/bin/vite.js --config .w15-vite.config.ts --host 127.0.0.1 --port "$P" --strictPort) > /dev/null 2>&1 & SP=$!
trap 'kill $SP 2>/dev/null; rm -f "$T/.w15-vite.config.ts"' EXIT
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$P/" && break; sleep 0.5; done
cd "$H/s15"; export BASE="http://127.0.0.1:$P" GPU14_LOG="$H/../logs/s15/renderer.log" NODE_OPTIONS="--require $H/m14/gpu.cjs"; "$@"
