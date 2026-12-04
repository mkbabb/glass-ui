#!/bin/bash
# seq5.sh: round 4's browser queue, one run at a time, each through the guard (run5.sh).
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
R=$L/run5.sh
OWN="r5 |c3 wc|r3 |r2 live"
WC="r5 |c3 wc"
while IFS=';' read -r tree project port tag grep; do
    [ -z "$tree" ] && continue
    echo "== $(date +%H:%M:%S) $tag"
    "$R" "$tree" "$project" "$port" "$tag" "${grep}"
done <<LIST
r85-5;webkit-phone;5493;r85-5-webkit-phone;$OWN
b5;webkit-phone;5491;b5-webkit-phone-wc;$WC
r85-r3;webkit-phone;5492;r85-r3-webkit-phone-wc;$WC
st5;webkit-phone;5494;st5-webkit-phone;
r85-5;chromium-phone;5493;r85-5-chromium-phone;r3 |r2 live
b5;chromium-phone;5491;b5-chromium-phone-wc;$WC
r85-r3;chromium-phone;5492;r85-r3-chromium-phone-wc;$WC
st5;chromium-phone;5494;st5-chromium-phone;
r85-5;webkit-desktop;5493;r85-5-webkit-desktop;$OWN
st5;webkit-desktop;5494;st5-webkit-desktop;
r85-5;chromium-desktop;5493;r85-5-chromium-desktop;$OWN
st5;chromium-desktop;5494;st5-chromium-desktop;
b5;chromium-desktop;5491;b5-chromium-desktop-wc;$WC
LIST
echo "== $(date +%H:%M:%S) done"
