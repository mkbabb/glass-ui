#!/usr/bin/env bash
# judge-all.sh: every witness reading in readings/ through judge.mjs, into readings/verdicts.md.
# A reading's expectation follows its label: v11.3.0 and the stack are judged as the base
# (what passes there is what the base already does; a red there is a behaviour it lacks),
# the cure and the gate as the cure (gate-shape0309 is the gate over the corners lane's patch of 03:09, gate over its patch of 04:40), and each plant as the cure, so its red is the plant
# caught. cure-paint is the cure's paint and reduced-motion cells read again after the
# trim-band reading was clamped to the capture (the first run could not read the bottom bands).
# Round 2: cure-r2 is the round-2 cure, gate-r2 the gate over the corners lane's patch as
# read at 05:59, gate-r2b the same over its patch of 06:32, plant-nocover-r2 the no-cover
# plant on the round-2 cure. Round 3: cure-r3 the round-3 cure, gate-r3 the gate over the
# corners lane's patch of 07:15 (branch gate-r3b), plant-nocover-r3 the no-cover plant on
# the round-3 cure.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
cd "$L/readings" || exit 2
{
for f in base stack cure cure-paint gate-shape0309 gate plant-nocover plant-nobridge plant-noplace plant-masktrack cure-r2 gate-r2 gate-r2b plant-nocover-r2 cure-r3 gate-r3 plant-nocover-r3; do
  for e in chromium webkit; do
    [ -f "$f-$e.json" ] || continue
    x=cure; case $f in base|stack) x=base;; plant-*) x=${f#plant-}; x=${x%-r[23]};; esac
    b=""; [ -f "base-$e.json" ] && [ "$f" != base ] && b="--base base-$e.json"
    node "$L/tools/judge.mjs" "$f-$e.json" $b --expect $x --label $f
    echo
  done
done
} > verdicts.md
grep "^### " verdicts.md
