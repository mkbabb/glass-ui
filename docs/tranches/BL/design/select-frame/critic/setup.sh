#!/bin/bash
# The critic's own 11.5.0 tree: git archive of the head, then the patch.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/select-frame || exit 1
R=/Users/mkbabb/Programming/.glass-release-1150; T=trees/critic-1150; mkdir $T || exit 1
git -C $R archive HEAD CHANGELOG.md DESIGN.md README.md index.html package.json src tests scripts demo $(cd $R && ls *.ts tsconfig*.json) | tar -x -C $T
ln -s /Users/mkbabb/Programming/.glass-release-1140/node_modules $T/node_modules
(cd $T && patch -p1 < ../../frame-1150.patch)
diff -rq $T/src trees/cure-1150/src && diff -rq $T/tests/components/select trees/cure-1150/tests/components/select && echo same 1150
