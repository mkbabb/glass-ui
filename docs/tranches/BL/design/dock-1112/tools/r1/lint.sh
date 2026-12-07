#!/usr/bin/env bash
# lint.sh: the register lint over every file this seat wrote (records, tools, the rows'
# files in trees/d1), and a scan of the rows' added lines for internal ids.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/trees/d1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/register-lint.pattern
F=("$D/ROOT.md" "$D/LANDING.md" "$D/SITES.md" "$D"/tools/r1/*.sh "$D"/tools/r1/*.mjs "$D"/tools/r1/page/index.html "$D"/tools/r1/page/main.ts "$D"/tools/r1/page/vite.page.config.ts "$D"/tools/r1/page/mounts/cells.vue)
while IFS= read -r f; do F+=("$T/$f"); done < <(git -C "$T" diff --name-only stack r1-rows)
if rg -P -i -n -f "$P" "${F[@]}"; then echo "LINT: hits above"; else echo "lint clean over ${#F[@]} files"; fi
# The rows' added lines alone (a hit in a file above may be a base line no row touches).
if git -C "$T" diff stack r1-rows | grep -E '^\+' | rg -P -i -n -f "$P"; then echo "LINT: hits in added lines"; else echo "added lines clean"; fi
git -C "$T" diff stack r1-rows | grep -E '^\+' | grep -n -E '\b(O-[0-9]+|GM-[0-9]+|M-[0-9]+|LT-[0-9]+|G-RC[0-9-]*|BL|B5|tranche|lane)\b' || echo "no internal ids in the rows' added lines"
