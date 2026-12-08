#!/usr/bin/env bash
# rebase3.sh: carries every row from the 63f2dc716 stack (tag stack-63f) onto the v11.2.1
# stack (tag stack), each row's diff against its old parent applied three-way over its
# new parent. Round 2's rows are kept as r2a/<row>. A row that conflicts stops the run
# with its tree left for the hand merge; rerun with the rows still to carry.
# Run as: bash tools/rebase3.sh [row:parent ...]
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G=(git -C "$T" -c user.name=lane -c user.email=lane@local)
ROWS=("$@")
[ ${#ROWS[@]} -gt 0 ] || ROWS=(row-B16-textmark:- row-B19-depth:- row-B19-demo:row-B19-depth row-O388e:- row-O375-L1:- row-O375-L3:- row-GC15:-)
for spec in "${ROWS[@]}"; do
  r=${spec%%:*}; p=${spec#*:}
  if [ "$p" = "-" ]; then oldp=stack-63f; newp=stack; else oldp=r2a/$p; newp=$p; fi
  "${G[@]}" checkout -q -f -B "$r" "$newp"
  msg="$(git -C "$T" log -1 --format=%B "r2a/$r")"
  if git -C "$T" diff --binary "$oldp" "r2a/$r" | git -C "$T" apply --3way --index; then
    "${G[@]}" commit -qm "$msg (over v11.2.1)"
    echo "$r $(git -C "$T" rev-parse --short HEAD)"
  else
    echo "$r: conflicts, merge by hand"; git -C "$T" status --short | grep -E '^(UU|AA|DU|UD)' || true
    exit 2
  fi
done
