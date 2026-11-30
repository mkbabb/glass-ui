#!/usr/bin/env bash
# filecheck-k7.sh: a fresh src/tests archive of release/11.1.1 with cure.patch, then
# slide.patch, compared file for file with trees/k7-cure and trees/k7-slide. The archive
# is deleted at the end and its deletion logged.
set -u
cd "$(dirname "$0")/.."
REC="$PWD"
T="$REC/trees/k7-check"
rm -rf "$T"; mkdir -p "$T"
git -C /Users/mkbabb/Programming/glass-ui archive 82d8691c8 src tests | tar -x -C "$T" --exclude 'tests/docs'
cd "$T"
patch -p1 -F0 -N -V none -s < "$REC/cure.patch" && echo "+ cure.patch applied, no fuzz"
if diff -rq "$T/src" "$REC/trees/k7-cure/src" >/dev/null && diff -rq -x docs "$T/tests" "$REC/trees/k7-cure/tests" >/dev/null; then
  echo "+ cure.patch == k7-cure (src, tests less tests/docs)"
else
  echo "- cure.patch differs from k7-cure:"; diff -rq "$T/src" "$REC/trees/k7-cure/src"; diff -rq -x docs "$T/tests" "$REC/trees/k7-cure/tests"
fi
patch -p1 -F0 -N -V none -s < "$REC/slide.patch" && echo "+ slide.patch applied over it, no fuzz"
if diff -rq "$T/src" "$REC/trees/k7-slide/src" >/dev/null && diff -rq -x docs "$T/tests" "$REC/trees/k7-slide/tests" >/dev/null; then
  echo "+ slide.patch == k7-slide (src, tests less tests/docs)"
else
  echo "- slide.patch differs from k7-slide:"; diff -rq "$T/src" "$REC/trees/k7-slide/src"; diff -rq -x docs "$T/tests" "$REC/trees/k7-slide/tests"
fi
S=$(du -sh "$T" | cut -f1)
rm -rf "$T"
printf '%s\t%s\t%s\t%s\n' "$(date '+%Y-%m-%d %H:%M')" "$T" "$S" "phone-scroll round 7 build: src/tests archive of release/11.1.1 for the file-for-file check of cure.patch and slide.patch (harness/logs/k7/filecheck.log), taken" >> ~/.dev-logs/disk-reclaim/DELETED.tsv
echo "+ archive deleted ($S)"
