#!/usr/bin/env bash
# r3-row.sh: cut the round-3 row from the tree's working files against v11.3.0, with no
# stage and no commit: a mail header over `git diff` of the two files, which `git am`
# applies. The row keeps round 1's file name (the record cannot remove a file); round 1's
# bytes are in logs/r1-withdrawn-dock-edge-mix-warning.patch, round 2's in
# logs/r2-withdrawn-dock-edge-mix.patch. Then check the row applies
# to the tree's index, which is v11.3.0's.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
OUT=$D/rows/01-dock-edge-mix-warning.patch
FILES=(CHANGELOG.md src/components/dock/README.md)
{
  printf 'From 0000000000000000000000000000000000000000 Mon Sep 17 00:00:00 2001\n'
  printf 'From: Mike Babb <mike7400@gmail.com>\n'
  printf 'Date: %s\n' "$(date -R)"
  printf 'Subject: [PATCH] docs(dock): name the colours the edge mixes, and the WebKit\n build that crashes on two mixes\n\n'
  cat "$D/tools/r3-row-message.txt"
  printf -- '---\n'
  git -C "$T" diff --stat=72 v11.3.0 -- "${FILES[@]}"
  printf '\n'
  git -C "$T" diff v11.3.0 -- "${FILES[@]}"
  printf -- '-- \n2.0\n\n'
} > "$OUT"
git -C "$T" apply --check --cached "$OUT" && echo "applies to v11.3.0's index"
echo "$(wc -c < "$OUT") B, sha256 $(shasum -a 256 "$OUT" | cut -d' ' -f1)"
