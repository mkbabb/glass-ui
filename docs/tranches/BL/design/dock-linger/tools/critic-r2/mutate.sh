#!/usr/bin/env bash
# mutate.sh <tree> <name> <python-replace-old> <python-replace-new> <log>: one line of the cure
# taken out, the rule file run, the source put back with git -C <tree> checkout.
set -euo pipefail
T="$1"; NAME="$2"; OLD="$3"; NEW="$4"; LOG="$5"
F="$T/src/components/dock/composables/useDockState.ts"
test -d "$T/.git"
python3 - "$F" "$OLD" "$NEW" <<'PY'
import sys
p, old, new = sys.argv[1:]
s = open(p).read()
assert s.count(old) == 1, ("not unique", old)
open(p, "w").write(s.replace(old, new))
PY
( cd "$T" && node node_modules/vitest/vitest.mjs run tests/components/custom/dock/GlassDock.linger.test.ts --maxWorkers=2 > "$LOG" 2>&1 ) || true
git -C "$T" checkout -- src/components/dock/composables/useDockState.ts
git -C "$T" diff --quiet -- src && echo "restored"
echo "== $NAME"; sed 's/\x1b\[[0-9;]*m//g' "$LOG" | grep -E '^ FAIL|Tests ' | head -12
