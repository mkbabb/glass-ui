#!/usr/bin/env bash
# beside16.sh <chromium|webkit> <tip,prev,base>: beside16.mjs in trees/t16, one guarded run. SIT16=1: the caller holds the WebKit slot.
set -uo pipefail
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/pass-16; T="$P/trees/t16"
G=(~/.claude/guard/guarded --cpu-cores 0 --timeout 20 --); [ "$1" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 13 --); [ "${SIT16:-}" = 1 ] && G=(env)
cp "$P/harness/beside16.mjs" "$T/beside16.mjs"; cp "$P/harness/beside16.fixture.ts" "$T/tests/components/custom/dock/"
cd "$T" && "${G[@]}" node beside16.mjs "$1" "$2" "$T/beside.$1.json" > "$P/readings/logs/r2-beside.$1.txt" 2>&1; echo "beside $1 rc=$?"
