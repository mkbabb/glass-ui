#!/bin/bash
# exits.sh <chromium|webkit>: a Select left by a pick, every cell, in one engine.
cd "$(dirname "$0")/../trees/t" || exit 1; GLASS_BROWSER=$1 node_modules/.bin/vitest run --config vitest.browser.config.ts --maxWorkers=1 tests/components/presentations/exits.browser.test.ts -t "select by pick" 2>&1 | grep -E "×|Tests|Assertion"
