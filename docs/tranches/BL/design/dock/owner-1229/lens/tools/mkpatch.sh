#!/bin/bash
# mkpatch.sh : arm.patch, this arm's src, demo and tests against the liquid arm's. Apply it in that tree with git apply.
cd "$(dirname "$0")/../trees" && P=../../liquid/trees/arm; : > ../arm.patch
for d in src demo tests; do git diff --no-index --no-color $P/$d arm/$d >> ../arm.patch; done
sed -i '' -E 's#(a|b)/(\.\./\.\./liquid/trees/arm|arm)/#\1/#g' ../arm.patch
echo "files $(grep -c '^diff' ../arm.patch) added $(grep -cE '^\+[^+]' ../arm.patch) removed $(grep -cE '^-[^-]' ../arm.patch)"
rm -rf check && mkdir check && cp -Rc $P/src $P/demo $P/tests check/ && (cd check && git init -q . && git apply --check ../../arm.patch && git apply ../../arm.patch && diff -rq src ../arm/src && diff -rq demo ../arm/demo && diff -rq tests ../arm/tests && echo applies); rm -rf check
