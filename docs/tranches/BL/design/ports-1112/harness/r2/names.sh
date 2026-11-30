# names.sh: each row commit's patch name.
name_of() {
    case "$1" in
        r44) echo 44-select-chevron-own-trigger ;; r47) echo 47-indicator-layout-pixels ;;
        r48) echo 48-disclosure-armed ;; r51) echo 51-dock-cap-scroll-timeline ;;
        r53) echo 53-static-dock-hairline ;; r54) echo 54-pager-never-run-destination ;;
        r57) echo 57-pager-end-dot-whole ;; r60) echo 60-dock-compact-slop ;;
        r61) echo 61-aurora-fallback-ellipse ;; r62) echo 62-paper-grid-knob ;;
        r45) echo 45-select-command-coarse-floor ;; r52a) echo 52a-no-overshoot-past-panel ;;
        r52b) echo 52b-selected-chip-fill-and-rim ;; r146) echo 146-range-end-and-command-field-rings ;;
        r64a) echo 64a-dock-holds-under-resting-pointer ;; *) echo "" ;;
    esac
}
