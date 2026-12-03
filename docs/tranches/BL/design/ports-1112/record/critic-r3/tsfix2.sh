#!/usr/bin/env bash
# tsfix2.sh: tsfix plus the matches stub cast to the element's own type, then the tests
# typecheck and 146's own test file on it.
source "$(dirname "$0")/lib.sh"
P="$TREES/critic-r3-rc3"
F=tests/components/slider.range-end-ring.test.ts
t "$P" checkout -q -f tsfix
sed -i '' '68s/thumb\.matches = (selector: string) =>/thumb.matches = ((selector: string) =>/' "$P/$F"
sed -i '' '71s/: matches(selector);/: matches(selector)) as HTMLElement["matches"];/' "$P/$F"
sed -n 68,71p "$P/$F"
t "$P" commit -q -am "tsfix2"
t "$P" diff chain --stat
t "$P" checkout -q -f base
bash "$CR/tsc-test.sh" critic-r3-rc3 tsfix
t "$P" checkout -q -f tsfix
( cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F" 2>&1 | tail -5 )
t "$P" checkout -q -f base
