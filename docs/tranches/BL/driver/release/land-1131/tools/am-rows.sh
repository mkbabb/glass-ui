#!/usr/bin/env bash
# am-rows.sh: the WCAG lane's rows 1 to 8, each by `git am` on release/11.3.1, each sha256
# checked against the lane's LANDING table first. Row 9 (the ratchet) is not applied: its
# figure is re-measured on the head with the press step (tools/ratchet.sh).
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1131
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/rows
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
test -d "$W"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test "$(git -C "$W" rev-parse --abbrev-ref HEAD)" = release/11.3.1
test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
for pair in 1-pill-edge:f1b9202c 2-table-ink:ef19aa9d 3-placeholder:90b2a673 4-error-red:858216de \
  5-dialog-red:99c9b840 6-unit-rows:3489a532 7-unit-dialog-red:9abb129f 8-button-ink:dbd728e3; do
  row=${pair%%:*}; want=${pair##*:}
  sum=$(shasum -a 256 "$D/$row.patch" | cut -c1-8)
  [ "$sum" = "$want" ] || { echo "sha mismatch $row: $sum"; exit 3; }
  git -C "$W" am -q "$D/$row.patch"
  echo "$(date '+%F %T') commit $(git -C "$W" rev-parse --short HEAD): wcag row $row by git am (sha256 $sum)" >> "$R/logs/runs.log"
done
git -C "$W" log --format='%h %an %ad %s' --date=format:%H:%M:%S -10
