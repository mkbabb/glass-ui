#!/usr/bin/env bash
# filecheck-k8.sh: release/11.1.1's src/tests (the base combine-k8.sh archived), with
# cure.patch, then slide.patch, compared file for file with trees/k8-cure and trees/k8-slide,
# in combine-k8.sh's scratch directory.
set -u
cd "$(dirname "$0")/.."
REC="$PWD"
W="$REC/trees/k8-comb/w"
rsync -a --delete "$REC/trees/k8-comb/base-1111/" "$W/"
cd "$W"
patch -p1 -F0 -N -s < "$REC/cure.patch" && echo "+ cure.patch applied, no fuzz"
if diff -rq "$W/src" "$REC/trees/k8-cure/src" >/dev/null && diff -rq -x docs "$W/tests" "$REC/trees/k8-cure/tests" >/dev/null; then
  echo "+ cure.patch == k8-cure (src, tests less tests/docs)"
else
  echo "- cure.patch differs from k8-cure:"; diff -rq "$W/src" "$REC/trees/k8-cure/src"; diff -rq -x docs "$W/tests" "$REC/trees/k8-cure/tests"
fi
patch -p1 -F0 -N -s < "$REC/slide.patch" && echo "+ slide.patch applied over it, no fuzz"
if diff -rq "$W/src" "$REC/trees/k8-slide/src" >/dev/null && diff -rq -x docs "$W/tests" "$REC/trees/k8-slide/tests" >/dev/null; then
  echo "+ slide.patch == k8-slide (src, tests less tests/docs)"
else
  echo "- slide.patch differs from k8-slide:"; diff -rq "$W/src" "$REC/trees/k8-slide/src"; diff -rq -x docs "$W/tests" "$REC/trees/k8-slide/tests"
fi
rsync -a --delete "$REC/trees/k8-comb/base-1111/" "$W/"
patch -p1 -F0 -N -s < "$REC/cure-round7.patch" && patch -p1 -F0 -N -s < "$REC/harness/logs/k8/slide-round7.patch" && echo "+ round 7's two patches applied"
if diff -rq "$W/src" "$REC/trees/k8-slide/src" >/dev/null; then echo "+ k8-slide's src == round 7's slide tree"; else echo "- src differs from round 7's slide tree:"; diff -rq "$W/src" "$REC/trees/k8-slide/src"; fi
diff -rq -x docs "$W/tests" "$REC/trees/k8-slide/tests" | sed 's/^/  tests: /'
