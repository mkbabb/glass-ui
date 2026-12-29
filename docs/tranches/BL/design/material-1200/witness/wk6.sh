#!/bin/bash
# measure.mjs in WebKit, a fresh browser for each scene and theme: one browser for all of it stops loading pages part-way
R=../readings; : > $R/measure-webkit.log
for t in light dark; do for o in plates menu select popover tooltip toggle,chips,field fills,parts,dialog; do THEMES=$t ONLY=$o TAG=$t-${o%%,*} node measure.mjs cure webkit > $R/.wk6.log 2>&1; rc=$?; echo "== $t $o exit $rc" >> $R/measure-webkit.log; cat $R/.wk6.log >> $R/measure-webkit.log; done; done; rm -f $R/.wk6.log
grep -c 'exit 0' $R/measure-webkit.log
