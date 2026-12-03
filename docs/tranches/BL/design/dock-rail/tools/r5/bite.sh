#!/usr/bin/env bash
# bite.sh <tree> <rev> <src-file>... -- <test>...: the tests as the tree has them, run against
# <rev>'s version of the named source files (root = the tree's root commit, rc.3), then the
# source files put back. Prints vitest's summary.
set -euo pipefail
T="$1"; shift; REV="$1"; shift
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree root: $T"; exit 1; }
[ "$REV" = root ] && REV="$(git -C "$T" rev-list --max-parents=0 HEAD)"
SRC=(); while [ "$1" != "--" ]; do SRC+=("$1"); shift; done; shift
KEEP="$(mktemp -d "${TMPDIR:-/tmp}/bite.XXXXXX")"
for f in "${SRC[@]}"; do mkdir -p "$KEEP/$(dirname "$f")"; [ -e "$T/$f" ] && cp "$T/$f" "$KEEP/$f"; done
restore() { for f in "${SRC[@]}"; do if [ -e "$KEEP/$f" ]; then cp "$KEEP/$f" "$T/$f"; fi; done; rm -rf "$KEEP"; }
trap restore EXIT
for f in "${SRC[@]}"; do if git -C "$T" cat-file -e "$REV:$f" 2>/dev/null; then git -C "$T" show "$REV:$f" > "$T/$f"; else rm -f "$T/$f"; fi; done
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "Test Files|Tests |FAIL|×" | sort -u | head -30 || true
