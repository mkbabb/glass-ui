#!/usr/bin/env bash
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; C=$S/trees/critic
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || exit 1
gg() { git -C "$C" -c user.name=c -c user.email=c@l "$@"; }
gg diff --cached --quiet || gg commit -qm cure
BASE=$(gg rev-parse master~1)
try() { gg checkout -q --detach "$BASE"; for l in "$@"; do gg apply --index --exclude='docs/*' "$S/../$l/cure.patch" || { echo "  $l fails"; gg reset -q --hard "$BASE"; return; }; gg commit -qm "$l"; done
  gg apply --3way --index "$S/cure.patch" 2>&1 | grep -E 'conflict|error' | sort -u; gg reset -q --hard HEAD; }
for set in "upkeep-minor names-1200" "upkeep-minor paths-1200" material-minor a11y-minor defaults-minor parts-minor; do echo "== $set"; try $set; done
gg checkout -q master; gg status --short | head -3; gg log --oneline -2
