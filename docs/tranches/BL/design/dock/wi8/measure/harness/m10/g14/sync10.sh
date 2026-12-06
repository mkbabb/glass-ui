#!/usr/bin/env bash
# sync10.sh: MEASURE-10 part H2. Lays the worktree's tests-visual/release-11-0-2.spec.ts (RU-125's restated `:805`)
# and the tenth's G-14 pieces (this directory's spec, config and the faced copy of the idle-fold page, under
# tests-visual/m10/) into .m10-tip. The tree's src is not touched.
set -eu
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.m10-tip"; D="$(cd "$(dirname "$0")" && pwd)"
cp "$W/tests-visual/release-11-0-2.spec.ts" "$T/tests-visual/release-11-0-2.spec.ts"
cp "$D/m10-g14.spec.ts" "$D/m10-g14.config.ts" "$T/tests-visual/"
mkdir -p "$T/tests-visual/m10"
cp "$D/fold-harness-faced.ts" "$D/fold-harness-faced.html" "$T/tests-visual/m10/"
echo "synced into $T"
