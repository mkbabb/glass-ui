#!/bin/bash
# patches.sh: writes rows/*.patch (stacked, in order), cure.patch over v11.4.0 and cure-on-lanes.patch
# from trees/tree, and checks that both apply and that the rows add up to cure.patch.
set -e
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/trees/tree; [ -d "$T/.git" ]
g() { git -C "$T" -c user.name=x -c user.email=x@x "$@"; }
[ -z "$(g status --porcelain)" ]; g checkout -q cure
for c in $(g rev-list --reverse base..cure); do g diff --binary "$c^" "$c" > "$P/rows/$(g log -1 --format=%s "$c").patch"; done
g diff --binary base cure > "$P/cure.patch"; g diff --binary lanes on-lanes > "$P/cure-on-lanes.patch"
g checkout -q -B check base; for r in "$P"/rows/*.patch; do g apply --index "$r"; done; [ -z "$(g diff --cached cure)" ] && echo "rows add up to cure.patch"
g reset -q --hard base; g apply --check "$P/cure.patch" && echo "cure.patch applies to v11.4.0"
g checkout -q lanes; g apply --check "$P/cure-on-lanes.patch" && echo "cure-on-lanes.patch applies to the lanes ahead"
g checkout -q cure; stat -f '%Sm %z %N' "$P"/cure*.patch "$P"/rows/*.patch
