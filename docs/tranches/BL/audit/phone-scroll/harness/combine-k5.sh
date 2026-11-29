#!/usr/bin/env bash
# combine-k5.sh: the round-5 critic's application check (no browser). Fresh archives of
# release/11.1.1 (82d8691c8) and release/11.1.2 (5269259a0) less docs/, tests/docs/ and
# tests-visual/; each lane's current patch first, then cure.patch, and the reverse order,
# each with `patch -p1 -F0` (no fuzz). Trees in trees/k5-comb/, removed by the caller.
set -u
R=/Users/mkbabb/Programming/glass-ui; P=$R/docs/tranches/BL/audit/phone-scroll; T=$P/trees/k5-comb
D=$R/docs/tranches/BL/design; CURE=$P/cure.patch
mk() { rm -rf "$T/$1"; mkdir -p "$T/$1"; git -C $R archive "$2" -- . ':(exclude)docs' ':(exclude)tests/docs' ':(exclude)tests-visual' | tar -x -C "$T/$1"; }
ap() { local out rc; out=$(cd "$T/$1" && patch -p1 -F0 -N < "$2" 2>&1); rc=$?
  echo "$3 rc=$rc hunks_failed=$(grep -c FAILED <<<"$out") offset=$(grep -c offset <<<"$out") fuzz=$(grep -c fuzz <<<"$out")"
  grep -E 'FAILED|^patching file' <<<"$out" | grep -B1 FAILED | sed "s/^/   /"; }
mkdir -p "$T"
mk a12 5269259a0; ap a12 "$CURE" "1112 + cure"
for L in repin-ink:$D/repin-ink/cure.patch dock-frames:$D/dock-frames/cure-11.1.2.patch repin-leave:$D/repin-leave/cure.patch; do
  n=${L%%:*}; f=${L#*:}
  for base in 82d8691c8:1111 5269259a0:1112; do b=${base%%:*}; tag=${base#*:}
    mk "$n-$tag-ab" "$b"; ap "$n-$tag-ab" "$f" "$tag + $n"; ap "$n-$tag-ab" "$CURE" "$tag + $n + cure"
    mk "$n-$tag-ba" "$b"; ap "$n-$tag-ba" "$CURE" "$tag + cure"; ap "$n-$tag-ba" "$f" "$tag + cure + $n"
    find "$T/$n-$tag-ab" "$T/$n-$tag-ba" \( -name '*.orig' -o -name '*.rej' \) -delete
    if diff -rq "$T/$n-$tag-ab" "$T/$n-$tag-ba" >/dev/null; then echo "$tag $n: both orders give the same tree"; else echo "$tag $n: the orders differ"; diff -rq "$T/$n-$tag-ab" "$T/$n-$tag-ba" | head -5 | sed 's/^/   /'; fi
  done
done
