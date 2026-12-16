#!/usr/bin/env bash
# r2-consumers.sh: for each consumer, its origin ref, its glass pin and its Playwright pin,
# read with git show only (no checkout).
set -u
P=/Users/mkbabb/Programming
for name in sci-report atlas .u-build/lv-atlas value.js keyframes.js fourier-analysis daraksha gaggle hassio-config slides parkway speedtest wedding; do
  d="$P/$name"
  if ! git -C "$d" rev-parse --git-dir >/dev/null 2>&1; then
    echo "$name: not a git root"
    continue
  fi
  ref=HEAD
  if git -C "$d" rev-parse --verify -q origin/master >/dev/null; then
    ref=origin/master
  elif git -C "$d" rev-parse --verify -q origin/main >/dev/null; then
    ref=origin/main
  fi
  remote=$(git -C "$d" remote get-url origin 2>/dev/null || echo none)
  at=$(git -C "$d" log -1 --format='%h %cs' "$ref")
  pkg=$(git -C "$d" show "$ref:package.json" 2>/dev/null)
  glass=$(printf '%s' "$pkg" | grep -o '"@mkbabb/glass-ui": *"[^"]*"')
  pw=$(printf '%s' "$pkg" | grep -o '"@*playwright[^"]*": *"[^"]*"' | tr '\n' ' ')
  echo "$name | $remote | $ref $at | $glass | $pw"
done
