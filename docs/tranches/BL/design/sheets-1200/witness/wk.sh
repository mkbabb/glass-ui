#!/bin/bash
# wk.sh: both cell files in WebKit on the cure, one browser at a time, under one hold of the lock.
cd "$(dirname "$0")"; L=../readings
node round2.mjs webkit --build=cure > $L/round2-cure-webkit.txt 2>&1; node sheet.mjs webkit --build=cure > $L/sheet-cure-webkit.txt 2>&1; echo done
