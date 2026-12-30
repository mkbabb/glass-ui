#!/usr/bin/env bash
# tree16.sh: makes trees/t16 from the branch's tip, with ff630cb33's dock in base/ and round 2's (91f0697f5) in prev/. Removes nothing.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui; P=$M/docs/tranches/BL/design/dock/wi8/pass-16; T=$P/trees/t16; W=$M/.claude/worktrees/bl/dock/wi8
[ -e "$T" ] && { echo "$T stands"; exit 1; }
mkdir -p "$T/base" "$T/prev"
git -C "$W" archive HEAD -- . ':!docs' | tar x -C "$T"
git -C "$T" init -q
ln -s $M/node_modules "$T/node_modules"
for x in base:ff630cb33 prev:91f0697f5; do
  n=${x%%:*} r=${x##*:}
  git -C "$W" archive HEAD -- . ':!docs' ':!demo' ':!tests-visual' ':!src/components/dock' | tar x -C "$T/$n"
  git -C "$W" archive "$r" -- src/components/dock | tar x -C "$T/$n"
  ln -s $M/node_modules "$T/$n/node_modules"
done
git -C $M archive release/11.5.0 -- tests/components/presentations/harness.ts tests/components/custom/dock/run-status.browser.test.ts tests/components/custom/dock/run-status.fixture.ts | tar x -C "$T"
bash "$P/harness/sync16.sh"; du -sh "$T"
