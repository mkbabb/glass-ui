# Bytes, round 3 (2026-12-16 06:34)

Source, every shipped file that differs (tools/bytes.py), gzip level 9.

## The stack against round 3's cure

| file | raw stack | raw cure3 | Δ raw | gzip stack | gzip cure3 | Δ gzip |
|---|---|---|---|---|---|---|
| `src/components/_shared/field/control.css` | 17081 | 17317 | +236 | 6194 | 6217 | +23 |
| `src/components/button/styles.css` | 27628 | 26769 | -859 | 8317 | 8011 | -306 |
| `src/components/card/styles.css` | 13406 | 12978 | -428 | 4784 | 4621 | -163 |
| `src/components/checkbox/styles.css` | 1270 | 618 | -652 | 749 | 393 | -356 |
| `src/components/chip/Chip.vue` | 4905 | 4908 | +3 | 1711 | 1711 | +0 |
| `src/components/chip/chipVariants.ts` | 1614 | 1650 | +36 | 714 | 724 | +10 |
| `src/components/command/styles.css` | 11806 | 11897 | +91 | 4121 | 4126 | +5 |
| `src/components/configurator/Configurator.vue` | 25351 | 25355 | +4 | 8467 | 8470 | +3 |
| `src/components/configurator/ConfiguratorRow.vue` | 11468 | 11471 | +3 | 4369 | 4369 | +0 |
| `src/components/configurator/styles.css` | 33094 | 33097 | +3 | 11179 | 11179 | +0 |
| `src/components/dark-mode-toggle/dark-mode-toggle.css` | 3604 | 3605 | +1 | 946 | 945 | -1 |
| `src/components/data-table/styles.css` | 12157 | 12162 | +5 | 3263 | 3263 | +0 |
| `src/components/dialog/DialogContent.vue` | 23673 | 23650 | -23 | 8471 | 8458 | -13 |
| `src/components/dialog/styles.css` | 17121 | 17257 | +136 | 6197 | 6177 | -20 |
| `src/components/expandable-container/styles.css` | 9770 | 9584 | -186 | 2990 | 2904 | -86 |
| `src/components/metric/styles.css` | 6767 | 6769 | +2 | 2203 | 2204 | +1 |
| `src/components/popover/PopoverContent.vue` | 14023 | 14209 | +186 | 5222 | 5303 | +81 |
| `src/components/select/SelectTrigger.vue` | 4797 | 4800 | +3 | 2082 | 2082 | +0 |
| `src/components/sheet/SheetContent.vue` | 34052 | 34056 | +4 | 11892 | 11891 | -1 |
| `src/components/sheet/styles.css` | 45822 | 46225 | +403 | 13807 | 13880 | +73 |
| `src/components/slider/styles.css` | 44646 | 44646 | +0 | 12311 | 12309 | -2 |
| `src/components/sortable-list/styles.css` | 13660 | 13651 | -9 | 4473 | 4465 | -8 |
| `src/components/tabs/styles/segmented.css` | 22714 | 22097 | -617 | 7763 | 7531 | -232 |
| `src/components/toast/Toast.vue` | 8993 | 8825 | -168 | 3686 | 3592 | -94 |
| `src/components/toggle-group/styles.css` | 7518 | 7275 | -243 | 3119 | 3024 | -95 |
| `src/styles/glass/a11y-fallback.css` | 7260 | 8673 | +1413 | 3131 | 3613 | +482 |
| `src/styles/glass/control-surfaces.css` | 12241 | 13126 | +885 | 4186 | 4440 | +254 |
| `src/styles/glass/deep.css` | 9284 | 9963 | +679 | 3486 | 3707 | +221 |
| `src/styles/glass/focus-veil.css` | 8864 | 8952 | +88 | 3018 | 3049 | +31 |
| `src/styles/glass/glass-capsule.css` | 8088 | 9284 | +1196 | 3139 | 3559 | +420 |
| `src/styles/glass/glass-chip.css` | 6940 | 7403 | +463 | 2090 | 2245 | +155 |
| `src/styles/glass/ladder-undershadow.css` | 3962 | 3202 | -760 | 1574 | 1293 | -281 |
| `src/styles/glass/ladder.css` | 18799 | 18045 | -754 | 6457 | 6240 | -217 |
| `src/styles/glass/overlay-plate.css` | 26135 | 25996 | -139 | 8738 | 8670 | -68 |
| `src/styles/glass/surface-axis.css` | 13169 | 13445 | +276 | 4888 | 4973 | +85 |
| `src/styles/glass/surfaces.css` | 3823 | 3989 | +166 | 1662 | 1739 | +77 |
| `src/styles/theme/radius.css` | 20786 | 16929 | -3857 | 7611 | 6325 | -1286 |
| `src/styles/tokens/color-radius.css` | 27464 | 28096 | +632 | 10517 | 10704 | +187 |
| `src/styles/tokens/glass-fx.css` | 14856 | 14793 | -63 | 6079 | 6101 | +22 |
| `src/styles/tokens/manifest.ts` | 2145 | 2210 | +65 | 750 | 765 | +15 |
| `src/styles/tokens/shadow.css` | 11227 | 11238 | +11 | 4141 | 4148 | +7 |
| `src/styles/utilities/base-misc.css` | 14753 | 14755 | +2 | 4828 | 4829 | +1 |
| `src/styles/utilities/base.css` | 21706 | 22327 | +621 | 7633 | 7871 | +238 |
| **total, 43 files** | 648442 | 647297 | -1145 | 222958 | 222120 | -838 |

## Round 2's cure against round 3's

| file | raw cure | raw cure3 | Δ raw | gzip cure | gzip cure3 | Δ gzip |
|---|---|---|---|---|---|---|
| `src/components/command/styles.css` | 11658 | 11897 | +239 | 4064 | 4126 | +62 |
| `src/styles/theme/radius.css` | 16769 | 16929 | +160 | 6259 | 6325 | +66 |
| `src/styles/utilities/base.css` | 21977 | 22327 | +350 | 7737 | 7871 | +134 |
| **total, 3 files** | 50404 | 51153 | +749 | 18060 | 18322 | +262 |

## Built CSS

Every .css asset of the demo build, each build carrying round 3's five harness pages (the sites page imports the Command, so the count is 114 where round 2's builds had 112; compare within this table only).

| build | files | raw | gzip |
|---|---|---|---|
| v11.3.0 | 114 | 502661 | 104892 |
| round 3 cure | 114 | 506460 | 104630 |
| round 3 gate | 114 | 507370 | 104734 |
