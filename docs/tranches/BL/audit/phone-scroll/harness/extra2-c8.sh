#!/usr/bin/env bash
# extra2-c8.sh: extra-c8.sh's WebKit steps under one hold of the webkit lock (extra-c8.sh was
# stopped while it waited, and its Chromium ring-room step was run alone). Run as
#   guarded --exclusive webkit --timeout 45 -- ./extra2-c8.sh
#  1. the record's ring-room lane (witness-r6.mjs sheet) on plain and cure;
#  2. the detented exits on cure, p1112 and c1112, then cure again, to read whether the
#     half-rate exits run-c8's chain saw on c1112 follow the tree or the moment.
cd "$(dirname "$0")"
L=logs/c8/run.log
echo "extra2-c8 start $(date '+%F %T')" >> "$L"
./batch-c8.sh webkit witness-r6.mjs sheet > logs/c8/extra-g4-webkit.log 2>&1
echo "g4 webkit rc=$? $(date +%T)" >> "$L"
DET=det-tall,pdrawer,right-det,left-det,det-free,pdrawer-bar,right-det-free
C8_TREES='cure:c8-cure:6182 p1112:c8-p1112:6185 c1112:c8-1112:6183' ./batch-c8.sh webkit exits.mjs $DET > logs/c8/extra-exits-webkit.log 2>&1
echo "exits det webkit rc=$? $(date +%T)" >> "$L"
C8_TREES='cure2:c8-cure:6182' ./batch-c8.sh webkit exits.mjs $DET >> logs/c8/extra-exits-webkit.log 2>&1
echo "exits det webkit cure2 rc=$? $(date +%T)" >> "$L"
echo "extra2-c8 done $(date +%T)" >> "$L"
