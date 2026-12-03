#!/usr/bin/env bash
# regen.sh: GM-4b's generator run on the cure tree; the token file's hash before and after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/trees/cr6-cure
F=src/styles/tokens/scheme-spring.css
test -d "$T/.git"
before=$(shasum -a 256 "$T/$F" | cut -c1-16)
cd "$T"
~/.claude/guard/guarded --light --timeout 5 -- node --experimental-strip-types scripts/regen-spring-tokens.mjs > /dev/null 2>&1
after=$(shasum -a 256 "$T/$F" | cut -c1-16)
echo "scheme-spring.css before $before after $after; git status: $(git -C "$T" status --short -- "$F" | tr '\n' ' ')"
grep -c -- '-arrival-duration:' "$T/$F"
