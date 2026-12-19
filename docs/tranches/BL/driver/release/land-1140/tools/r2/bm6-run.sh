#!/usr/bin/env bash
# Round 2's copy of tools/bm6-run.sh: the packages by tools/aliases.mts, readings in readings/r2/bm6/.
# bm6-run.sh <ref> <chromium|webkit> <label> <vitest args...>: BM-6's presentation witnesses
# (vitest browser files) on the tree at <ref>, in one engine; readings to
# readings/r2/bm6/<label>-<engine>/, the run's log beside them. The critic's round-3 probes
# (critic-r3.browser.test.ts and its fixture) are put in untracked for the run and taken out. The tree is left back
# on `land`. Run under the guard (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t
REF="$1"; ENG="$2"; LABEL="$3"; shift 3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
OUT=$L/readings/r2/bm6/$LABEL-$ENG; mkdir -p "$OUT"
git -C "$T" checkout -q "$REF" || exit 2
# BM-6's round 3 critic probes, untracked in the tree for this run only.
PROBES=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6/critic-r3-probes.patch
git -C "$T" apply "$PROBES" || exit 2
trap 'rm -f "$T/tests/components/presentations/critic-r3.browser.test.ts" "$T/tests/components/presentations/critic-r3.fixture.ts"; git -C "$T" checkout -q land' EXIT
cd "$T" || exit 2
GLASS_BROWSER="$ENG" PRESENT_OUT="$OUT" node node_modules/vitest/vitest.mjs run --config "$L/tools/r2/vitest.browser.land.config.mts" --no-file-parallelism "$@" > "$OUT/run.log" 2>&1
echo "rc=$?" >> "$OUT/run.log"
grep -E "Test Files|Tests |rc=" "$OUT/run.log" | tail -3
