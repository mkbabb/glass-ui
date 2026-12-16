#!/usr/bin/env bash
# row.sh: cut rows/01-dock-edge-mix-warning.patch from the tree's working files against
# v11.3.0, with no stage and no commit: a mail header over `git diff` (and a new-file diff
# for the test the row adds), which `git am` applies. Then check it applies to the tree's
# index, which is v11.3.0's.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
OUT=$D/rows/01-dock-edge-mix-warning.patch
NEW=tests/components/custom/dock/GlassDock.edge-mix-warning.test.ts
{
  printf 'From 0000000000000000000000000000000000000000 Mon Sep 17 00:00:00 2001\n'
  printf 'From: Mike Babb <mike7400@gmail.com>\n'
  printf 'Date: %s\n' "$(date -R)"
  printf 'Subject: [PATCH] fix(dock): a development build names an edge that mixes two\n colour mixes\n\n'
  cat "$D/tools/row-message.txt"
  printf -- '---\n'
  git -C "$T" diff --stat=72 v11.3.0 -- CHANGELOG.md src tests | sed '$d'
  (cd "$T" && git diff --no-index --stat=72 -- /dev/null "$NEW" | sed '$d' | sed 's|/dev/null => ||') || true
  printf ' 5 files changed, %s insertions(+)\n\n' "$(( $(git -C "$T" diff --numstat v11.3.0 -- CHANGELOG.md src tests | awk '{s+=$1} END {print s}') + $(wc -l < "$T/$NEW") ))"
  git -C "$T" diff v11.3.0 -- CHANGELOG.md src tests
  (cd "$T" && git diff --no-index -- /dev/null "$NEW") || true
  printf -- '-- \n2.0\n\n'
} > "$OUT"
git -C "$T" apply --check --cached "$OUT" && echo "applies to v11.3.0's index"
echo "$(wc -c < "$OUT") B, sha256 $(shasum -a 256 "$OUT" | cut -d' ' -f1)"
