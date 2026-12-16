#!/usr/bin/env bash
# version.sh: the version commit's files on release/11.3.1: the 11.3.1 CHANGELOG section
# dated by `date` (tools/changelog.py), and 11.3.1 in package.json and package-lock.json
# (its top and its root package), as 11.3.0's version commit set them. Lints the added lines.
set -euo pipefail
W=/Users/mkbabb/Programming/.glass-release-1131
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
test -d "$W"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
python3 "$R/tools/changelog.py" "$W" "$(date +%F)"
python3 - "$W" <<'PY'
import pathlib, sys
W = pathlib.Path(sys.argv[1])
for name, n in (("package.json", 1), ("package-lock.json", 2)):
    p = W / name
    s = p.read_text()
    assert s.count('"version": "11.3.0"') >= n, name
    s = s.replace('"version": "11.3.0"', '"version": "11.3.1"', n)
    p.write_text(s)
    print(name, "set to 11.3.1")
PY
git -C "$W" diff --stat
git -C "$W" diff -U0 | grep '^+' | grep -v '^+++' > "$R/logs/version.added.txt"
if rg -P -i -f /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/register-lint.pattern "$R/logs/version.added.txt"; then echo LINT-HIT; else echo lint-clean; fi
awk 'length($0) > 91 { print "wide: " length($0) ": " $0 }' "$R/logs/version.added.txt"
rm "$R/logs/version.added.txt"
