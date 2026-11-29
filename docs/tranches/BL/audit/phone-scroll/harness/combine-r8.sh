#!/usr/bin/env bash
# combine-r8.sh: round 6's application checks (no browser). Fresh archives under
# trees/b6-comb/ of release/11.1.1 (82d8691c8) and release/11.1.2 (952126cf2) less docs/ and
# tests/docs/ (dock-frames' patch reaches tests-visual/), patched with `patch -p1 -F0 -N` (no fuzz): the cure alone,
# then each lane's current patch (copied to logs/r8/lanes/, sha256 in lane-patches.sha)
# before and after the cure. Prints each step's rc, failed hunks (by file), offsets and
# fuzz, and whether the two orders give the same tree. Also checks that the cure on 11.1.1
# is trees/b6-cure, file for file. The caller removes trees/b6-comb.
set -u
R=/Users/mkbabb/Programming/glass-ui; P=$R/docs/tranches/BL/audit/phone-scroll; T=$P/trees/b6-comb
LN=$P/harness/logs/r8/lanes; CURE=$P/cure.patch
mk() { rm -rf "$T/$1"; mkdir -p "$T/$1"; git -C $R archive "$2" -- . ':(exclude)docs' ':(exclude)tests/docs' | tar -x -C "$T/$1"; }
ap() { local out rc; out=$(cd "$T/$1" && patch -p1 -F0 -N --verbose < "$2" 2>&1); rc=$?
  echo "$3 rc=$rc hunks_failed=$(grep -ci "hunk #[0-9]* failed" <<<"$out") offset=$(grep -c offset <<<"$out") fuzz=$(grep -c fuzz <<<"$out")"
  awk '/^[Pp]atching file/{f=$3} /[Ff]ailed|offset/{print "   " f " :: " $0}' <<<"$out"; }
mkdir -p "$T"
mk a11 82d8691c8; ap a11 "$CURE" "1111 + cure"
find "$T/a11" \( -name '*.orig' -o -name '*.rej' \) -delete
if diff -rq "$T/a11/src" "$P/trees/b6-cure/src" && diff -rq "$T/a11/tests" "$P/trees/b6-cure/tests"; then echo "1111 + cure is trees/b6-cure, file for file (src, tests)"; fi
mk a12 952126cf2; ap a12 "$CURE" "1112 + cure"
for L in repin-ink:1111 dock-frames:1111 repin-leave:1111 dock-frames:1112 repin-leave-1112:1112; do
  n=${L%%:*}; tag=${L#*:}; f=$LN/$n.patch
  b=$([ "$tag" = 1111 ] && echo 82d8691c8 || echo 952126cf2)
  mk "$n-$tag-ab" "$b"; ap "$n-$tag-ab" "$f" "$tag + $n"; ap "$n-$tag-ab" "$CURE" "$tag + $n + cure"
  mk "$n-$tag-ba" "$b"; ap "$n-$tag-ba" "$CURE" "$tag + cure"; ap "$n-$tag-ba" "$f" "$tag + cure + $n"
  find "$T/$n-$tag-ab" "$T/$n-$tag-ba" \( -name '*.orig' -o -name '*.rej' \) -delete
  if diff -rq "$T/$n-$tag-ab" "$T/$n-$tag-ba" >/dev/null; then echo "$tag $n: both orders give the same tree"; else echo "$tag $n: the orders differ"; diff -rq "$T/$n-$tag-ab" "$T/$n-$tag-ba" | head -8 | sed 's/^/   /'; fi
done
