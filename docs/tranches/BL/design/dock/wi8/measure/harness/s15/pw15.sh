#!/usr/bin/env bash
# pw15.sh <label> <tree|-> <projects> <grep> <spec>...: MEASURE-15 part S. One guarded run of a tree's own tests-visual specs
# (workers 1) on its own dev server with a private Vite cache; `-` is the worktree. Projects named webkit* take the
# --exclusive webkit lock, others --cpu-cores 0. Log and report: logs/s15/pw-<label>.{txt,json}; prints the counts and the failures.
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; H="$W/docs/tranches/BL/design/dock/wi8/measure/harness"; L="$H/../logs/s15"; mkdir -p "$L"
LAB="$1"; T="$2"; PROJ="$3"; GREP="$4"; shift 4; [ "$T" = - ] && T="$W"
cp "$H/s15/w15.config.ts" "$T/tests-visual/w15-$LAB.config.ts"
cp /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache/rel-vite.config.ts "$T/.w15-$LAB-vite.config.ts"
trap 'rm -f "$T/tests-visual/w15-$LAB.config.ts" "$T/.w15-$LAB-vite.config.ts"' EXIT
export W15_VITE=".w15-$LAB-vite.config.ts" GLASS_REL_VITE_CACHE="$T/node_modules/.vite/s15-$LAB"; [ -L "$T/node_modules" ] && export GLASS_REL_VITE_CACHE="$T/.vite-s15-$LAB"
export PW15_OUT="$T/test-results/s15-$LAB" PI_REPORT="$L/pw-$LAB.json" PW15_PORT; PW15_PORT=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
case "$PROJ" in webkit*) F=(--exclusive webkit --timeout 60);; *) F=(--cpu-cores 0 --timeout 60);; esac
P=(); for p in ${PROJ//,/ }; do P+=("--project=$p"); done; S=(); for s in "$@"; do S+=("tests-visual/$s"); done
CLI="$T/node_modules/@playwright/test/cli.js"; [ -f "$CLI" ] || CLI=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js; cd "$T"; ~/.claude/guard/guarded "${F[@]}" -- node "$CLI" test -c tests-visual/w15-$LAB.config.ts "${S[@]}" -g "$GREP" "${P[@]}" --workers=1 > "$L/pw-$LAB.txt" 2>&1; rc=$?
grep -E '^\s+(✘|[0-9]+ (passed|failed|flaky|skipped|did not run|interrupted))|REFUSED|^Error' "$L/pw-$LAB.txt" | cut -c1-220; echo "rc=$rc"; exit $rc
