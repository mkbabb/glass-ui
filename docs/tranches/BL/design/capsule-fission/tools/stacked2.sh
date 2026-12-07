#!/usr/bin/env bash
# stacked2.sh: round 2's cure over the 11.2.1 landing stack, built in a scratch index of
# trees/c1 (no checkout, no new tree). `land1121` is the stack's head, fetched read-only
# from driver/release/land-1121/trees/stack (its base is v11.2.0 without docs/, the same
# tree as `base2`). `land-cure` = land1121, then cure.patch with --3way, the two conflicts
# resolved as below, committed with commit-tree. Writes cure-over-1121.patch (land1121 ->
# land-cure) to the record. Then each dock-1112 row, and its cure.patch, over land-cure.
#   useDockState.ts (onPressStart): the cure's code and its last sentence, the stack's
#     word for the wait ("the linger");
#   GlassDock.capsule.test.ts: the cure's cases, the stack's title for the renamed case;
#   dockMorphMeasure.ts (no textual conflict, a type one): the cure's fade in takes the
#     filter's priority, as reduced-1121's does.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission; T=$L/trees/c1
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
S=/private/tmp/claude-504/s/988127592248/scratchpad
IDX=$S/stacked2-idx; rm -f "$IDX"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
echo "land1121 $(git -C "$T" rev-parse --short land1121): $(git -C "$T" log -1 --format=%s land1121 | cut -c1-80)"
GIT_INDEX_FILE=$IDX git -C "$T" read-tree land1121
GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --3way "$L/cure.patch" >/dev/null 2>&1 || true
U=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u | paste -sd' ' -)
echo "conflicts: $U"
[ "$U" = "src/components/dock/composables/useDockState.ts tests/components/custom/dock/GlassDock.capsule.test.ts" ] || { echo "unexpected conflicts"; exit 1; }
resolve() { # resolve <file> <python resolver>
  local f="$1" py="$2" st h
  for st in 1 2 3; do
    h=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u -- "$f" | awk -v s=$st '$3==s{print $2}')
    git -C "$T" cat-file -p "$h" > "$S/r.$st"
  done
  cp "$S/r.2" "$S/r.m"
  git merge-file -L stack -L base -L cure "$S/r.m" "$S/r.1" "$S/r.3" || true
  python3 -c "$py" "$S/r.m"
  local blob; blob=$(git -C "$T" hash-object -w "$S/r.m")
  GIT_INDEX_FILE=$IDX git -C "$T" update-index --cacheinfo "100644,$blob,$f"
  rm -f "$S/r.1" "$S/r.2" "$S/r.3" "$S/r.m"
}
resolve src/components/dock/composables/useDockState.ts '
import re, sys
p = sys.argv[1]; s = open(p).read()
m = re.search(r"<<<<<<< stack\n(.*?)=======\n(.*?)>>>>>>> cure\n", s, re.S)
cure = m.group(2).replace("takes the idle window,\n        // never the fold at once", "takes the linger,\n        // never the fold at once")
assert "the linger" in cure
s = s[: m.start()] + cure + s[m.end():]
assert "<<<<<<<" not in s and ">>>>>>>" not in s
open(p, "w").write(s)'
resolve tests/components/custom/dock/GlassDock.capsule.test.ts '
import re, sys
p = sys.argv[1]; s = open(p).read()
m = re.search(r"<<<<<<< stack\n(.*?)=======\n(.*?)>>>>>>> cure\n", s, re.S)
stack, cure = m.group(1), m.group(2)
pat = r"    it\(\"open, the pointer that leaves after a capsule press takes the [^\"]*\""
title = re.search(pat, stack).group(0)
cure = re.sub(pat, lambda _: title, cure)
s = s[: m.start()] + cure + s[m.end():]
assert "<<<<<<<" not in s and ">>>>>>>" not in s
open(p, "w").write(s)'
# dockMorphMeasure.ts merges with no conflict, but not by type: reduced-1121 gives each
# region fade a fifth part, the priority the face's own filter had, and the cure's new fade
# in (the capsule shown again) pushes four. It takes the priority as the stack's does.
F=src/components/dock/composables/dockMorphMeasure.ts
GIT_INDEX_FILE=$IDX git -C "$T" show ":$F" > "$S/r.m"
python3 - "$S/r.m" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
old = ("                    const own = el.style.getPropertyValue(\"filter\");\n"
       "                    const fade = fadeIn(el, kept);\n"
       "                    regionFades.push([el, fade, own, el.style.getPropertyValue(\"filter\")]);\n")
new = ("                    const own = el.style.getPropertyValue(\"filter\");\n"
       "                    const priority = el.style.getPropertyPriority(\"filter\");\n"
       "                    const fade = fadeIn(el, kept);\n"
       "                    regionFades.push([el, fade, own, el.style.getPropertyValue(\"filter\"), priority]);\n")
assert s.count(old) == 1, s.count(old)
s = s.replace(old, new)
assert s.count('el.style.getPropertyValue("filter")]);') == 0
open(p, "w").write(s)
PY
GIT_INDEX_FILE=$IDX git -C "$T" update-index --cacheinfo "100644,$(git -C "$T" hash-object -w "$S/r.m"),$F"
rm -f "$S/r.m"
TREE=$(GIT_INDEX_FILE=$IDX git -C "$T" write-tree)
C=$(git -C "$T" -c user.name=lane -c user.email=lane@local commit-tree "$TREE" -p land1121 -m "land-cure: round 2's cure over the 11.2.1 landing stack")
git -C "$T" tag -f land-cure "$C" >/dev/null
git -C "$T" diff --binary land1121 land-cure > "$L/cure-over-1121.patch"
echo "built land-cure $(git -C "$T" rev-parse --short land-cure); cure-over-1121.patch $(shasum -a 256 "$L/cure-over-1121.patch" | cut -c1-12)"
for r in "$B"/dock-1112/rows/[0-9][0-9]-*.patch "$B/dock-1112/cure.patch"; do
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree land-cure
  n=$(basename "$r" | cut -c1-2); [ "$n" = cu ] && n="cure.patch"
  if GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$r" 2>/dev/null; then echo "ok    dock-1112 $n over land-cure"
  else
    GIT_INDEX_FILE=$IDX git -C "$T" read-tree land-cure
    GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --3way "$r" >/dev/null 2>&1 || true
    u=$(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u | paste -sd' ' -)
    echo "FAIL  dock-1112 $n over land-cure; with --3way the conflicts are in: ${u:-none}"
  fi
done
# dock-1112 over the stack without this cure, for the control.
for r in "$B"/dock-1112/rows/[0-9][0-9]-*.patch; do
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree land1121
  n=$(basename "$r" | cut -c1-2)
  GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$r" 2>/dev/null && echo "ok    dock-1112 $n over land1121 alone" || echo "FAIL  dock-1112 $n over land1121 alone"
done
rm -f "$IDX"
