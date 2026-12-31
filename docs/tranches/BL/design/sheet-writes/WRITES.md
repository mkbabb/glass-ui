# Four sheet rules made every inline style write dearer

Written 30 December 2026, 18:17, by claude-opus-5-6. Patches: `writes-1142.patch` on 1410f6fe1, `writes-1150.patch` on
4da7093f5, `writes-1200.patch` on 5d01bf65a. `tools/patches.sh` makes the three and applies each to a
fresh `git archive` of its head. "Before" is the branch's head, "after" is the head with the patch.

## What changed

- `src/components/sheet/styles.css`: the four rules test `[data-unshown]` where they tested
  `[style*="display: none"]`. The rest of each selector is as it was.
- `src/components/sheet/SheetContent.vue`: while a bottom sheet with a grip is drawn, its exit included,
  one observer watches the region's own children and the `style` of the region's first child, if that
  is a header. It sets or removes `data-unshown` on that header. The first read is made as the sheet
  renders. With no such sheet drawn there is no observer.
- `src/components/dialog/DialogHeader.vue`: on a server only, a header that `v-show` or an inline
  `display: none` hides is rendered with `data-unshown`.

**Why not one attribute on the sheet that says "a shown header leads".** The sheet's tag is written before
its slot is rendered, so on a server the sheet cannot know. The header can. With the mark on the header,
the `:has()` still answers for `sr-only`, `hidden`, a header that is not first and `data-scroll`, with
no script, so the script answers for one thing only, the inline `display: none`.

**One query stays.** `src/composables/motion/route/useRouteTransition.ts:176` (`:234` in the other two)
asks `document.querySelectorAll('[style*="view-transition-name"]')` once per page change. The browser
keeps nothing from a query, so a later write does not pay for it. It finds names this file did not write, which
`tests/composables/useRouteTransition.test.ts:86` requires, so a list of its own could not replace it.
The new test allows that one line and no other.

## Cost of one inline style write

`node witness/cost.mjs b1142 c1142`: the built demo at 390x844, 4x CPU, Chromium 149 headless shell on
ANGLE Metal (Apple M5 Max). One write to a paragraph and the style pass it asks for; the middle of five rounds of 20.
Before and after in turn, a new page each time. In brackets, the machine's load.

| page | before, ms | after, ms | medians |
|---|---|---|---|
| `/feedback/progress` | 2.565 (34), 3.345 (36), 2.725 (38), 2.635 (39) | 0.05 (35), 0.03 (36), 0.04 (39), 0.01 (41) | 2.68 to 0.035 |
| `/substrates` | 2.915 (42), 2.535 (42), 2.405 (41), 2.765 (40) | 0.04 (42), 0.04 (41), 0.055 (40), 0.03 (40) | 2.65 to 0.04 |

**What the other `:has()` rules cost.** On the patched page a write costs 0.03 ms on `/feedback/progress` and
0.045 on `/substrates`. With every rule that holds a `:has()` taken out, 56 of them, the four patched ones included, it costs 0.04 and 0.025. Put back
one at a time, none reads above 0.07, and `:has(> .glass-grasp-carrier[data-grasp="grasp"])`, named next in
the list, reads 0.04 to 0.05. These readings move by about 0.03 between runs, so none of them can
be told from nothing. For a write to a paragraph the next patch has nothing left to take here. This does not
speak for a write inside a dock, or for a change of class or attribute, which were not read.

## Two moves on a phone at 4x

Same page, same browser, before and after in turn, four times each. Milliseconds over the whole move;
total is style + layout + script + paint. In both moves every "after" is under every "before" in style. In
total that holds for the sheet; in the drag the first "before" (865) is under the third "after" (890).

**Drag a slider, /forms/slider** (Wed Dec 30 2026 17:54)

| | style | layout | script | paint | total | elements restyled | frames dropped | load |
|---|---|---|---|---|---|---|---|---|
| before 1 | 357 | 30 | 374 | 104 | 865 | 1646 | 21 | 37 |
| before 2 | 420 | 35 | 458 | 122 | 1035 | 1608 | 38 | 35 |
| before 3 | 416 | 38 | 468 | 121 | 1043 | 1609 | 46 | 36 |
| before 4 | 443 | 37 | 488 | 141 | 1109 | 1620 | 45 | 37 |
| **before, median** | 418 | 36 | 463 | 121.5 | 1039 | 1614.5 | 41.5 | 36.5 |
| after 1 | 207 | 32 | 473 | 130 | 842 | 1124 | 20 | 37 |
| after 2 | 178 | 43 | 466 | 127 | 814 | 1129 | 18 | 36 |
| after 3 | 204 | 46 | 506 | 134 | 890 | 1121 | 26 | 37 |
| after 4 | 197 | 39 | 471 | 118 | 825 | 1125 | 20 | 36 |
| **after, median** | 200.5 | 41 | 472 | 128.5 | 833.5 | 1124.5 | 20 | 36.5 |

**Open the navigation sheet, /** (Wed Dec 30 2026 17:55)

| | style | layout | script | paint | total | elements restyled | frames dropped | load |
|---|---|---|---|---|---|---|---|---|
| before 1 | 445 | 29 | 132 | 90 | 696 | 2391 | 79 | 36 |
| before 2 | 487 | 28 | 141 | 95 | 751 | 2477 | 90 | 41 |
| before 3 | 479 | 29 | 135 | 93 | 736 | 2492 | 87 | 42 |
| before 4 | 405 | 28 | 128 | 81 | 642 | 2502 | 72 | 42 |
| **before, median** | 462 | 28.5 | 133.5 | 91.5 | 716 | 2484.5 | 83 | 41.5 |
| after 1 | 299 | 28 | 130 | 103 | 560 | 2107 | 62 | 40 |
| after 2 | 311 | 31 | 155 | 99 | 596 | 2018 | 67 | 43 |
| after 3 | 279 | 29 | 131 | 105 | 544 | 2195 | 56 | 41 |
| after 4 | 288 | 33 | 147 | 103 | 571 | 2199 | 59 | 42 |
| **after, median** | 293.5 | 30 | 139 | 103 | 565.5 | 2151 | 60.5 | 41.5 |


## The header's row

`node witness/row.mjs <before> <after>`, which mounts one bottom sheet per case (`witness/scene.ts`).

| after, against | engine | at rest | first frames of a change | server's markup |
|---|---|---|---|---|
| 11.4.2 patched, 11.4.1 | Chromium 149 | 80 of 80 pictures the same, 0 pixels apart | 80 of 80 | 6 of 12 the same, 6 cured |
| 11.5.0 patched, its head | Chromium 149 | 80 of 80, 0 pixels | 80 of 80 | 6 of 12, 6 cured |
| 12.0.0 patched, its head | Chromium 149 | 80 of 80, 0 pixels | 80 of 80 | 6 of 12, 6 cured |
| 11.4.2 patched, 11.4.1 | Playwright WebKit, one hold of 3 minutes | 40 of 40, 0 pixels | 20 of 20 | 3 of 6, 3 cured |

- **At rest**, at 390 and 1440, light and dark (light only in WebKit), under Reduce Motion: a header with a title and a description, a
  title alone, `v-show` on and off, `v-show` off on a site's own component, an inline `display: none`, `sr-only`, `hidden` as a class and
  as an attribute, no header, a header in a site's block, a header second, `scroll`, not modal, no detents, from the
  right, from the top, one replaced by a hidden one, and none yet.
- **Changes**, with motion and under Reduce Motion (with motion only, and at 390 only, in WebKit): the sheet opens, closes and reopens; `v-show`
  goes off and on while it is open; the same under a `Transition`, where the row waits for the header to finish leaving, as before; a header
  arrives late, is replaced and leaves. The first frame after each has the row where it ends up, and where the old form put it.
- **A server's markup, a difference on purpose.** A server writes `display:none` with no space, which
  `[style*="display: none"]` never matched. So up to now a header hidden on the server left the grip at the top in a row
  shared with nothing, 12 px high at 390 where it should be 44, and it stayed so after hydration. Now the grip has its own row from the first frame, and hydration
  moves nothing. Showing the header afterwards takes the mark off.

`trees/` holds the archives, the two built demos (`b1142`, `c1142`) and the case pages (`out/`) for the next seat; it can be deleted once
the lane closes. The guard's line was over an hour long for each heavy run today.

## Tests

`readings/unit.txt`. The two new files hold 13 tests: 9 fail on each branch's head and all 13 pass with the patch, on all three.

- `tests/styles/no-style-attribute-selector.test.ts` refuses any selector in `src` that reads `[style]`, in CSS, templates and script.
- `tests/components/sheet/sheet-header-shows.test.ts`: the mark on opening, on `v-show`, by hand, on a replaced and a late header; no
  observer before the sheet opens, after it closes, without a grip or from another side; the server's markup; the four rules.

`tests/components/sheet`, `dialog`, `_shared` and `tests/styles` pass on the three patched trees but for two tests that want files an archive leaves out (`dist/`,
`docs/tranches/BJ`); both fail the same way on the untouched 11.4.2 tree. `vue-tsc -p tsconfig.test.json` has no error of the patch's.

## For the landing: two limits to rebind on 11.4.2

- **`.bundle-ratchet`**: the package goes from 3,433,914 to 3,434,752 bytes, 838 more (`tools/bytes.sh`, `readings/bytes.log`). The rule asks for
  a rebind by the figure of the committed tree. 11.5.0 grows 836 bytes and 12.0.0 grows 816; neither branch carries the file.
- **`tests/gates/boot-graph.test.ts`**: the scripts the demo loads at once go from 564,982 to 565,650 bytes, 402 over the limit of 552 KiB
  (565,248), so that test fails on the patched 11.4.2 until the limit moves to 553 KiB. The head has 266 bytes to spare, and the shell's navigation sheet
  loads this code at once. The patch leaves both limits alone. The 11.5.0 and 12.0.0 demos were not built, so their figure
  against 564 KiB is not known.
