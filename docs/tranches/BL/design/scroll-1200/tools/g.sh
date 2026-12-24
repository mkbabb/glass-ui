#!/usr/bin/env bash
# g.sh <git arguments>: git in trees/t and nowhere else.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
exec git -C "$T" -c user.name=seat -c user.email=seat@local "$@"
