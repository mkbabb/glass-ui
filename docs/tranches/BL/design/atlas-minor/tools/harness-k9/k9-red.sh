#!/usr/bin/env bash
# k9-red.sh (critic, round 9): the red trees, each its own git root under trees/.
#   k9-m5red  k9-base with M-5's tests alone (rows/4-M-5.patch, tests/ only)
#   k9-r8     k9-cure with round 8's lead put back (the hold watch stops the lead on release; the
#             handover only clears it): the reverse of round 8's c8-fix diff, by text
#   k9-q9red  k9-cure with the room-sized row taken out (an origin always rides panel)
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor; T=$I/trees
REL=/Users/mkbabb/Programming/.glass-release-1120; NM=/Users/mkbabb/Programming/glass-ui/node_modules
copy() { # copy <from> <to>: a fresh git root holding <from>'s committed tree
    local s="$T/$1" d="$T/$2"
    [ -d "$s/.git" ] && [ ! -e "$d" ]
    mkdir "$d"
    git -C "$s" archive HEAD | tar -x -C "$d"
    git init -q "$d"; [ -d "$d/.git" ]
    git -C "$d" add -A; git -C "$d" -c user.name=k -c user.email=k@l commit -qm "from $1"
    ln -s "$NM" "$d/node_modules"
}
commit() { [ -d "$T/$1/.git" ]; git -C "$T/$1" add -A -- . ':(exclude)node_modules'; git -C "$T/$1" -c user.name=k -c user.email=k@l commit -qm "$2"; }
copy k9-base k9-m5red
git -C "$T/k9-m5red" apply --include='tests/*' "$I/rows/4-M-5.patch"; commit k9-m5red "M-5 tests alone"
copy k9-cure k9-r8
python3 -I - "$T/k9-r8/src/composables/motion/spring/useSpringMount.ts" <<'PY'
import sys, pathlib
p = pathlib.Path(sys.argv[1]); s = p.read_text()
a = "            wait();\n            return;\n        }\n        enter();\n    });"
b = "            if (!passed) return;\n            stopLead();\n            leadPosition.value = null;"
assert s.count(a) == 1 and s.count(b) == 1
s = s.replace(a, "            wait();\n            return;\n        }\n        stopLead();\n        enter();\n    });")
s = s.replace(b, "            if (passed) leadPosition.value = null;")
p.write_text(s)
PY
commit k9-r8 "round 8's lead"
copy k9-cure k9-q9red
python3 -I - "$T/k9-q9red/src/components/dialog/DialogContent.vue" <<'PY'
import sys, pathlib
p = pathlib.Path(sys.argv[1]); s = p.read_text()
a = 'rest.value && fillsRoom(rest.value) ? "bloom" : "panel"'
assert s.count(a) == 1
p.write_text(s.replace(a, '"panel"'))
PY
commit k9-q9red "no room-sized row"
for t in k9-m5red k9-r8 k9-q9red; do echo "$t: $(git -C $T/$t log --oneline | tr '\n' ';')"; done
