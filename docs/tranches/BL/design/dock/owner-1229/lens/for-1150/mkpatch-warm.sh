#!/bin/bash
# mkpatch-warm.sh : the same change over 11.5.0 with the warm lane's rows on it, where the hover rule reads otherwise; applied to a clean copy to prove it. No repository of ours is staged or committed.
cd "$(dirname "$0")/../trees" && W=../../../../warm-1230/warm/rows O=../for-1150/tabs-lens-1150-over-warm.patch; rm -rf warmb mixc; mkdir warmb; cp -Rc v1150-base/. warmb/; (cd warmb && git init -q . && for p in ../$W/*.patch; do git apply --exclude='docs/*' "$p" 2>/dev/null || echo "row that does not apply: $(basename "$p")"; done); rm -rf warmb/.git
cp -Rc warmb mixc; (cd mixc && git init -q . && git apply --reject ../../for-1150/tabs-lens-1150.patch 2>&1 | grep "patch failed\|does not exist"); rm -rf mixc/.git
python3 - <<'P'
import re
f="mixc/src/components/tabs/styles/segmented.css"; s=open(f).read()
a="    .segmented-tabs:not(.segmented-tabs--underline) .segmented-tab:not([data-active]):hover {\n        color: var(--foreground);\n    }\n"
assert s.count(a)==1,"the warm lane's hover rule has changed: write it here again"
s=s.replace(a,"    @media (hover: hover) {\n"+"".join("    "+l+"\n" for l in a.rstrip("\n").split("\n"))+"    }\n"); open(f,"w").write(s)
P
find mixc/src mixc/tests \( -name '*.rej' -o -name '*.orig' \) -delete; : > $O; for d in src tests; do git diff --no-index --no-color warmb/$d mixc/$d >> $O; done; sed -i '' -E 's#(a|b)/(warmb|mixc)/#\1/#g' $O
rm -rf check && mkdir check && cp -Rc warmb/src warmb/tests check/ && (cd check && git init -q . && git apply ../$O && diff -rq src ../mixc/src && diff -rq tests ../mixc/tests && echo "applies over $(ls ../$W/*.patch | wc -l) rows, files $(grep -c '^diff' ../$O)"); rm -rf check warmb
