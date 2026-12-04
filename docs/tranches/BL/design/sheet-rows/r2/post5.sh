#!/usr/bin/env bash
# r2/post.sh: on trees/sr at base2 and cure5, after the browser chain: the library's bytes against the
# committed ratchet and at its own figure (tools/lib-bytes.sh), the typecheck (src, then the
# test project, which imports the built library), and the whole unit suite on two workers.
# Each step under the guard. Logs: r2/readings/bytes-base2.log, bytes-cure5.log, tsc-cure5.log, unit-cure5.log.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; R="$SR/r2/readings"; G="$HOME/.claude/guard/guarded"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
for b in base2 cure5; do
    t "$P" checkout -q "$b"; echo "$(date +%T) bytes $b"
    "$G" --timeout 30 -- bash "$SR/tools/lib-bytes.sh" sr > "$R/bytes-$b.log" 2>&1 || echo "bytes exit $?"
done
echo "$(date +%T) tsc"
( cd "$P" && "$G" --light --timeout 15 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo "src exit $?"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo "test exit $?"' ) > "$R/tsc-cure5.log" 2>&1 || echo "tsc exit $?"
echo "$(date +%T) units"
( cd "$P" && "$G" --timeout 40 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 ) > "$R/unit-cure5.log" 2>&1 || echo "units exit $?"
echo "$(date +%T) done: $(grep -E '^ +(Test Files|Tests) ' "$R/unit-cure5.log" | tr -s ' ' | tr '\n' ';')"
t "$P" status --short | head -3
