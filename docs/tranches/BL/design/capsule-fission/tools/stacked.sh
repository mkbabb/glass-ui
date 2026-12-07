#!/usr/bin/env bash
# stacked.sh: this cure over the siblings, built in a scratch index of trees/c1 (no
# checkout, no new tree) and committed as two tags:
#   fold-cure   the base, the dwell fold, then cure.patch (git apply --3way);
#   stack-cure  the base, the fold, reduced-1121, controls-1121, then cure.patch (--3way).
# In both, the one conflict (GlassDock.capsule.test.ts, where the fold renames a test this
# cure leaves as it was) is resolved by keeping this cure's cases and the fold's title.
# Then each dock-1112 row, and its cure.patch, is checked over stack-cure.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission; T=$L/trees/c1
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=/private/tmp/claude-504/s/988127592248/scratchpad
IDX=$S/stacked-idx
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
F=tests/components/custom/dock/GlassDock.capsule.test.ts
build() { # build <tag> <patch>...
  local tag="$1"; shift
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree base
  for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$p"; done
  GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --3way "$L/cure.patch" >/dev/null 2>&1 || true
  local u; u=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u)
  [ "$u" = "$F" ] || { echo "unexpected conflicts: $u"; exit 1; }
  local b o t
  b=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u -- "$F" | awk '$3==1{print $2}')
  o=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u -- "$F" | awk '$3==2{print $2}')
  t=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u -- "$F" | awk '$3==3{print $2}')
  git -C "$T" cat-file -p "$o" > "$S/m.ours"; git -C "$T" cat-file -p "$b" > "$S/m.base"; git -C "$T" cat-file -p "$t" > "$S/m.theirs"
  git merge-file -L others -L base -L cure "$S/m.ours" "$S/m.base" "$S/m.theirs" || true
  python3 - "$S/m.ours" <<'PY'
import re, sys
p = sys.argv[1]
s = open(p).read()
m = re.search(r"<<<<<<< others\n(.*?)=======\n(.*?)>>>>>>> cure\n", s, re.S)
others, cure = m.group(1), m.group(2)
title = re.search(r'    it\("open, the pointer that leaves after a capsule press takes the [^"]*"', others).group(0)
cure = re.sub(r'    it\("open, the pointer that leaves after a capsule press takes the [^"]*"', title, cure)
s = s[: m.start()] + cure + s[m.end():]
assert "<<<<<<<" not in s and ">>>>>>>" not in s
open(p, "w").write(s)
PY
  local blob; blob=$(git -C "$T" hash-object -w "$S/m.ours")
  GIT_INDEX_FILE=$IDX git -C "$T" update-index --cacheinfo "100644,$blob,$F"
  rm -f "$S/m.ours" "$S/m.base" "$S/m.theirs"
  local tree commit; tree=$(GIT_INDEX_FILE=$IDX git -C "$T" write-tree)
  commit=$(git -C "$T" -c user.name=lane -c user.email=lane@local commit-tree "$tree" -p r1 -m "$tag: this cure over $(for p in "$@"; do basename "$(dirname "$p")"; done | paste -sd, -)")
  git -C "$T" tag -f "$tag" "$commit" >/dev/null
  echo "built $tag $(git -C "$T" rev-parse --short "$tag")"
}
build fold-cure "$B/dock-linger/cure.patch"
build stack-cure "$B/dock-linger/cure.patch" "$B/reduced-1121/cure.patch" "$B/controls-1121/cure.patch"
for r in "$B"/dock-1112/rows/[0-9][0-9]-*.patch "$B/dock-1112/cure.patch"; do
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree stack-cure
  n=$(basename "$r" | cut -c1-2); [ "$n" = cu ] && n="cure.patch"
  if GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$r" 2>/dev/null; then echo "ok    dock-1112 $n over stack-cure"
  else
    GIT_INDEX_FILE=$IDX git -C "$T" read-tree stack-cure
    GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --3way "$r" >/dev/null 2>&1 || true
    u=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u | paste -sd' ' -)
    echo "FAIL  dock-1112 $n over stack-cure; with --3way the conflicts are in: ${u:-none}"
  fi
done
rm -f "$IDX"
