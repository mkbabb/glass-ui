#!/usr/bin/env bash
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1
"$C/tools/build-rows.sh" critic-trial rows-trial && "$C/tools/build-player.sh" critic-trial trial && "$C/tools/build-bm5.sh" critic-trial trial
