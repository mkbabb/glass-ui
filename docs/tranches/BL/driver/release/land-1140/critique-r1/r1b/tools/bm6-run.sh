#!/usr/bin/env bash
# bm6-run.sh <ref> <chromium|webkit> <label> <vitest args...>: BM-6's presentation witnesses
# (vitest browser files) on the tree at <ref>, in one engine; readings to
# readings/bm6/<label>-<engine>/, the run's log beside them. The critic's round-3 probes
# (critic-r3.browser.test.ts and its fixture) sit untracked in the tree. The tree is left back
# on `land`. Run under the guard (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head
REF="$1"; ENG="$2"; LABEL="$3"; shift 3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
OUT=$L/critique-r1/r1b/readings/bm6/$LABEL-$ENG; mkdir -p "$OUT"
git -C "$T" checkout -q "$REF" || exit 2
trap 'git -C "$T" checkout -q land' EXIT
cd "$T" || exit 2
GLASS_BROWSER="$ENG" PRESENT_OUT="$OUT" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --no-file-parallelism "$@" > "$OUT/run.log" 2>&1
echo "rc=$?" >> "$OUT/run.log"
grep -E "Test Files|Tests |rc=" "$OUT/run.log" | tail -3
