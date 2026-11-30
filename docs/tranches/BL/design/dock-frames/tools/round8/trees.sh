#!/usr/bin/env bash
# trees.sh: round 8's trees, plain directories under trees/, git held to each by
# GIT_CEILING_DIRECTORIES, node_modules a symlink to the main checkout (never installed into).
#   r8-base  git archive v11.1.1, docs/ left out
#   r8-cure  r8-base with cure-11.1.2.patch (round 7's, before this round's edits)
#   r8-rel   git archive of release/11.1.2's head (~/Programming/.glass-release-1112, read only)
#   r8-relc  r8-rel with cure-release-11.1.2.patch (round 7's variant)
# Each patch: git apply --check held to the copy, then patch -p1 -E --verbose, logged.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
G="$(cd "$REC/../../../../.." && pwd)"
REL="$HOME/Programming/.glass-release-1112"
T="$REC/trees"
export GIT_CEILING_DIRECTORIES="$T"
[ -d "$G/node_modules" ] && [ -e "$REL/.git" ] || { echo "missing glass or release checkout"; exit 1; }
mkdir -p "$T"
for d in r8-base r8-cure r8-rel r8-relc; do [ -e "$T/$d" ] && { echo "$T/$d exists"; exit 1; }; done
mkdir "$T/r8-base"
git -C "$G" archive v11.1.1 -- . ':(exclude)docs' | tar -xf - -C "$T/r8-base"
ln -s "$G/node_modules" "$T/r8-base/node_modules"
mkdir "$T/r8-rel"
git -C "$REL" archive HEAD -- . ':(exclude)docs' | tar -xf - -C "$T/r8-rel"
ln -s "$G/node_modules" "$T/r8-rel/node_modules"
echo "release head: $(git -C "$REL" log -1 --format='%h %ad %s' --date=format:'%m-%d %H:%M')"
apply() { # <tree> <patch> <log>
  ( cd "$1" && git apply --check "$2" ) > "$3" 2>&1 && echo "git apply --check: clean" >> "$3" \
    || { echo "git apply --check FAILED" >> "$3"; cat "$3"; return 1; }
  ( cd "$1" && patch -p1 -E --verbose --no-backup-if-mismatch < "$2" ) >> "$3" 2>&1
  echo "$(basename "$1"): fuzz $(grep -ci fuzz "$3"), offset $(grep -ci offset "$3"), failed $(grep -ci failed "$3")"
}
cp -cR "$T/r8-base" "$T/r8-cure"
apply "$T/r8-cure" "$REC/cure-11.1.2.patch" "$HERE/readings/r8-cure-apply-r7.log"
cp -cR "$T/r8-rel" "$T/r8-relc"
apply "$T/r8-relc" "$REC/cure-release-11.1.2.patch" "$HERE/readings/r8-relc-apply-r7.log"
