#!/bin/bash
# stack.sh: in trees/c, the lanes ahead of this one, then this one.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; C=$D/a11y-minor/trees/c; test -e $C/.git
gt(){ git -C $C -c user.name=x -c user.email=x@x "$@"; }
X='--exclude=scripts/perf/* --exclude=docs/*'
gt reset -q --hard; gt checkout -q --detach 723737f
for l in upkeep material a11y; do
  gt apply --check $X $D/$l-minor/cure.patch >/dev/null 2>&1 && echo "$l: --check passes" || echo "$l: --check fails"
  gt apply --3way --index $X $D/$l-minor/cure.patch 2>&1 | grep -iE 'conflicts|error' || true
  u=$(gt diff --name-only --diff-filter=U); echo "$l wants both sides: ${u:-none}"
  if [ $l = a11y ]; then gt diff | head -150; break; fi
  gt add -u; gt commit -qm $l
done
