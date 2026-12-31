#!/bin/bash
# Round 2: the critic's own trees, an archive of each head with the patches laid on by git apply rules.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/select-frame || exit 1
for v in 1150 1200; do R=/Users/mkbabb/Programming/.glass-release-$v
for k in frame both; do T=trees/r2$k-$v; mkdir $T || exit 1
git -C $R archive HEAD CHANGELOG.md DESIGN.md README.md index.html package.json src tests scripts demo $(cd $R && ls *.ts tsconfig*.json) | tar -x -C $T
ln -s /Users/mkbabb/Programming/.glass-release-1140/node_modules $T/node_modules
(cd $T && patch -s -p1 < ../../frame-$v.patch && { [ $k = frame ] || patch -s -p1 < ../../short-list-$v.patch; }) || echo FAILED $T
S=trees/$([ $k = frame ] && echo cure || echo short)-$v
diff -rq $T/src $S/src && diff -rq $T/tests/components/select $S/tests/components/select && echo "$T same as $S"; done; done
