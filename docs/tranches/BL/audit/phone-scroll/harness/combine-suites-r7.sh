#!/usr/bin/env bash
# combine-suites-r7.sh: the unit suites on combine-r7.sh's trees, one tree after another
# with two workers: the overlay suites on a1112 (the cure over release/11.1.2), and the
# overlay and dock suites on each lane's cure-first tree. Under the guard:
#   guarded --timeout 30 -- ./combine-suites-r7.sh
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
L="$(pwd)/logs/r7/combine"
OVERLAY="tests/components/sheet tests/components/_shared tests/components/dialog tests/components/popover tests/components/select tests/components/menu tests/composables/motion"
DOCK="tests/components/custom/dock tests/components/dock tests/components/accordion"
one() { local tree="$1"; shift; (cd "$T/$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@") > "$L/$tree-vitest.log" 2>&1; echo "$tree vitest rc=$? $(date +%T)"; }
one a1112 $OVERLAY
one lane-dock-frames-ab $OVERLAY $DOCK
one lane-repin-ink-ab $OVERLAY $DOCK
