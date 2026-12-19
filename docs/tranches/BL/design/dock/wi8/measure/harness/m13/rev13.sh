#!/usr/bin/env bash
# rev13.sh <engine> <port>: MEASURE-13 part H.3, RU-338: the twelve reversal cells (scenarios-m12, the twelfth's) on
# diag13's build, rows with the carrier's log (`h12`: each reversal the exchange re-places, with every face's role
# before and after) in rows/m13-rev.<engine>/.
H="$(cd "$(dirname "$0")/.." && pwd)"; E="$1"; PORT="$2"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
cd "$H"
for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do
  node m12/probe12.mjs "$W" dock-wi8 "scenarios-m12/$s.json" --port "$PORT" --engine "$E" --out "../rows/m13-rev.$E" --no-strip 2>&1 | cut -c1-120
done
