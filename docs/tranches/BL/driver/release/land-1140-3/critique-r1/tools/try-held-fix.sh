#!/usr/bin/env bash
# try-held-fix.sh: the critic's proposed cure for the directive's hold (a ref the site passes
# is never handed to `shallowRef`), applied uncommitted to trees/c at `cure`, the motion
# tests and the two attack files run, the diff kept as critique-r1/held-ref-fix.patch, and
# the file put back. Run from anywhere; every git command names the tree.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
C=$L/critique-r1; T=$L/trees/c
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
F=$T/src/composables/motion/scroll/vLatch.ts
python3 -I - "$F" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
old = """        const unit: Unit = { kind: kindOf(binding), held: shallowRef(heldOf(binding)), stop: null, motion: null, attached: true };
        units.set(el, unit);"""
new = """        // The hold goes into an empty shallow ref: `shallowRef` hands back a ref it is
        // given, and the site's own ref would then be written at each update.
        const unit: Unit = { kind: kindOf(binding), held: shallowRef(), stop: null, motion: null, attached: true };
        unit.held.value = heldOf(binding);
        units.set(el, unit);"""
assert s.count(old) == 1
open(p, "w").write(s.replace(old, new))
PY
git -C "$T" diff > "$C/held-ref-fix.patch"
set +e
( cd "$T" && /Users/mkbabb/.claude/guard/guarded --timeout 10 -- node node_modules/vitest/vitest.mjs run --config "$C/tools/vitest.crit.config.mts" --maxWorkers=2 tests/composables/motion/ > "$C/readings/unit-held-ref-fixed.txt" 2>&1 )
rc=$?
set -e
git -C "$T" checkout -q -- src/composables/motion/scroll/vLatch.ts
echo "rc=$rc; tree: $(git -C "$T" status --porcelain --untracked-files=no | wc -l | tr -d ' ') changed files"
grep -E "×|Test Files|Tests " "$C/readings/unit-held-ref-fixed.txt" | head
