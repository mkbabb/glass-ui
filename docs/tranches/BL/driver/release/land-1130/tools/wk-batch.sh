#!/usr/bin/env bash
# wk-batch.sh <tree> <out-dir> <name:test-file:fix-patch>...: under one WebKit lock, each witness
# in Playwright's WebKit on the tree as it stands (the fix) and with its fix's source patch
# reversed (the row), the patch put back after. A patch of "-" runs the head only.
# Run as: guarded --exclusive webkit --timeout 60 -- bash wk-batch.sh ...
set -euo pipefail
T="$1"; OUT="$2"; shift 2
test -d "$T/.git"
mkdir -p "$OUT"
cd "$T"
for spec in "$@"; do
    IFS=: read -r name file patch <<<"$spec"
    echo "$(date +%H:%M:%S) $name fix"
    GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 "$file" >"$OUT/$name-webkit-fix.txt" 2>&1 || true
    if [ "$patch" != "-" ]; then
        git -C "$T" apply -R "$patch"
        echo "$(date +%H:%M:%S) $name row"
        GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 "$file" >"$OUT/$name-webkit-row.txt" 2>&1 || true
        git -C "$T" apply "$patch"
    fi
    git -C "$T" diff --quiet
done
echo "$(date +%H:%M:%S) done"
