#!/usr/bin/env bash
# apply.sh: the stacking checks on trees/critic1, through scratch branches; the tree ends on base.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1/lib.sh"
H="$SR/rows/g-hs-3.patch"; W="$SR/rows/g-hf-scroll-1.patch"; M="$SR/rows/mb-08.patch"; C="$SR/cure.patch"
L="$BL/design/repin-leave/landing.patch"; PR="$BL/design/phone-register/cure.patch"
try() { # try <label> <start> <patch...> : applies in order (plain, then -3 on failure), prints the tree
    local label="$1" start="$2"; shift 2
    t "$T" checkout -q -B scratch "$start"
    for p in "$@"; do
        if t "$T" apply --check "$p" 2>/dev/null; then t "$T" apply "$p"; how=plain
        elif t "$T" apply -3 "$p" >/dev/null 2>&1; then how=3way
        else echo "$label: $(basename "$p") FAILS"; t "$T" reset -q --hard; t "$T" checkout -q base; return 0; fi
        t "$T" add -A; t "$T" commit -q -m "$(basename "$p")"; printf '%s ' "$(basename "$p"):$how"
    done
    echo "=> $label tree $(t "$T" rev-parse 'HEAD^{tree}')"
}
try "hs3,wheel,mb08" base "$H" "$W" "$M"
try "mb08,wheel,hs3" base "$M" "$W" "$H"
try "wheel,mb08,hs3" base "$W" "$M" "$H"
# rc.3 + landing only (no phone-register)
try "rc3+landing: cure" f9a4d2b "$C"
try "rc3+landing: hs3,wheel,mb08" f9a4d2b "$H" "$W" "$M"
# rc.3 alone
try "rc3: cure" 9ab5bd7 "$C"
try "rc3: hs3" 9ab5bd7 "$H"
try "rc3: wheel" 9ab5bd7 "$W"
try "rc3: mb08" 9ab5bd7 "$M"
# the cure, then phone-register's patch after (order reversed)
try "rc3+landing, cure then phone-register" f9a4d2b "$C" "$PR"
# phone-scroll's slide.patch on the base
try "base: slide.patch" base "$BL/audit/phone-scroll/slide.patch"
t "$T" checkout -q base; t "$T" branch -D scratch -q
