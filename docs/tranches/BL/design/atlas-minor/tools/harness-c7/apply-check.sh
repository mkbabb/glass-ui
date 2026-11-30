#!/usr/bin/env bash
# apply-check.sh (round 7 critic): git apply --check of this lane's rows over each other
# lane's patch, in the orders the release train gives, each on a fresh copy of trees/c7-base.
set -euo pipefail
ITEM=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$ITEM/trees"
R="$ITEM/rows"
BASE="$T/c7-base"
[ -d "$BASE/.git" ]
PHONE="$BL/audit/phone-scroll/cure.patch"
SLIDE="$BL/audit/phone-scroll/slide.patch"
DOCK="$BL/design/dock-frames/cure-11.1.2.patch"
RLR="$BL/design/repin-leave/cure-release-11.1.2.patch"
RLC="$BL/design/repin-leave/cure.patch"
SPEC="$BL/design/specular/cure-release-11.1.2.patch"
for f in "$PHONE" "$SLIDE" "$DOCK" "$RLR" "$RLC" "$SPEC"; do echo "$(shasum -a 256 "$f" | cut -c1-8) $f"; done

scratch() {
    local d="$T/c7-apply"
    if [ -d "$d" ]; then rm -rf "$d"; fi
    mkdir "$d"
    cp -R "$BASE/." "$d/"
    [ -d "$d/.git" ]
    echo "$d"
}
step() { # step <tree> <label> <patch> [include-src-tests]
    local d="$1" label="$2" p="$3" extra="${4:-}"
    local args=()
    if [ "$extra" = st ]; then args=(--include='src/*' --include='tests/*'); fi
    if git -C "$d" apply --check ${args[@]+"${args[@]}"} "$p" 2>/dev/null ; then
        git -C "$d" apply ${args[@]+"${args[@]}"} "$p"; echo "  apply  $label"
    else
        echo "  FAIL   $label:"; git -C "$d" apply --check ${args[@]+"${args[@]}"} "$p" 2>&1 | sed 's/^/           /' | head -12; return 1
    fi
}
rows() { # rows <tree> <m5> <m4> [standin]
    local d="$1" m5="$2" m4="$3" si="${4:-}"
    if [ "$si" = si ]; then step "$d" stand-in "$R/0-stand-in.patch" || return 1; fi
    for p in 1-M-6 2-M-3 3-M-1; do step "$d" "$p" "$R/$p.patch" || return 1; done
    step "$d" "$m5" "$R/$m5.patch" || return 1
    step "$d" "$m4" "$R/$m4.patch" || return 1
    step "$d" 6-M-2 "$R/6-M-2.patch" || return 1
}
run() { local name="$1"; shift; echo "== $name"; local d; d=$(scratch); "$@" "$d" || echo "  (stops)"; }

o_head()      { rows "$1" 4-M-5 5-M-4 si; }
o_dock()      { step "$1" dock-frames "$DOCK" st && rows "$1" 4-M-5 5-M-4; }
o_phone_dock(){ step "$1" phone "$PHONE" && step "$1" dock-frames "$DOCK" st && rows "$1" 4-M-5 5-M-4.over-phone; }
o_dock_phone(){ step "$1" dock-frames "$DOCK" st && step "$1" phone "$PHONE" && rows "$1" 4-M-5 5-M-4.over-phone; }
o_slide()     { step "$1" phone "$PHONE" && step "$1" dock-frames "$DOCK" st && step "$1" slide "$SLIDE" && rows "$1" 4-M-5.over-slide 5-M-4.over-phone; }
o_phone_m4plain(){ step "$1" phone "$PHONE" && step "$1" dock-frames "$DOCK" st && rows "$1" 4-M-5 5-M-4; }
o_spec()      { step "$1" specular "$SPEC" && rows "$1" 4-M-5 5-M-4 si; }
o_spec_dock() { step "$1" specular "$SPEC" && step "$1" dock-frames "$DOCK" st; }
o_rl_head()   { step "$1" repin-leave-release "$RLR"; }
o_rlc_head()  { step "$1" repin-leave-cure "$RLC"; }
o_phone_rl()  { step "$1" phone "$PHONE" && step "$1" repin-leave-release "$RLR"; }
o_m6only()    { step "$1" 1-M-6 "$R/1-M-6.patch" && step "$1" 2-M-3 "$R/2-M-3.patch"; }
o_m3_nom6()   { step "$1" 2-M-3-alone "$R/2-M-3.patch"; }
o_m1_nom3()   { step "$1" 1-M-6 "$R/1-M-6.patch" && step "$1" 3-M-1-without-M-3 "$R/3-M-1.patch"; }
o_m5_alone()  { step "$1" stand-in "$R/0-stand-in.patch" && step "$1" 4-M-5-alone "$R/4-M-5.patch" && step "$1" 5-M-4 "$R/5-M-4.patch"; }
o_m2_tablechain(){ step "$1" stand-in "$R/0-stand-in.patch" && for p in 1-M-6 2-M-3 3-M-1 6-M-2; do step "$1" "$p" "$R/$p.patch" || return 1; done; }
o_m2_nom1()   { step "$1" stand-in "$R/0-stand-in.patch" && for p in 1-M-6 2-M-3 6-M-2; do step "$1" "$p" "$R/$p.patch" || return 1; done; }
o_m4_nom5()   { step "$1" stand-in "$R/0-stand-in.patch" && step "$1" 5-M-4-without-M-5 "$R/5-M-4.patch"; }
o_m5_dock()   { step "$1" dock-frames "$DOCK" st && step "$1" 4-M-5 "$R/4-M-5.patch" && step "$1" 5-M-4 "$R/5-M-4.patch"; }

for o in o_head o_dock o_phone_dock o_dock_phone o_slide o_phone_m4plain o_spec o_spec_dock o_rl_head o_rlc_head o_phone_rl o_m6only o_m3_nom6 o_m1_nom3 o_m5_alone o_m2_tablechain o_m2_nom1 o_m4_nom5 o_m5_dock; do run "$o" "$o"; done
rm -rf "$T/c7-apply"
