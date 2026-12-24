#!/bin/bash
# In trees/m: the lanes ahead of this one, in merge order, then this one; then whether each lane behind still applies.
set -e
D=$(cd "$(dirname "$0")/../.." && pwd); M=$D/a11y-minor/trees/m; [ "$(git -C "$M" rev-parse --show-toplevel)" = "$M" ]
gt(){ git -C "$M" -c user.name=x -c user.email=x@x "$@"; }
X=(--exclude='docs/*' --exclude='scripts/perf/*')
gt reset -q --hard; gt checkout -q --detach e498233
date
for l in upkeep material a11y; do
  p=$D/$l-minor/cure.patch; printf '%s (%s): ' "$l" "$(stat -f %Sm -t '%d %H:%M:%S' "$p")"
  if gt apply --check "${X[@]}" "$p" 2>/dev/null; then echo "--check passes"; gt apply --index "${X[@]}" "$p"
  else echo "--check fails"; gt apply --3way --index "${X[@]}" "$p" 2>&1 | grep -iE 'conflicts|error' || true; fi
  u=$(gt diff --name-only --diff-filter=U); [ -z "$u" ] || { echo "both sides: $u"; exit 1; }
  gt commit -qm "$l"
done
for l in defaults tile parts; do
  p=$D/$l-minor/cure.patch; printf '%s (%s), behind: ' "$l" "$(stat -f %Sm -t '%d %H:%M:%S' "$p")"
  if gt apply --check "${X[@]}" "$p" 2>/dev/null; then echo "--check passes"
  else gt apply --3way --index "${X[@]}" "$p" >/dev/null 2>&1 || true; echo "--3way, both sides:" $(gt diff --name-only --diff-filter=U); gt reset -q --hard; fi
done
