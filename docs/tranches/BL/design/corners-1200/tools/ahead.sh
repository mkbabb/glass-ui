#!/usr/bin/env bash
# ahead.sh: branch `ahead` of trees/t is `base` (v11.4.0 and upkeep-minor) with the lanes ahead in merge order: paths-1200,
# names-1200 (its cut on paths-1200) and scroll-1200. Prints each patch's time and the first conflict.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
gt checkout -q -B "${1:-ahead}" base
for p in paths-1200/cure.patch names-1200/cure-on-paths.patch scroll-1200/cure.patch; do
    stat -f "$p %Sm" -t "%Y-%m-%d %H:%M:%S" "$S/../$p"
    gt apply --3way --index --exclude='docs/*' "$S/../$p" 2>&1 | grep -E 'with conflicts|error' | sort -u || true
    if [ "$p" = names-1200/cure-on-paths.patch ] && grep -q '<<<<<<<' "$T/src/components/chip/chipVariants.ts"; then # paths-1200 took one class off the string names took another off
        python3 - "$T/src/components/chip/chipVariants.ts" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
s = re.sub(r"<<<<<<< ours\n(.*?)=======\n.*?>>>>>>> theirs\n", lambda m: m[1].replace("glass-capsule-hover ", ""), s, flags=re.S); open(p, "w").write(s)
PY
        gt add src
    fi
    if [ "$p" = scroll-1200/cure.patch ]; then # its two conflicts over names, by its own script; index.css's comments stay paths-1200's
        python3 "$S/../scroll-1200/tools/resolve.py" "$T"; gt checkout -q --ours -- src/styles/index.css
        # paths-1200's cut of 13:04:18 moved the grab classes to the foundation and kept two rules for a pulled strip here. scroll-1200
        # ends that drag, so its landing may delete the file; kept, they match nothing.
        if gt diff --name-only --diff-filter=U | grep -q tabs/styles/drag.css; then gt checkout -q --ours -- src/components/tabs/styles/drag.css; fi
        if grep -rlE '^<<<<<<<' "$T/src"; then echo "markers left in the files above"; exit 1; fi
        gt add src
    fi
    if gt diff --name-only --diff-filter=U | grep .; then echo "conflicts above, at $p"; exit 1; fi
    gt commit -qm "${p%%/*}"
done
gt checkout -q "${1:-ahead}" 2>/dev/null; gt log --format="%h %s" -4
