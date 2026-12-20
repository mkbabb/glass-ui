#!/usr/bin/env bash
# pw.sh <config> <projects> <grep> <log> <specs...>: MEASURE-13 part S. Inside a guarded run: the worktree's own
# tests-visual specs by Playwright (workers 1), against a dev server of the worktree on 127.0.0.1:5663 (s13/dev.sh),
# Chromium's projects with software ANGLE (PI_ANGLE=swiftshader). Output under logs/s13/pw-out.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
CFG="$1"; PROJ="$2"; GREP="$3"; LOG="$4"; shift 4
P=(); for p in ${PROJ//,/ }; do P+=(--project "$p"); done
exec bash "$H/s13/dev.sh" "$W" 5663 -- bash -c 'cd "'"$W"'" && GLASS_UI_DEMO_PORT=5663 GLASS_UI_DEMO_URL=http://127.0.0.1:5663 PI_ANGLE=swiftshader node /Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js test --config "$0" "${@:1}" --workers=1 --reporter=list --output "'"$H"'/../logs/s13/pw-out" > "'"$LOG"'" 2>&1' "$CFG" "${P[@]}" --grep "$GREP" "$@"
