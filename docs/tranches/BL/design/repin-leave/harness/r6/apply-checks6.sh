#!/usr/bin/env bash
# apply-checks6.sh [variant] [merged]: round 5's apply-checks.sh (COMMITS= names the heads
# the variant is checked on); the release variant against release/11.1.2's heads and the release
# checkout (git apply --check: nothing is applied there), and the merged form's patch over
# phone-scroll's round 7 and its patch of the moment, each on a fresh archive of the head in
# the session scratchpad (SCRATCH), removed after.
set -uo pipefail
RL="$(cd "$(dirname "$0")/../.." && pwd)"
REPO=/Users/mkbabb/Programming/glass-ui
REL=/Users/mkbabb/Programming/.glass-release-1112
PS=$REPO/docs/tranches/BL/audit/phone-scroll
V=${1:-$RL/cure-release-11.1.2.patch}; M=${2:-$RL/harness/r6/merged-over-phone-scroll.patch}
S="${SCRATCH:?}/r6-apply"; IDX="${SCRATCH}/r6-apply-index"
echo "variant $(shasum -a 256 $V | cut -c1-8), merged $(shasum -a 256 $M | cut -c1-8), release head $(git -C $REL rev-parse --short HEAD)"
for c in ${COMMITS:-980ecba68 c61bad04b}; do
  GIT_INDEX_FILE=$IDX git -C $REPO read-tree $c && GIT_INDEX_FILE=$IDX git -C $REPO apply --cached --check --whitespace=nowarn $V && echo "variant applies to $c" || echo "variant does not apply to $c"
done; rm -f $IDX
git -C $REL apply --check --whitespace=nowarn $V && echo "variant applies to the release checkout at $(git -C $REL rev-parse --short HEAD) (checked, not applied)"
for ps in cure-round7.patch cure.patch; do
  rm -rf "$S"; mkdir -p "$S"; git -C $REL archive --format=tar HEAD -- src tests | tar -x -C "$S"
  (cd "$S" && git init -q && git apply --check --whitespace=nowarn $V && echo "variant applies to a fresh archive of the head") 
  (cd "$S" && patch -p1 -F0 -s --no-backup-if-mismatch < $PS/$ps > /dev/null && git apply --check --whitespace=nowarn $M && echo "merged form applies over phone-scroll's $ps ($(shasum -a 256 $PS/$ps | cut -c1-8))" || echo "merged form does not apply over $ps")
done; rm -rf "$S"
