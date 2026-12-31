#!/bin/bash
# mkpatch.sh : the strip's lens over release/11.5.0 as archived in trees/v1150-base, applied to a clean copy to prove it.
cd "$(dirname "$0")/../trees" && O=../for-1150/tabs-lens-1150.patch; : > $O
for d in src tests; do git diff --no-index --no-color v1150-base/$d v1150/$d >> $O; done
# The release's notes by themselves: the warm lane's patches write in the same place.
C=../for-1150/changelog.patch; git diff --no-index --no-color v1150-base/CHANGELOG.md v1150/CHANGELOG.md > $C; sed -i '' -E 's#(a|b)/(v1150-base|v1150)/#\1/#g' $C
sed -i '' -E 's#(a|b)/(v1150-base|v1150)/#\1/#g' $O
echo "files $(grep -c '^diff' $O) added $(grep -cE '^\+[^+]' $O) removed $(grep -cE '^-[^-]' $O)"
rm -rf check && mkdir check && cp -Rc v1150-base/src v1150-base/tests v1150-base/CHANGELOG.md check/ && (cd check && git init -q . && git apply --check ../$O && git apply ../$O && diff -rq src ../v1150/src && diff -rq tests ../v1150/tests && echo applies); rm -rf check
