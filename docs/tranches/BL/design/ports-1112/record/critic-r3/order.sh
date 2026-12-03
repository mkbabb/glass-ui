#!/usr/bin/env bash
# order.sh: in each critic tree, (1) git apply --check of every patch alone on base;
# (2) LANDING's order for that head, applied one commit each on branch `chain`;
# (3) on h4 only, `full` = chain + 52b + 146's 11.1.x cut; (4) `only-<row>` branches
# (with the rows LANDING says each is cut over). Prints one line per step.
source "$(dirname "$0")/lib.sh"
H4="$TREES/critic-r3-h4"; RC="$TREES/critic-r3-rc3"
L111="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"
L120="44-select-chevron-own-trigger 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings.over-M-12"
ALL="44-select-chevron-own-trigger 45-select-command-coarse-floor 45-select-coarse-floor.over-rc3 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 52b-selected-chip-fill-and-rim 53-static-dock-hairline 54-pager-never-run-destination 57-pager-end-dot-whole 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer 146-range-end-and-command-field-rings 146-range-end-and-command-field-rings.over-M-12"
apply_seq() { # tree branch from patches...
    local P="$1" br="$2" from="$3"; shift 3
    t "$P" checkout -q -f -B "$br" "$from"
    for f in "$@"; do
        if t "$P" apply --check "$PD/$f.patch" 2>"$CR/.apply.err"; then
            t "$P" apply --index "$PD/$f.patch"; t "$P" commit -q -m "$f"; echo "  ok   $br  $f"
        else echo "  FAIL $br  $f"; sed 's/^/       /' "$CR/.apply.err"; fi
    done
}
for P in "$H4" "$RC"; do
    echo "== $(basename "$P"): each patch alone on base"
    t "$P" checkout -q -f base
    for f in $ALL; do
        if t "$P" apply --check "$PD/$f.patch" 2>/dev/null; then echo "  ok   alone $f"; else echo "  no   alone $f"; fi
    done
done
echo "== critic-r3-h4: LANDING 11.1.x order"; apply_seq "$H4" chain base $L111
echo "== critic-r3-h4: full = chain + 52b + 146 (11.1.x cut)"; apply_seq "$H4" full chain 52b-selected-chip-fill-and-rim 146-range-end-and-command-field-rings
echo "== critic-r3-rc3: LANDING 11.2.0 order"; apply_seq "$RC" chain base $L120
echo "== only-<row> branches"
for P in "$H4" "$RC"; do
    if [ "$P" = "$RC" ]; then c45=45-select-coarse-floor.over-rc3; c146=146-range-end-and-command-field-rings.over-M-12; else c45=45-select-command-coarse-floor; c146=146-range-end-and-command-field-rings; fi
    apply_seq "$P" only-52a base 44-select-chevron-own-trigger $c45 52a-no-overshoot-past-panel >/dev/null
    apply_seq "$P" only-52b base 52b-selected-chip-fill-and-rim >/dev/null
    apply_seq "$P" only-146 base $c146 >/dev/null
    echo "  $(basename "$P"): $(t "$P" branch --list | tr -d ' *' | tr '\n' ' ')"
done
t "$H4" checkout -q -f base; t "$RC" checkout -q -f base
