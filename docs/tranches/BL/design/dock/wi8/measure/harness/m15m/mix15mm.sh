#!/usr/bin/env bash
# mix15mm.sh: MEASURE-15 part M, m13m/mix13m.sh on the one tree alone (the tip in Chromium, WebKit 2311 and 2370), its logs in
# logs/m15m/mix; v11.3.1's cells are MEASURE-13's (logs/m13m/mix/cells.v1131.*), the tag unchanged. mix13m.sh's header follows.
# mix13m.sh: MEASURE-13 part M, RU-336's edge-mix witness: the mix-crash lane's real-dock reader (its harness and its 15
# colour sets, design/mix-crash-1131/tools, read-only; m13m/mixcells13m.mjs) on the one build's tree (.s13-tree) and on
# v11.3.1's (.m13-1131), each built into dist-mix13 (emptied by its build). The tip read in Chromium, WebKit 2311 (the
# build Playwright 1.61.1 resolves) and WebKit 2370 (the ruling names 2336, which is not installed here; 2370 is the
# lane's next build that draws every set); v11.3.1 in Chromium and 2311. One guarded run per engine (WebKit under
# --exclusive webkit), its start load by m10/at10.sh. Logs: logs/m13m/mix/.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15m/mix"; G=~/.claude/guard/guarded; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131; mkdir -p "$L"
for pair in "tip:$W/.s13-tree"; do
  lab="${pair%%:*}"; T="${pair#*:}"
  mkdir -p "$T/tests-visual/mix-crash"; cp "$D/tools/harness/mix-harness.html" "$D/tools/harness/mix-harness.ts" "$T/tests-visual/mix-crash/"; cp "$D/tools/vite.mix.config.ts" "$T/mix.config.ts"
  (cd "$T" && MIX_OUT=dist-mix13 $G --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config mix.config.ts --logLevel warn) > "$L/build.$lab.log" 2>&1 || { echo "build $lab failed"; continue; }
  echo '<!doctype html><title>mix build</title>' > "$T/dist-mix13/index.html"
  case "$lab" in tip) ENGS="chromium webkit webkit-2370";; *) ENGS="chromium webkit";; esac
  for e in $ENGS; do
    case "$e" in chromium) FL=(--cpu-cores 0);; *) FL=(--exclusive webkit); [ "${WK_HELD:-0}" = 1 ] && FL=(--cpu-cores 0);; esac
    $G "${FL[@]}" --timeout 30 -- "$H/m10/at10.sh" "m15m-mix-$lab-$e" bash -c '
      cd "$0" && (MIX_OUT=dist-mix13 exec node node_modules/vite/bin/vite.js preview --config mix.config.ts --host 127.0.0.1 --port 5671 --strictPort) > /dev/null 2>&1 &
      SP=$!; trap "kill $SP 2>/dev/null" EXIT
      for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 http://127.0.0.1:5671/tests-visual/mix-crash/mix-harness.html && break; sleep 0.5; done
      node "$1" "$2" "$3" 5671 "$4/cells.$3.$2.json" > "$4/cells.$3.$2.txt" 2>&1; echo "rc=$?" >> "$4/cells.$3.$2.txt"' "$T" "$H/m13m/mixcells13m.mjs" "$e" "$lab" "$L"
    rc=$?; echo "$lab $e rc=$rc: $(grep -c '^CRASH' "$L/cells.$lab.$e.txt" 2>/dev/null) crash, $(grep -c '^alive' "$L/cells.$lab.$e.txt" 2>/dev/null) alive"
    [ $rc = 75 ] && exit 75
  done
done
exit 0
