#!/usr/bin/env bash
# unit.sh <ref> <label> <file>...: the round-2 critic's unit reads on trees/c2 at <ref>, with
# the cure's useScrollLatch.test.ts and the critic's attack files copied in; one guarded light
# run; log in critique-r2/readings/unit-<label>.txt. The tree goes back to `cure` after.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
C=$L/critique-r2; T=$L/trees/c2; REF="$1"; LABEL="$2"; shift 2
G=/Users/mkbabb/.claude/guard/guarded
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
A=$T/tests/composables/motion
cleanup() {
  rm -f "$A/held-r2-attack.test.ts" "$A/held-attack.test.ts" "$A/held-ref-rerender.test.ts"
  git -C "$T" checkout -q -- tests/composables/motion/useScrollLatch.test.ts
  git -C "$T" checkout -q cure
}
trap cleanup EXIT
git -C "$T" checkout -q "$REF"
git -C "$T" show cure:tests/composables/motion/useScrollLatch.test.ts > "$A/useScrollLatch.test.ts"
cp "$C/tools/held-r2-attack.test.ts" "$A/"
cp "$L/critique-r1/tools/held-attack.test.ts" "$L/critique-r1/tools/held-ref-rerender.test.ts" "$A/"
out=$C/readings/unit-$LABEL.txt
echo "== $(date '+%F %T') $LABEL at $REF ($(git -C "$T" rev-parse --short HEAD)), vLatch.ts $(git -C "$T" rev-parse --short HEAD:src/composables/motion/scroll/vLatch.ts)" > "$out"
cd "$T"
set +e
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --config "$C/tools/vitest.crit.config.mts" --maxWorkers=2 "$@" >> "$out" 2>&1
rc=$?
set -e
echo "rc=$rc" >> "$out"
grep -E "✓|×|FAIL|Test Files|Tests " "$out" | tail -40
