#!/usr/bin/env bash
# bite.sh <tree> <src-file>... -- <test>...: the tests as the tree has them, run against the
# tree's root-commit version of the named source files (a missing file is removed), then
# the source files put back. Prints vitest's summary.
set -euo pipefail
T="$1"; shift
[ -d "$T/.git" ] || { echo "no tree: $T"; exit 1; }
SRC=(); while [ "$1" != "--" ]; do SRC+=("$1"); shift; done; shift
BASE="$(git -C "$T" rev-list --max-parents=0 HEAD)"
KEEP="$(mktemp -d "${TMPDIR:-/tmp}/bite.XXXXXX")"
for f in "${SRC[@]}"; do mkdir -p "$KEEP/$(dirname "$f")"; [ -e "$T/$f" ] && cp "$T/$f" "$KEEP/$f"; done
restore() { for f in "${SRC[@]}"; do if [ -e "$KEEP/$f" ]; then cp "$KEEP/$f" "$T/$f"; fi; done; rm -rf "$KEEP"; }
trap restore EXIT
for f in "${SRC[@]}"; do if git -C "$T" cat-file -e "$BASE:$f" 2>/dev/null; then git -C "$T" show "$BASE:$f" > "$T/$f"; else rm -f "$T/$f"; fi; done
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "Test Files|Tests |FAIL|×" | sort -u | head -30 || true
