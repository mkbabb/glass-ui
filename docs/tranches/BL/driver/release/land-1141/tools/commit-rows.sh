#!/bin/bash
# Rows 1 to 4 of the tests lane, one commit each, on release/11.4.1, by explicit path.
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1141
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/rows
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/texts
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test "$(git -C "$W" branch --show-current)" = release/11.4.1
test "$(git -C "$W" rev-parse --short=9 HEAD)" = 380ec2b57
for n in 1 2 3 4; do
  p=$(ls "$R/$n"-*.patch)
  git -C "$W" apply --check "$p"
  git -C "$W" apply "$p"
  files=$(git -C "$W" apply --numstat -R "$p" | cut -f3)
  # shellcheck disable=SC2086
  git -C "$W" add -- $files
  git -C "$W" commit -q -F "$T/msg-$n.txt" -- $files
  git -C "$W" log --oneline -1
done
git -C "$W" status --short
