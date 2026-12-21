#!/usr/bin/env bash
# units14.sh [vitest args...]: MEASURE-14 part H.1 (RU-392): the unit suite on the clean tree (.m13-1131 as m14/cleantree14.sh
# laid it), every leftover file of the last ref excluded, --maxWorkers=2. Run inside the caller's guarded run.
V=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m13-1131
EX=(); while read -r f; do case "$f" in *.test.ts|*.test.tsx|*.spec.ts) EX+=(--exclude "$f");; esac; done < "$V/.leftover"
cd "$V" && exec node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${EX[@]}" "$@"
