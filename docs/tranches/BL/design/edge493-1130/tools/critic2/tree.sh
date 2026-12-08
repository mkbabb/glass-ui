#!/usr/bin/env bash
# critic round 2: reuses trees/c1 (round 1's critic tree). Imports release/11.3.0's head as it
# stands (git archive without docs/, tree tag h1130b), applies the re-cut row with git am on
# v11.2.2 (branch row2) and on the head (branch am1130c, then the CHANGELOG entry as its own
# commit by tools/changelog.py), and cuts one plant over row2 (branch plantB): the static
# plate's two edge declarations written as the library's dock value, not the token, so a
# host's --glass-border-dock no longer reaches a static edge while its default is unchanged.
# Reads the release worktree with git -C and git archive only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
R=/Users/mkbabb/Programming/.glass-release-1130
D=$G/docs/tranches/BL/design/edge493-1130
T=$D/trees/c1
P=$D/rows/01-test-dock-static-edge-witness.patch
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
C=(-c user.name=critic2 -c user.email=critic2@local)
H=$(git -C "$R" rev-parse --short HEAD)
echo "release/11.3.0 head: $H ($(date '+%F %T'))"
if ! git -C "$T" rev-parse -q --verify refs/tags/h1130b >/dev/null; then
  git -C "$T" checkout -q -f import
  git -C "$T" rm -rq .
  git -C "$R" archive HEAD -- . ':(exclude)docs' | tar -x -C "$T"
  git -C "$T" add -A
  git -C "$T" "${C[@]}" commit -qm "h1130b ($H)"
  git -C "$T" tag h1130b
fi
for d in src tests tests-visual; do
  [ "$(git -C "$T" rev-parse "h1130b:$d")" = "$(git -C "$R" rev-parse "HEAD:$d")" ] && echo "h1130b $d tree hash equal" || echo "h1130b $d TREE HASH DIFFERS"
done
mk() { # <branch> <base>
  git -C "$T" checkout -q -f -B "$1" "$2"
  git -C "$T" "${C[@]}" am --3way "$P" && echo "$1: am ok over $2" || { echo "$1: AM FAILED"; git -C "$T" am --abort; exit 1; }
}
mk row2 v11.2.2
echo "row2 vs v11.2.2: $(git -C "$T" diff --stat v11.2.2 row2 | tail -1)"
echo "row2 spec == round-1 row spec: $([ "$(git -C "$T" rev-parse row:tests-visual/release-11-0-2.spec.ts)" = "$(git -C "$T" rev-parse row2:tests-visual/release-11-0-2.spec.ts)" ] && echo yes || echo no)"
mk am1130c h1130b
python3 -I "$D/tools/changelog.py" "$T/CHANGELOG.md" "$D/tools/changelog-line.md"
git -C "$T" "${C[@]}" commit -qam "docs(changelog): a static dock's edge takes --glass-border-dock (since 11.2.0)"
git -C "$T" diff --stat h1130b am1130c | tail -3
# plant B over row2
git -C "$T" checkout -q -f -B plantB row2
F=$T/src/components/dock/styles/adaptive-legibility.css
python3 -I - "$F" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = "        --_dock-edge-expanded-ink: var(--glass-border-dock);\n        --_dock-edge-lerp: var(--glass-border-dock);\n        backdrop-filter: none;"
new = "        --_dock-edge-expanded-ink: rgb(from var(--foreground) r g b / var(--glass-edge-dock));\n        --_dock-edge-lerp: rgb(from var(--foreground) r g b / var(--glass-edge-dock));\n        backdrop-filter: none;"
assert s.count(old) == 1, "static rule not found once"
open(p, "w").write(s.replace(old, new))
PY
git -C "$T" "${C[@]}" commit -qam "plant B: the static edge as the library's dock value, not the token"
git -C "$T" diff row2 plantB --stat | tail -1
git -C "$T" log --all --oneline --decorate | head -12
