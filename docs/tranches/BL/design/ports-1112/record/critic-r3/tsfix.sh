#!/usr/bin/env bash
# tsfix.sh: on the rc.3 tree, branch tsfix = chain with 146's test line 54 typed through
# its element (`(w.element as HTMLElement)`), then the tests typecheck on it.
source "$(dirname "$0")/lib.sh"
P="$TREES/critic-r3-rc3"
F=tests/components/slider.range-end-ring.test.ts
t "$P" checkout -q -f -B tsfix chain
sed -n 54p "$P/$F"
sed -i '' '54s/\[\.\.\.w\.element\.querySelectorAll<HTMLElement>/[...(w.element as HTMLElement).querySelectorAll<HTMLElement>/' "$P/$F"
sed -n 54p "$P/$F"
t "$P" commit -q -am "tsfix"
t "$P" checkout -q -f base
bash "$CR/tsc-test.sh" critic-r3-rc3 tsfix
