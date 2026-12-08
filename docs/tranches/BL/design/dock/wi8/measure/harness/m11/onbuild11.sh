#!/usr/bin/env bash
# onbuild11.sh <dist-dir name> <engine> <rows-out> <cells...>: run INSIDE a guarded run. Serves .m10-tip/<dist-dir> with vite
# preview on 5592 (a child of this run, stopped on exit), and reads each probe cell (probe.mjs, the scenarios' search order
# m11, m10, m9, m6, m5, m3) in <engine> into <rows-out>. An item that starts with "node " is a side cell's command, run
# from the harness directory as given (it names port 5592 and the engine itself).
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
DIST="$1"; E="$2"; OUT="$3"; shift 3; PORT="${ONBUILD_PORT:-5592}"  # ONBUILD_PORT: a second leg beside a running batch
scen() { for d in scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; echo "MISSING-$1"; }
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
mkdir -p "$OUT"
for c in "$@"; do
  case "$c" in
    "node "*) echo "-- side: $c"; (cd "$H" && sh -c "$c" 2>&1 | cut -c1-400);;
    *) (cd "$H" && node probe.mjs "$W" dock-wi8 "$(scen "$c")" --port "$PORT" --engine "$E" --out "$OUT" --no-strip 2>&1 | cut -c1-200);;
  esac
done
