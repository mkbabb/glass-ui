#!/usr/bin/env bash
# Reads the base, checks trees/k2 against round 2's tree ids, and opens branch h3 (rel with
# round 2's hand-over patch, to be edited into round 3's).
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
echo "$(date '+%F %T') release/11.2.0 local $(git -C "$REL" rev-parse release/11.2.0)"
echo "ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -f1); v11.2.0 tag: '$(git -C "$REL" ls-remote origin refs/tags/v11.2.0 | cut -f1)'"
git -C "$REL" log --oneline -3 release/11.2.0
for b in rel wheel armed offscrim handover three cure; do echo "$b $(s "$T" rev-parse --short=12 "$b^{tree}")"; done
[ -z "$(s "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
s "$T" checkout -q -B h3 rel
s "$T" apply "$REC/rows/d15-handover.patch"
s "$T" status --short
