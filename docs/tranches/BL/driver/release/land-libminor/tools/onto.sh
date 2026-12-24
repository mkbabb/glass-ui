#!/bin/bash
# onto.sh: branch `land` = release/11.5.0's base (11.4.1) and then each of `chain`'s rows.
set -euo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; test -d "$T/.git"; g() { git -C "$T" "$@"; }
[ "${1:-}" = go ] || { g reset -q --hard; g checkout -q -B land base141; }
for c in $(g rev-list --reverse p/base..chain); do s=$(g log -1 --format=%s "$c"); [ -z "$(g log --format=%s base141..land | grep -Fx "$s")" ] || continue
  g cherry-pick "$c" >/dev/null 2>&1 || { U=$(g status --short | grep -E '^(DU|UD|AA|UU|AU|UA)' | tr '\n' ';'); echo "$s: $U"
    if [ "$U" = "UD .bundle-ratchet;" ]; then g rm -q .bundle-ratchet; g -c core.editor=true cherry-pick --continue >/dev/null; elif [ "$U" = "UU src/components/slider/Slider.vue;" ]; then python3 "$L/tools/slider.py" "$T"; g add -A; g -c core.editor=true cherry-pick --continue >/dev/null; else exit 1; fi; }
  [ "$s" != upkeep/1-load-gate ] || { g apply --index --include='docs/*' /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/upkeep-minor/rows/1-load-gate.patch; g commit -q --amend --no-edit; }
done
