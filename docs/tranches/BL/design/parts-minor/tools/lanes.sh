#!/bin/bash
# lanes.sh: branch lanes in trees/tree = v11.4.0 + the lanes ahead (upkeep, material, a11y, defaults; docs/ left out), then
# branch on-lanes = that + this lane's rows. Prints each patch's file time.
set -e
P=$(cd "$(dirname "$0")/.." && pwd); D=$(dirname "$P"); T=$P/trees/tree; [ -d "$T/.git" ]
g() { git -C "$T" -c user.name=x -c user.email=x@x "$@"; }
g checkout -q -B lanes base
for f in upkeep-minor/cure.patch material-minor/cure.patch a11y-minor/cure.patch defaults-minor/cure-on-lanes.patch; do
  [ -f "$D/$f" ] || { echo "none $f"; continue; }
  C=clean; g apply --exclude='docs/*' --check "$D/$f" 2>/dev/null || C=3way
  g apply --exclude='docs/*' --3way "$D/$f" 2>/dev/null || true
  U=$(g diff --name-only --diff-filter=U | tr '\n' ' '); g add -A; g commit -qm "$f"
  echo "$f $(stat -f %Sm "$D/$f") $C conflicts: ${U:-none}"
done
g checkout -q -B on-lanes lanes
g cherry-pick base..cure || true
# The rows that meet a lane ahead have an answer each; any other conflict stops the script.
while [ -f "$T/.git/CHERRY_PICK_HEAD" ]; do
  row=$(g log -1 --format=%s CHERRY_PICK_HEAD); echo "row $row: $(g diff --name-only --diff-filter=U | tr '\n' ' ')"
  case $row in 2-*) r=resolve.py ;; 5-*) r=resolve2.py ;; 7-*) r=resolve7.py ;; *) exit 1 ;; esac
  python3 "$P/tools/$r" "$T"; if grep -lE '^(<<<<<<<|>>>>>>>) ' $(g diff --name-only --diff-filter=U | sed "s|^|$T/|"); then exit 1; fi
  g add -A; g -c core.editor=true cherry-pick --continue || true
done
[ ! -f "$T/.git/CHERRY_PICK_HEAD" ]
g diff lanes on-lanes > "$P/cure-on-lanes.patch"
