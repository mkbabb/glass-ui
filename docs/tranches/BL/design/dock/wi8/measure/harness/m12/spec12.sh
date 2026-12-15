#!/usr/bin/env bash
# spec12.sh <lab> <port> <engine> <tag> <config> <spec> [grep]: MEASURE-12 part H. Run INSIDE a guarded run. Serves
# .m10-tip/hdist-<lab> (m12/build12.sh's harness pages) by vite preview on <port> (stopped on exit) and runs the tree's
# own <spec> by title against it (GLASS_UI_DEMO_URL), --workers=1, retries 0: Chromium's projects chromium-headless-new
# and coarse-touch (PROJECTS overrides), or WebKit's webkit and webkit-touch on WebKit 2287 (the config named, which for
# WebKit is a 2287 config). Report: logs/m12-spec/<lab>.<engine>.<tag>.json; the list lines to stdout.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T="${TREE:-/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip}"
LAB="$1"; PORT="$2"; E="$3"; TAG="$4"; CFG="$5"; SPEC="$6"; GREP="${7:-}"; O="$L/m12-spec"; mkdir -p "$O"
cp "$H/m12/vite.hpages.config.ts" "$T/m12-hpages.config.ts"
(cd "$T" && HP_OUT="hdist-$LAB" exec node node_modules/vite/bin/vite.js preview --config m12-hpages.config.ts --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
if [ -n "${PROJECTS:-}" ]; then P=""; for p in ${PROJECTS//,/ }; do P="$P --project=$p"; done
elif [ "$E" = webkit ]; then P="--project=webkit --project=webkit-touch"; else P="--project=chromium-headless-new --project=coarse-touch"; fi
echo "-- $LAB $E $TAG ($SPEC ${GREP:+-g \"$GREP\"}) $(date '+%T')"
(cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$PORT" PI_REPORT="$O/$LAB.$E.$TAG.json" node node_modules/@playwright/test/cli.js test -c "tests-visual/$CFG" "tests-visual/$SPEC" ${GREP:+-g "$GREP"} $P --workers=1 --retries=0 --reporter=list 2>&1 | grep -E "✓|✘|passed|failed|skipped|flaky|Error:|expected|Received|every seat shows" | head -40)
