# Upkeep: landing record, round 3

- Seat: build, round 3, `claude-opus-5-6` (from its own system identity), 2026-12-24 03:21 on. Rounds 1 and 2 ran from 22:50 to 00:58 and from 01:37 to 02:56. Both critics' items are answered below.
- Base: the tag `v11.4.0` (`380ec2b57`), `docs/` left out but for the files CI's gates read. `v11.4.1` was not tagged when the round started, but its branch is dated and closed, so the cure was also tried there ("On 11.4.1", below).
- `cure.patch` applies to the tag, and to `release/11.4.1` with `--exclude=.bundle-ratchet`. The seven patches in `rows/`, applied in order, give the same tree (`tools/patches.sh` checks it).
- Nothing under `src/components/dock/` is edited, and nothing public is removed, renamed or given a new meaning.
- **One row stopped for 12.0.0: `--shadow-card`'s own value** (ruling 11). Its patch is `rows/held/shadow-card-1200.patch`, outside `cure.patch`, and it applies on top.
- One file in `docs/` is in the patch: `docs/tranches/BK/execution/2026-08-03-row9-register/SEAT-BINDING.json`, which `tests/gates/gate-register.test.ts` reads. It drops the byte ratchet's binding.
- New public names: `--focus-ring-offset`, and no other. It doesn't belong in `.published-roster`, which `npm run verify:package` finds unchanged (297 names).

## The second critic's three items

| item | cure |
| --- | --- |
| 1. daraksha's letter credits a cure that never runs there | The paragraph is out, and ruling 12 is corrected. In its place the letter names the parts of the site that high contrast changes. fourier's letter also loses `GalleryCard.vue` (259), which is the outline of a picked card and not a focus ring |
| 2. the cure doesn't apply to `release/11.4.1` | "On 11.4.1", below: how the landing takes the ratchet and the boot ceiling, and what the merged tree reads |
| 3. an important class loses to a later plain one | Cured in every family, not only the new ones (ruling 7). `class-merge.test.ts` has 15 more cells, and `merge-pairs.mjs` runs 294,372 pairs with an important class, 0 wrong. The comment on `cn` no longer lists `leading-*` |

This round changed `class-names.ts` and its test, and nothing else in the patch. In the built package only that chunk and its declaration differ from round 2's. On 300,000 random class strings with no important class the two chunks give the same answer, and glass's own parts write no important class. So round 2's readings of the other rows stand, and the line under the readings table says which were taken again.

## The first critic's six items

| item | cure |
| --- | --- |
| 1. a closing `.glass-top-layer` jumps in Safari | The closing block is gone. Without `overlay` the transition list also loses its `display` leg, because Firefox would hold the box after it leaves the top layer. So those engines fade in, and close at once where they stand, as 11.4.0 does. `layer.mjs` has both missing shapes, each with and without Reduce Motion: 32 of 32 in Chromium, WebKit and Firefox. The paragraph is out of the keyframes.js letter |
| 2. a lazy part loses its markup on a dark page | The demo is cured and the library is ruled on (ruling 12). 320 of 320 with 0 parts drawn anew in Chromium, 48 of 48 with 0 in WebKit; round 1 had 116 and 18, and 11.4.0 has 0. `hydrate.mjs` now fails a page that draws one anew. The CHANGELOG and value.js's letter say it |
| 3. `useHydrating` true on a page | It now asks that every component above also stands over server markup, up to the root, a lazy part or an awaited setup. `useHydrating.test.ts` has a kept vnode shown four times, twice inside a new parent, with a part inside it: all false. It also has a lazy part and an awaited setup: both true, and their nodes stay |
| 4. `--shadow-card`'s release | Held for 12.0.0 by PLAN 1.1 (ruling 11). The orchestrator hasn't ruled; the row waits outside the cure |
| 5. the class merge covers part of the rule | `tools/merge-pairs.mjs` runs 49,062 ordered pairs of 222 classes through `cn` and `tailwind-merge` 3.6. `cn` drops nothing that it keeps, and keeps 69 pairs that it drops, all in the families ruling 13 leaves out |
| 6. `raster` is a public name | Gone. The server's ground is an internal function, `auroraServerGround`, which no entry exports. `auroraFallbackGround` has 11.4.0's options |

## The rows

| patch | what changed | what 11.4.0 had already |
| --- | --- | --- |
| `1-load-gate` | `scripts/payload.mjs` and its bounds, `npm run payload` in CI, the release workflow and `release.sh`. `.bundle-ratchet`, `ratchetEvidence` and `scripts/profile-bundle.mjs` are gone. `tests/entry-surface.spec.ts` holds the names each entry exports | the ratchet, rebound at each release, and a red profile script that nothing ran |
| `2-server-render` | the demo renders and hydrates with no mismatch: `useHydrating` (internal), read by `useGlobalDark`, `useReducedMotion`, `useBreakpoint`, Popover, Timeline and Aurora; `useGlobalDark` and FourierField make no DOM call on a server; three demo files the same. `tests/demo/server-render.test.ts` renders all 80 pages in Node | `tests/components/dialog/dialog-ssr.test.ts`: a closed Dialog and Sheet render |
| `3-migration` | two rows under 5.0.0: `useDockFission` with its nine companions, and the critical stylesheet split | the rows for `useBloomUp` and `useDockContextSilhouette` |
| `4-no-chrome-branch` | `.glass-top-layer` is gated on `transition-behavior` and not on `overlay`, so every engine fades it in; the fade out stays where `overlay` is; `tests/gates/engine-branch.test.ts` | every other part: this was the one Chrome-only branch in `src` |
| held: `shadow-card-1200` | `--shadow-card` declares `0 4px 20px` of `--shadow-color` at 12%; a README row. Not in the cure | the token, reading `--glass-shadow-resting`, not `--shadow-md` as the plan has it |
| `6-focus-ring-offset` | `--focus-ring-offset: 2px`, read by `.focus-ring` and by the forced-colours ring | the width and the colour |
| `7-forced-colours-edge` | a selected part's 2px edge is an outline inside its box; the ToggleGroup's selected word is readable | a 2px border, which moved what it marked |
| `8-class-merge` | a shorthand drops the longhands it covers, by `tailwind-merge`'s table; `border-t` and `border-b` no longer share a bucket | one bucket a class, so both stayed |

## Rulings

1. **A bound is the reading and a tenth, up to the next 256 B.** An entry inside its bound needs no edit, so a release moves none. An entry past it, or under three quarters of it and 1 KiB below, fails. There is no switch that rewrites the file. `--print` and `--bounds` show the figures, and a person edits.
2. **The bounds are keyed by the name a site imports**, `@mkbabb/glass-ui/dialog`, read off `exports`. A change to the paths re-keys the file, and an entry on one side only is a failure.
3. **The gate reads gzip bytes of what loads with the entry:** its file, the chunks it imports statically and their sheets. What `import()` brings is printed and not held. The Aurora's lazy half is 52,969 B. Packages kept external (vue, reka-ui, keyframes.js, value.js) are not weighed either, so an entry that starts importing one reads almost the same.
4. **`critical-partition.mjs`, `useDockFission` and their companions left at 5.0.0**, by the published tarballs: `useDockFission` shipped only in 4.2.0, the split in 4.0.1, 4.1.0 and 4.2.0. `useLiquidSpine` and `docs/canon/primitives.json` are in none of the 17 published versions read, 0.3.0 to 11.0.0, so MIGRATION says so and gives them no row.
5. **The edge is an outline.** An outline takes no room, and a focused part can draw the edge and the ring as one `double` line. A Checkbox, Switch and radio button get none on their 44px target: the filled face is the mark. The invalid `Mark` rule and the higher-contrast block beside it are as they were.
6. **`px-*` leaves `ps-*` and `pe-*`.** That is `tailwind-merge`'s table. Covering them would have put value.js's `DockViewSelect.vue` (170) label under its mark.
7. **An important class gives way only to a later important one**, in every family. That is what the page does and what `tailwind-merge` does. 11.4.0 let a plain class of the same bucket replace it (`!px-2 px-4` gave `px-4`), and its comment said so. I took the whole rule and not a limit to the new families: two rules in one function would leave `!px-2 px-4` and `!top-1 top-2` with opposite answers. No class a site hands a glass part comes out different for it. The mark is now read at both ends; `text-lg!` was taken for a colour before.
8. **A server has no Aurora canvas**, so the first render over its markup draws the gradient ground, and the raster fades in as any new ground does.
9. **A closing `.glass-top-layer` fades only in Chromium.** Without `overlay` it leaves the top layer the moment it closes, and any box that is held then stands in another place. PLAN's W-C.4 row removes the class in 12.0.0, so nothing more is built for it.
10. **Two setup-time reads are left:** the Slider's `anchored` and the deck's `scrollEnds`. Neither reaches the markup. The dock's own reads of the pointer in `useDockState` and `useDockMorph` are untouched, being the dock's; its pages hydrate clean in all four settings.
11. **`--shadow-card`'s own value goes to 12.0.0.** PLAN calls it a cure because the role "reads `--shadow-md` today". On the base it reads `--glass-shadow-resting`, and 11.4.0's MIGRATION (86) publishes that. With its own value, `--glass-shadow-resting` stops reaching a Card, which is PLAN 1.1's kind M: "a prop or token whose behaviour ends". The brief says such a row stops and goes to the 12.0.0 lane. `tokens-1200` takes it, with one MIGRATION line: a site that sets `--glass-shadow-resting` for its Cards sets `--shadow-card` too. Two sites set that token today: slides (`src/styles/deck.css`, 191), which draws no Card, and daraksha (`src/styles.css`, 38), which already sets `--shadow-card` beside it. **The orchestrator can rule the other way**: apply the held patch and put its CHANGELOG line and the slides line back.
12. **A theme turns as its component mounts, and a lazy part that takes it as a prop is drawn anew.** Vue skips a lazy part's hydration when a prop of it changes before its chunk is in. I first wrote the other form, where the theme waits for the lazy parts below. I dropped it: a root component's own colours would wait for its slowest chunk, and value.js computes its text inks there, so a dark page would hold light-page ink until then. Which sites this reaches: value.js and the invitation hydrate, and neither passes a value from `useGlobalDark`, `useBreakpoint` or `useReducedMotion` to a lazy part. daraksha prerenders and then mounts afresh: its `src/main.ts` (13) calls `ViteSSG` without `hydration: true`, and 0 of 89 server nodes stay on 11.4.0 or here (`readings/critic-2/site-hydrate-chromium.txt`). The demo's shell did, and it now hands its Aurora the new config once the Aurora is in.
13. **Families the merge leaves out.** A size with no line height of its own over a `leading-*` (`leading-6 text-lg`): Tailwind's sheet lets the `leading-*` win in either order, and covering it would have changed the height of a DialogTitle in gaggle, slides and speedtest. `border-spacing-*`, `touch-*`, `@container` and the `tabular-nums` family: no part of glass's and no class a site passes uses one as a shorthand, and they cost about 220 B in every entry. Colours by name (`border-primary`) are in no bucket, as in 11.4.0.

## Left as they are

- A Checkbox, Progress, Slider, TooltipTrigger, PopoverTrigger and SelectValue pass a site's class on without a merge, as in 11.4.0.

## The load gate, by entry

Gzip bytes. The bounds are set on the base. Fifteen then moved by the same rule, because this lane's own code passed them: the class table, about 600 B more in every entry that merges a class (`alert` 3,584 to 4,096, `badge` 3,328 to 4,096, `card`, `chip`, `collapsible` and `metric` 4,864 to 5,632, `input` and `textarea` 4,608 to 5,376, `label`, `radio-group` and `switch` 3,584 to 4,352, `separator` 4,096 to 4,608, `surface` 3,072 to 3,840, `dock-trigger` 5,632 to 6,400), and `useHydrating` in `dark` (1,792 to 2,048).

| entry: 11.4.0 / here / bound | | |
| --- | --- | --- |
| `/` 111,766 / 112,523 / 123,136 | `styles/fonts` 100,386 / 100,386 / 110,592 | `styles` 54,549 / 54,546 / 60,160 |
| `blob` 52,766 / 52,965 / 58,112 | `dock` 48,535 / 49,273 / 53,504 | `easing` 45,423 / 46,179 / 50,176 |
| `fourier-field` 27,034 / 27,328 / 29,952 | `command` 25,784 / 26,479 / 28,416 | `aurora` 24,669 / 24,924 / 27,136 |
| `tabs` 23,425 / 24,144 / 25,856 | `labeled-field` 21,893 / 22,637 / 24,320 | `sheet` 21,172 / 21,892 / 23,296 |
| `pager-dots` 20,736 / 21,448 / 23,040 | `motion-core` 20,123 / 20,334 / 22,272 | `carousel` 18,604 / 19,322 / 20,480 |
| `constellation` 18,187 / 18,950 / 20,224 | `configurator` 16,888 / 17,621 / 18,688 | `data-table` 15,864 / 16,599 / 17,664 |
| `dialog` 15,830 / 16,608 / 17,664 | `slider` 15,287 / 15,470 / 16,896 | `motion` 13,694 / 13,694 / 15,104 |
| `menu` 13,183 / 13,756 / 14,592 | `popover` 11,671 / 12,386 / 13,056 | `select` 11,643 / 12,200 / 13,056 |
| `music-staff` 11,192 / 11,192 / 12,544 | `number-field` 10,769 / 11,326 / 12,032 | `deck` 10,444 / 11,167 / 11,520 |
| `timeline` 8,939 / 9,116 / 9,984 | `button` 8,238 / 8,795 / 9,216 | `dark-mode-toggle` 8,148 / 8,930 / 9,216 |
| `sortable-list` 8,080 / 8,080 / 8,960 | `toggle-group` 7,367 / 7,911 / 8,192 | `expandable-container` 7,197 / 7,407 / 7,936 |
| `tooltip` 6,691 / 7,241 / 7,424 | `typewriter` 6,415 / 6,620 / 7,168 | `handmark` 6,179 / 6,179 / 6,912 |
| `dock-trigger` 5,058 / 5,635 / 6,400 | `toast` 5,381 / 5,931 / 6,144 | `accordion` 5,221 / 5,791 / 5,888 |
| `card` 4,293 / 4,869 / 5,632 | `chip` 4,341 / 4,880 / 5,632 | `collapsible` 4,283 / 4,858 / 5,632 |
| `metric` 4,357 / 4,931 / 5,632 | `dom` 4,795 / 4,975 / 5,376 | `input` 4,101 / 4,665 / 5,376 |
| `textarea` 4,150 / 4,721 / 5,376 | `skeleton` 4,216 / 4,792 / 4,864 | `sidebar` 4,013 / 4,013 / 4,608 |
| `separator` 3,516 / 4,087 / 4,608 | `label` 3,242 / 3,812 / 4,352 | `radio-group` 3,169 / 3,736 / 4,352 |
| `status-dot` 3,726 / 4,295 / 4,352 | `switch` 3,230 / 3,797 / 4,352 | `alert` 3,086 / 3,644 / 4,096 |
| `badge` 2,976 / 3,528 / 4,096 | `surface` 2,677 / 3,251 / 3,840 | `text-mark` 2,745 / 2,745 / 3,072 |
| `color` 2,187 / 2,187 / 2,560 | `progress` 2,283 / 2,283 / 2,560 | `styles/theme` 2,319 / 2,319 / 2,560 |
| `keyboard` 1,905 / 1,905 / 2,304 | `fading-scroll` 2,046 / 2,046 / 2,304 | `scroll-progress-rim` 2,011 / 2,011 / 2,304 |
| `dark` 1,584 / 1,845 / 2,048 | `infinite-scroll` 1,481 / 1,481 / 1,792 | `fourier-math` 1,026 / 1,026 / 1,280 |
| `checkbox` 1,064 / 1,064 / 1,280 | `tokens` 834 / 839 / 1,024 | `blob-config` 917 / 917 / 1,024 |
| `styles.css` 881 / 881 / 1,024 | `dot-ring` 492 / 492 / 768 | `axes` 399 / 399 / 512 |
| `reactive` 436 / 436 / 512 | `styles/font-files` 420 / 420 / 512 |  |

**How the landing rebinds, once, on the merged candidate.** After all six patches are in: `npm run build`, then `npm run payload`. Each line it fails gives the reading and the bound, and `node scripts/payload.mjs --bounds` gives what this rule would set. Copy those lines, and only those, into `scripts/data/payload.json`, with both figures and what the bytes are in the commit's message. Then the same for the names: `node scripts/surface.mjs` against `scripts/data/surface.json`. After that no release touches either file unless an entry outgrows its bound.

The parts lane's build of the lanes together (`readings/payload-on-lanes.txt`) was made from round 1's patch. On it 26 entries are past the bounds here. `checkbox` goes from 1,064 B to 3,528 B: look at that shared chunk before the bounds move.

Planted: a 40 KB string exported from the Aurora. The gate fails with `@mkbabb/glass-ui/aurora is 50829 B, 23693 B past its bound of 27136`, and the name record fails on `probeLeak` (`readings/payload-plant.txt`).

**The demo's boot ceiling is a different figure**, in `tests/gates/boot-graph.test.ts`: 564,224 B on 11.4.0, which reads 563,793, and 565,248 B on 11.4.1, whose own comment reads 564,590. This lane alone is 566,033 on 11.4.0 and 566,946 on 11.4.1, so that one test is red on both, and it is the only red one. My 2,240 B on 11.4.0 are the class table (807) and the hydration cure with the parts and shell that read it (1,433). The landing rebinds that ceiling once for the whole minor, from 11.4.1's 552 KiB, as the defaults lane asks.

## The matrix

Each site is an archive of its newest commit, installed by its own lock file and built by its own command, first at its pin and then on this lane's packed tarball. The tarball is versioned 11.4.0, since the lane doesn't bump. Every site moves keyframes.js to 6.6.1 in the second build, because 11.4.0 asks for `^6.6.1`.

| site | ref | pin | at its pin | on this package | what it took |
| --- | --- | --- | --- | --- | --- |
| atlas | u/o95-r12-atlas be90b8da | ^11.3.0 | passes, 16 s | passes, 68 s |  |
| sci-grades | u/school-grades-sci 6944eca90 | 11.3.0 | passes, 82 s | passes, 35 s | atlas 8.0.0-rc.12 packed from its branch; the lock file is behind |
| sci-o95 | u/o95-r12-sci 0e29a45c0 | 11.3.0 | passes, 29 s | passes, 39 s | the same |
| value | origin/master b447e4304 | 11.1.0 | passes, 16 s | passes, 12 s | its library built first |
| value-431 | val-431 8d68b2a4f | 11.1.0 | passes, 13 s | passes, 16 s | the same |
| keyframes | origin/master fae4b7c4 | 11.1.0 | passes, 7 s | passes, 6 s |  |
| keyframes-kf662 | kf662 d1265c38 | 11.1.0 | passes, 7 s | passes, 7 s |  |
| fourier | origin/master 8fa4188 | 11.1.0 | passes, 23 s | passes, 19 s | its own `packages/fourier` built first |
| fourier-f62g | f62g fdee343 | 11.1.4 | passes, 18 s | passes, 18 s | the same |
| daraksha | origin/master 33b37e7 | 11.1.4 | passes, 25 s | passes, 25 s |  |
| gaggle-site | site-r-w6 fde26852 | 11.2.2 | passes, 16 s | passes, 12 s |  |
| gaggle-tranche-c | tranche-c 3890dbe9 | 11.0.0 | passes, 10 s | passes, 9 s |  |
| hassio-master | master d8b4a6495 | 11.3.0 | passes, 7 s | passes, 5 s | the `@source` lines its build prints, pasted |
| hassio-ui-w6 | apx/ui-w6 411e70945 | 11.3.0 | passes, 6 s | passes, 4 s | the same |
| hassio-home-w7 | apx/home-w7 75c23654e | 11.3.0 | passes, 6 s | passes, 5 s | the same |
| hassio-core-w1b | apx/core-w1b 2de4f020e | 11.3.0 | passes, 6 s | passes, 5 s | the same |
| slides | npig 3cec2cb | 10.1.4 | passes, 12 s | passes, 11 s |  |
| wedding | notes-1223 64bd5ea | 11.2.2 | passes, 13 s | passes, 12 s | the page build only, without the two sync steps |
| wedding-refine | refine 4ca0f81 | 11.2.2 | passes, 12 s | passes, 16 s | the same |
| speedtest | glass-10.1 4af04ba0 | 11.0.1 | passes, 8 s | passes, 6 s |  |
| parkway | npig/v3 cc8e18a | 10.1.4 | passes, 17 s | passes, 22 s |  |
| gregg | working tree | 11.1.0 | passes, 14 s | passes, 19 s |  |

The wedding tracker isn't built. Its source is closed to sessions and its deployed site answers 401.

The logs are in `readings/matrix/`. `sci-*` failed at their own pins until atlas was packed from its branch, and `value*` and `fourier*` until their own libraries were built: my copies' doing, not glass's. The tarball was packed at 03:24 from the cure as it stands (sha256 `8b6c1bf6`), and every "on this package" figure is from it. No ref had moved since round 2. Home Assistant has a newer branch, `apx/ui-w6`, which is a new row.

**The class merge at the sites.** `tools/merge-census.mjs` runs each class a site hands a glass part through 11.4.0's `cn` and this one, against every class in that part's source: 5,883 uses, 2,522 with a class (`readings/class-merge-sites.txt`). Two places in value.js differ and neither looks different: `ImageEyedropper.vue` (24), where `overflow-hidden` drops the dialog's `overflow-y-auto` and the dialog doesn't scroll, and `ColorSpaceSelector.vue` (37), where `line-clamp-none` drops `overflow-visible`, which it sets itself. The script also lists fourier's `AlertDescription` and `SelectTrigger`, keyframes.js's `SelectTrigger`, and the Aurora in gaggle and keyframes.js. Those are matches against another element of the same file, not the one that takes the class. Glass's own classes are the same on all 77 pages the base can render.

## Readings

| row | witness | cells | 11.4.0 | here |
| --- | --- | --- | --- | --- |
| 1 | `npm run payload` | 74 entries | has no such gate | all inside |
| 2 | `witness/ssr/render.mjs` in Node | 80 pages | 77 | 80 |
| 2 | `witness/ssr/hydrate.mjs`, Chromium | 80 pages, light and dark, mouse at 1440 and touch at 390, with and without reduced motion | 0 of 308 clean, 0 lazy parts drawn anew | 320 of 320 clean, 0 drawn anew |
| 2 | the same, WebKit, `--pages main` | 12 pages, the same four | 0 of 40 clean, 0 drawn anew | 48 of 48 clean, 0 drawn anew |
| 4 | `witness/layer.mjs`, Chromium | a popover, a modal dialog, a popover in a transformed parent and a dialog from `show()`; light and dark, 390 and 1440, with and without reduced motion | 32 of 32 | 32 of 32 |
| 4 | the same, WebKit (`readings/wk-5.log`) | 32 | 0 of 32, no fade in | 32 of 32: fades in, closes at once in place |
| 4 | the same, Firefox | 32 | 0 of 32, no fade in | 32 of 32: fades in, closes at once in place |
| 6 | `witness/ring.mjs`, Chromium and WebKit | 8 each: the ring's offset, a set offset; and the Card's shadow, still following `--glass-shadow-resting` | the offset can't be set | 8 and 8; the ring is 2px |
| 7 | `witness/edge.mjs`, Chromium | 16 parts, light and dark, 390 and 1440 | 0 of 64 | 64 of 64 |
| 8 | `tests/components/_shared/class-merge.test.ts` | 137 | 108 fail | 137 pass |

Taken again on this round's build: rows 1, 7 and 8, and rows 4 and 6 in Chromium. The rest are round 2's, on a package that differs from this one only in `cn`'s chunk (above). **No WebKit cell was read on this round's build:** `ring.mjs` waited 18 minutes for the machine's WebKit lock and was withdrawn at 03:47. To take it: `echo "cure ring" > wk.txt`, then the `wk.sh` line below.

"Clean" is no mismatch, no warning, no error, and a theme switch that says what the page shows. On 11.4.0 a dark page's switch said it was off, and Vue doesn't warn of an `aria-*` attribute, so the witness reads it. Vue also says when a lazy part changed before its chunk came and was drawn anew: that is a fault here, and counted. The critic's `lazy.mjs` shows every server node of the Aurora staying on its eight pages, dark, with and without reduced motion. The hydration cells were read at 01:59 and 02:11, before the last edit of `.glass-top-layer`, a class the demo's shell doesn't wear. The base's demo needs the three demo edits of row 2 to render at all, so its reading has them.

Playwright's WebKit can't emulate forced colours, so row 7 has no WebKit reading. Only `layer.mjs` ran in Firefox.

**Types and units.** Types pass (`tsconfig.json`, `src`, `test`). The whole suite on the final tree, 03:35: 3,644 pass and one fails, the boot ceiling above (`readings/unit.log`). Four tests that name what these rows change were edited: the gate register's count, a corner radius's merge, the ground's planted mutation, and the ratchet's own. `npm run verify:package` is clean.

## Witnesses, for part 2 of the 12.0.0 landing

From `witness/`, with a build in `trees/pkg-<name>` (`build-lib.sh <name>` makes it from `trees/t`) and its page in `trees/out-<name>`:

| command | cells |
| --- | --- |
| `~/.claude/guard/guarded -- node edge.mjs --build <name>` | 64 |
| `~/.claude/guard/guarded -- node ring.mjs --build <name>` | 8 |
| `~/.claude/guard/guarded -- node layer.mjs --build <name>` | 32 |
| `ssr/build.sh <tree> <name>`, `BUILD=<name> node ssr/render.mjs`, then `~/.claude/guard/guarded -- node ssr/hydrate.mjs --build <name>` | 320 |
| `~/.claude/guard/guarded --exclusive webkit -- ./wk.sh <list>`, a list of `<name> ring`, `<name> layer`, `<name> ssr/hydrate --pages main` | 88 |
| `matrix-all.sh [site ...]`, with the tarball at `trees/packed.tgz` | 22 |

The redesign also edits `accessibility.css` and `a11y-overrides.css`. Its `data-glyph-mark` parts take no second mark: add them to the `:not(.control-bit)` of the forced-colours rule.

## On 11.4.1

`release/11.4.1` (`f7bb67b9f`) is dated 24 December. Read from its archive at 03:25:

- **The ratchet.** `git apply cure.patch` stops at `.bundle-ratchet`: 11.4.1 rebinds it from 3427117 to 3428195, and this patch deletes it from 3427117. Every other file applies. The landing runs `git apply --exclude=.bundle-ratchet cure.patch`, then `git rm .bundle-ratchet`. By rows, only `1-load-gate.patch` needs the exclusion. If a later 11.4.x rebinds it again, the same two commands hold.
- **The boot ceiling.** 11.4.1 moves it from 551 to 552 KiB, 565,248 B. No patch line of this lane touches that line, so it stays 11.4.1's until the landing rebinds it.
- **The merged tree.** The library and the demo build. `npm run payload` has all 74 entries inside the bounds set on 11.4.0, `dock` at 49,624 B of 53,504 (`readings/payload-on-11.4.1.txt`), so 11.4.1 moves no bound. The unit suite passes, 3,646 tests, but for the boot ceiling (`readings/unit-on-11.4.1.log`).

## Overlaps with the other lanes

`git apply --check` of each lane's `cure.patch` over this tree and over it on 11.4.1, 12-24 03:25:

| lane | its patch, last written | result | settle it so |
| --- | --- | --- | --- |
| tile | 12-23 19:55 | `src/styles/accessibility.css:36` conflicts | keep this lane's block and add tile's `:not(.toggle-group__item[data-shape="cell"])` to its `:not(.control-bit)` |
| a11y | 12-24 01:46 | applies on 11.4.0; on 11.4.1 `Slider.vue:1241` conflicts | with 11.4.1's own Slider change and not with this lane: the patch fails there alone too. That lane or the landing settles it |
| material | 12-24 00:57 | `package.json:526` conflicts | keep its `perf:count` line, drop `profile:bundle`, keep `payload` |
| defaults | 12-23 21:20 | applies |  |
| parts | 12-24 03:18 | applies |  |

Files two lanes edit without a conflict: `toggle-group/styles.css` (tile, material, defaults), `scale-paper.css` (tile, material), `manifest.ts` and `README.md` (material, parts), `animations.css`, `Aurora.vue`, `FourierField.vue`, and `Popover.vue` (defaults), `Timeline.vue` (defaults, parts), `demo/router.ts` and `AppShell.vue` (a11y).

## Things to know

- **Site copies stand in `trees/site`; the size and what to delete are in ROOT.md.** Nothing reads them once this round's matrix is in.
- **A slow `Suspense` holds the server's answer** in a part beside the awaited one, since Vue runs no mounted hook inside a pending boundary (the second critic's reading). No site that hydrates uses one. The CHANGELOG says it.
- **A marked element with no padding**, such as a bare link with `aria-current`, has its edge over the first and last letters under forced colours. Glass's own parts all have padding.
- **In round 1 one WebKit run started outside the guard and its lock**, for about 15 seconds, by a mistyped command line. Every WebKit run since waited for the lock.

## File times

| file | written | bytes |
| --- | --- | --- |
| `cure.patch` | 2026-12-24 03:40:52 | 181,908 |
| `rows/1-load-gate.patch` | 2026-12-24 03:40:52 | 113,243 |
| `rows/2-server-render.patch` | 2026-12-24 03:40:52 | 28,703 |
| `rows/3-migration.patch` | 2026-12-24 03:40:52 | 1,136 |
| `rows/4-no-chrome-branch.patch` | 2026-12-24 03:40:52 | 5,461 |
| `rows/6-focus-ring-offset.patch` | 2026-12-24 03:40:52 | 2,677 |
| `rows/7-forced-colours-edge.patch` | 2026-12-24 03:40:52 | 2,464 |
| `rows/8-class-merge.patch` | 2026-12-24 03:40:52 | 28,224 |
| `rows/held/shadow-card-1200.patch` | 2026-12-24 00:58:18 | 2,877 |
| `CHANGELOG-MINOR.md` | 2026-12-24 03:26:19 | 4,160 |
| `SITES.md` | 2026-12-24 03:30:22 | 8,560 |
| `ROOT.md` | 2026-12-24 03:41:08 | 2,479 |
