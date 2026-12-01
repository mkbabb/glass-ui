#!/usr/bin/env bash
# trees.sh: this critic's trees, plain directories under trees/, git held to each by
# GIT_CEILING_DIRECTORIES, node_modules a symlink to the main checkout (never installed into).
#   c10-base  git archive v11.1.1, docs/ left out
#   c10-cure  c10-base with cure-11.1.2.patch
#   c10-rel   git archive of release/11.1.2's head (~/Programming/.glass-release-1112, read only)
#   c10-ship  c10-rel with phone-scroll's cure.patch, then cure-release-11.1.2.patch
# Each patch: git apply --check in the copy, then patch -p1 -E --verbose, logged.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
G="$(cd "$REC/../../../../.." && pwd)"
REL="$HOME/Programming/.glass-release-1112"
PS="$G/docs/tranches/BL/audit/phone-scroll/cure.patch"
T="$REC/trees"
R="$HERE/readings"
export GIT_CEILING_DIRECTORIES="$T"
[ -d "$G/node_modules" ] && [ -e "$REL/.git" ] && [ -f "$PS" ] || { echo "missing glass, release checkout or phone-scroll patch"; exit 1; }
for d in c10-base c10-cure c10-rel c10-ship; do [ -e "$T/$d" ] && { echo "$T/$d exists"; exit 1; }; done
mkdir "$T/c10-base"
git -C "$G" archive v11.1.1 -- . ':(exclude)docs' | tar -xf - -C "$T/c10-base"
ln -s "$G/node_modules" "$T/c10-base/node_modules"
mkdir "$T/c10-rel"
git -C "$REL" archive HEAD -- . ':(exclude)docs' | tar -xf - -C "$T/c10-rel"
ln -s "$G/node_modules" "$T/c10-rel/node_modules"
echo "release head: $(git -C "$REL" log -1 --format='%h %ad %s' --date=format:'%m-%d %H:%M')" | tee "$R/release-head.txt"
shasum -a 256 "$REC/cure-11.1.2.patch" "$REC/cure-release-11.1.2.patch" "$PS" | tee "$R/patch-hashes.txt"
apply() { # <tree> <patch> <log>
  ( cd "$1" && git rev-parse --git-dir >/dev/null 2>&1 && { echo "git found a repo above $1"; exit 1; } || true )
  ( cd "$1" && git apply --check "$2" ) > "$3" 2>&1 && echo "git apply --check: clean" >> "$3" \
    || { echo "git apply --check FAILED" >> "$3"; cat "$3"; return 1; }
  ( cd "$1" && patch -p1 -E --verbose --no-backup-if-mismatch < "$2" ) >> "$3" 2>&1
  echo "$(basename "$1") <- $(basename "$2"): fuzz $(grep -ci 'fuzz' "$3"), offset $(grep -ci 'offset' "$3"), failed $(grep -ci 'failed' "$3"), rej $(find "$1" -name '*.rej' | wc -l | tr -d ' ')" | tee -a "$R/apply-summary.txt"
}
cp -cR "$T/c10-base" "$T/c10-cure"
apply "$T/c10-cure" "$REC/cure-11.1.2.patch" "$R/c10-cure-apply.log"
cp -cR "$T/c10-rel" "$T/c10-ship"
apply "$T/c10-ship" "$PS" "$R/c10-ship-ps.log"
apply "$T/c10-ship" "$REC/cure-release-11.1.2.patch" "$R/c10-ship-cure.log"
