#!/usr/bin/env bash
# suites.sh <out.log> [ref]: guarded vitest (--maxWorkers=2) in trees/d1 over the dock (both
# folders), motion, pager-dots, dark-mode-toggle, labeled-field, switch, LabeledSwitch,
# button and styles tests. With a ref, the tree is checked out there for the run and goes
# back to branch r4 after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
OUT="$1"; REF="${2:-}"
back() { git -C "$T" checkout -q r4; }
trap back EXIT
[ -n "$REF" ] && git -C "$T" checkout -q "$REF"
cd "$T" && ~/.claude/guard/guarded --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
  tests/components/custom/dock tests/components/dock tests/composables/motion tests/components/pager-dots \
  tests/components/dark-mode-toggle.contract.test.ts tests/components/labeled-field.contract.test.ts \
  tests/components/switch.contract.test.ts tests/components/labeled-switch-mount-read.test.ts \
  tests/components/button tests/styles > "$OUT" 2>&1 || true
grep -E 'Test Files|Tests |FAIL' "$OUT" | sort -u | head -30
