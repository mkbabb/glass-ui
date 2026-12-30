#!/bin/bash
s(){ git -C ~/Programming/$1 grep -n -A3 -E "scrollIntoView|scrollTo\(" $2 -- $3 | grep -v -i "test\|spec\|proto" | grep -E "scrollIntoView|smooth" | cut -c1-200 | head -14; echo "-- $1"; }
s atlas u/o95-r13-atlas src; s sci-report u/school-grades-sci dashboards; s gaggle site-r-w6 dashboard/src; s gaggle tranche-c dashboard/src; s hassio-config master frontend/src; s parkway npig/v3 src; s speedtest glass-10.1 src; s daraksha origin/master src; s keyframes.js kf662 demo
