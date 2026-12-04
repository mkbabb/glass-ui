# The capsule slot: build, round 3

Build seat, round 3, 2026-12-04, 13:15 to 14:32 EST (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). Row M-26. The design is `DESIGN.md` and `mock.html` beside this file, with the orchestrator's calls of 09:07. This round cures the one blocking item of round 2's critique (`critique.md`, "Round 2"): the advice to hosts on styling `.dock-plate`, in SITES.md, the README hunk and ROOT.md. It also takes the critique's notes. This file covers the build, each reading and what was not run. `LANDING.md` has the patch and what it stacks with; `SITES.md` has the notes for the invitation and the tracker. Round 2's records, patch and tools are in `r2/`, unchanged, and round 1's are in `r1/`.

## The base

- `release/11.2.0` at `b172fbfed` (rc.4), read with `git -C ~/Programming/.glass-release-1120` at the start of the round (13:15) and again at its end (14:31). It has not moved since round 2.
- GM-12 is `design/dock-rail/rows/GM-12.patch` at `5d289cf5…`, the same bytes as that lane's `cure.patch`, at the start and at the end. It has not moved since round 2 either.
- **The tree** (`tools/tree.sh`): `trees/r3`, a `git archive` of `b172fbfed` with docs/ left out, made its own git root, with node_modules a link to the main checkout's. It holds the archive (`021ed79`) and GM-12 (`0175282`). Round 2's `M-26.patch` was applied in its working tree, and its src, tests and demo were then byte-identical to round 2's build tree, `trees/cut12` (`diff -rq`). The README edit below followed.
- **The tree without the patch**: round 2's `trees/base12`, the archive (`6a5f3d1`) and GM-12 (`8a96826`), clean against that commit in src, tests and demo. This round rebuilt only its witness page, for the `veil` cell.
- `rows/M-26.patch` is `trees/r3`'s working tree against `0175282`, with the witness page and its build output left out (`tools/cut.sh`, a scratch index). It applies on `0175282` and not on `021ed79` (`tools/stack.sh`).

## The cures

1. **A host border on `.dock-plate` beat the seam's fade.**
   - **Root.** Round 2's records told the invitation, and every host through the README, to put its border on `.dock-plate`. `capsule.css` draws the two seam edges in the components layer: `border-inline-end-color` on the dock's plate and `border-inline-start-color` on the capsule's, each the plate's edge ink with its alpha times the seam factor. A host's `border` on the same element, from Tailwind's utilities layer or unlayered, comes later in the cascade and wins whatever its specificity, so the seam edges painted at the host's full colour from an expand's first frame.
   - The dock already takes a host's edge colour and width through its own tokens. dock.css composes the edge from `--dock-plate-expanded-border` and `--dock-plate-collapsed-border`, at `--dock-plate-border-width` (shell.css), and `capsule.css` derives the seam's ink from that composed colour, so an edge given there follows the neck. The README named none of the three; only dock.css's comment did.
   - **Cure.** The records route the border through those tokens.
     - **The README hunk.** The first bullet now says a background or a backdrop filter a host writes on `.dock-plate` paints both bodies. A new bullet names the three tokens as the way to colour and size the edge on `.glass-dock`, and says a `border` or `border-color` on `.dock-plate` overrides the seam's fade, from an expand's first frame to a fold's last.
     - **SITES.md, the invitation's step 3.** The border comes off `.glass-dock`: its colour goes to the two edge tokens and its width to `--dock-plate-border-width: 1px`, all on `.glass-dock`. A line says a `border` or `border-color` on `.dock-plate` wins over the dock's edge.
     - **SITES.md, the rest of step 3, which departs from the critique's wording.** The critique's cure kept the invitation's background colour and backdrop filter, moved to `.dock-plate`. This round's step deletes them instead (the `sitelook` reading below):
       - The invitation runs `backdrop-mode="static"`, and its `--card` is its `--plate`, so the dock paints an opaque plate with the veil over it, and that plate covers the root's background and backdrop filter today. With them and without them the plate reads the same: 228.9 by day and 22.6 by night, the spread 0.4 to 0.5.
       - Moved onto `.dock-plate`, they replace the opaque card with the translucent plate colour and a lens, and the plate reads 221.7 to 222.9 by day and 28.3 to 29.5 by night. It is see-through, which the invitation's dock is not today.
       - They also brought a one-frame flare to the seam crease, at 1440 in dark: the `tokens` host in the `site` cell, below.
       - Left on `.glass-dock` with the capsule, they paint the gap: it reads flat, 242.5 at a spread of 0 by day and 32.1 by night, where the page shows its stripes (spread 21 to 24) when they are gone.
     - **ROOT.md.** This file gives no such advice.
   - **Not taken.** Making the seam's ink win over a host border, with `!important` in the components layer. The seam would then take the dock's ink while the other edges took the host's, two colours on one body at rest. The tokens are already how a host colours the dock's edge.
   - **Reading.** The `site` and `sitelook` cells, below.
2. **The per-body shadow.**
   - **Root.** Round 2's README and ROOT.md told a host that wanted a shadow under each body to put it on `.dock-plate`.
     - Under reduced motion beside a capsule, the fade sets both live plates to opacity 0, and gives every copy but the two cast copies `box-shadow: none` (`copy()`). Such a shadow is gone for the whole fade and back in one frame at its end.
     - It also never paints under a body at rest, the reading below shows. The plate's own extent `clip-path` (dock.css:93, read from the code) holds what the plate paints to its box. It shows only across the gap.
     - The design's call is one cast, from the root.
   - **Cure.** The line is gone from the README. The bullet now says the root casts one shadow for the pair, so a host's `box-shadow` goes on `.glass-dock`, which is where the cast copies read it. ROOT.md no longer offers it. The fade is unchanged.
   - **Reading.** The `site` cell's `plateshadow` host, below.

**The critique's notes.**

1. **SITES.md, the tracker's step 4,** now says `collapse="open"` still folds the dock by itself about six seconds after the pointer and focus leave it, the first of the two reasons the tracker's own comment gives for `:collapse="false"`. The slot cures only the second. The tracker writes no glass or border on its dock, so step 3's advice has no counterpart there.
2. **LANDING.md** notes the `.bundle-ratchet` rebind M-26 takes when it lands, after GM-12's, and lists `slider-press/cure.patch` among the patches that still apply with M-26 on.
3. **`#capsule` beside `#persistent-end`** is under "What does not hold", item 6: toggling the slot at run time remounts the end region.
4. **The unread items.** The live backdrop's lens at the join is under "Not run". A per-body host shadow under motion no longer arises, since the README no longer offers that shadow.
5. **The demo's end snippet** is left as written: the stage it shows holds the width, and the capsule holds still without it.
6. **The trees**: see "Not run".

## The build

`rows/M-26.patch`: 13 files, +1545 −49, 49 hunks. It is round 2's patch with the README's capsule bullets rewritten: the `diff` of the two patches is the README hunk's body, its header (`+100,40` to `+100,46`) and its `index` line. Every byte of script, style, test and demo is round 2's, and so is every hunk but that one. `r2/ROOT.md`, "The build", and `r1/ROOT.md` describe the code.

## Readings

This round's readings are in `readings/r3/`. Every browser run was headless and under `guarded`, and WebKit ran under `--exclusive webkit`. Each run used one browser and a new context per cell, and closed the page, the context and the browser in `finally`. No server ran: Playwright's router serves each tree's witness page from `<tree>/slim-dist`. Frames are read on the held page clock, one 16 ms step a frame, at a device scale of 1.

### The hosts

The `site` cell (`tools/probe.mjs`) puts a host's CSS on the witness page in an unlayered sheet, which comes after the library's components layer as Tailwind's utilities layer does. It uses the invitation's page shape: `backdrop-mode="static"`, with the dock held at the end of its row, so the seam stands at one x through both changes. The stand-ins for the invitation's tokens are its rule (a gilt at 55 % by day and 45 % by night), its `--plate`, and `--card` set to the plate. Every host but the control keeps the invitation's box shadow, and its dark twin, on `.glass-dock`.

| host | on `.dock-plate` | on `.glass-dock` |
| --- | --- | --- |
| `control` | nothing | nothing |
| `border` (round 2's step 3) | the border, the background colour, the backdrop filter | the shadow |
| `tokens` (the critique's cure) | the background colour, the backdrop filter | the edge tokens, the shadow |
| `dropped` (this round's step 3) | nothing | the edge tokens, the shadow |
| `plateshadow` (round 2's README line; reduced motion only) | `box-shadow: 0 8px 14px rgb(0 0 0 / 0.5)` | nothing |

### With motion (`site`, Chromium: `chromium-site.json`, `chromium-look.json`; WebKit: `webkit.json`)

390 and 1440, light and dark, a whole expand and a whole fold, 17 morphing frames each. On every morphing frame: each seam edge's alpha (the dock plate's trailing border, the capsule plate's leading one) against its plate's top edge × the neck. While the bodies still touch, and at the folded rest after a fold: a 12 px strip across the seam, read as its largest column change from the same strip at the folded rest.

| check | `control` | `border` | `tokens` | `dropped` |
| --- | --- | --- | --- | --- |
| seam edge's alpha against top edge × neck, worst over every frame (Chromium) | 0 | 0.54 by day, 0.44 by night | 0 | 0 |
| seam edge's alpha on the first frame, T 0.013, by day and by night (top edge's) | 0.0019 (0.08) | 0.55 and 0.45 (the same) | 0.013 and 0.010 (0.55 and 0.45) | 0.013 and 0.010 (0.55 and 0.45) |
| the strip on an expand's first frame, levels of 255 | 0.4 to 0.6 | 58 to 69 | 1.5 to 2.2 | 1.1 to 2.1 |
| the strip on a fold's last touching frame, then at the folded rest | 0.4 to 0.6, then 0 | 59 to 69, then 0 | 1.0 to 2.1, then 0 | 0.4 to 0.5, then 0 |
| WebKit: worst; first frame; the strip first; the strip at the fold's end | 0; 0.0019; 0.1 to 0.2; 0.1 to 0.2, then 0 to 0.1 | 0.54 and 0.44; 0.55 and 0.45; 58.6 to 67.8; 58.4 to 67.8, then 0 to 0.2 | 0; 0.013 and 0.010; 1.6 to 1.8; 0.2 to 0.4, then 0 to 0.2 | 0; 0.013 and 0.010; 1.9 to 2.0; 0.2, then 0 |

- **Round 2's advice (`border`)** paints the seam at the host's full alpha from the first frame of an expand to the last frame of a fold, a 1 px line 58 to 69 levels off the glass, which goes out in one frame at the settle. Through the dock's tokens (`tokens`, `dropped`) both seam edges are the top edge's alpha × the neck on every frame, so the line rises from 1 to 2 levels on the first frame.
- **A flare with `tokens` at 1440 in dark.** On one frame of each change (T 0.094 on the expand, T 0.032 on the fold), the strip's brightest column moves one pixel to the left and the strip reads brighter (19.5 levels) than on the frame after (`sitecols`, `chromium-veil.json`). It repeated exactly in a second pass. Neither `control` nor `dropped` shows it: the one thing `tokens` adds is the background colour and backdrop filter on both plates. This round's step 3 deletes them, so it was not taken further.
- **The strip's step within the neck window.** It is 0.37 to 0.42 of its travel in every host, the control included. The neck's window (T 0 to 0.45) spans four 16 ms frames on the held clock, and the neck itself steps 0.24 of its travel a frame there. Round 2's `phases` cell read the seam's corner on the page's own clock (0.225 of its travel at most in Chromium, 0.31 in WebKit; `r2/ROOT.md`).

### Under reduced motion (`site`, the same files)

The same hosts and `plateshadow`, an expand and a fold, each at rest and 14 steps. Every frame: the root's shadow, each copy's kind, strength, shadow and background, whether either body paints a shadow, and the means of the strip across the seam and of a band 2 px under the open dock plate.

| check, every cell (Chromium) | result |
| --- | --- |
| frames of fade | 9 |
| the cast's strength at the old outline plus at the new | 1 on every frame, its largest step 0.13 |
| a frame with two casts, or with none | none |
| the cast copies' shadow | the root's: the library's for `control` and `plateshadow`, the invitation's `0 6px 20px` for `border`, `tokens` and `dropped` |
| a glass or edge copy with a shadow | none |
| the glass and hold copies' background | the live plate's: the library's ink, the host's plate colour (`border`, `tokens`), or the opaque card (`dropped`) |
| the capsule's seats below their rest opacity | never (0.8, their rest) |
| WebKit | the same on every row |

- **`plateshadow`.** The plate paints its shadow at rest, no body paints it on any of the fade's 9 frames, and it is back on the frame after.
  - A band 2 px under the open dock plate reads the same as the control's on every frame (1440, light: 219.9 at rest folded, 210.1 open, in both), so the shadow does not paint under the body.
  - Across the gap the strip reads 4.5 levels darker at the open rest than the control's. It comes back there in one frame at the fade's end, a step of 4.9 levels.
- **The one-frame step in the strip by day** (0.42 to 0.73 of its travel at the change's first frame in every host, and 0.13 to 0.16 by night) is the static veil's, described next. It is not a host's.

### The static veil under reduced motion (`veil`, `chromium-veil.json`; WebKit `webkit.json`)

A finding outside this row's cures, and the one thing read this round that does not hold. The dock is held at the end; there is an expand and a fold on the held clock, each at rest and 14 steps. Each frame reads the mean of a band inside a body's plate, 3 px under its top edge and clear of its seats, at the box the body has open. The trees are `base12` (GM-12 alone) and `r3`, each with no capsule, and `r3` with one, in live and static backdrop mode.

| band, by day (1440) | live: largest step / travel | static: largest step / travel |
| --- | --- | --- |
| the dock's plate, no capsule, `base12` | 2.1 / 13.4 expand; 2.6 / 14.7 fold | 2.7 / 4.7 expand (frame 1); 9.0 / 11.0 fold (frame 1) |
| the dock's plate, no capsule, `r3` | the same values to the level | the same values to the level |
| the capsule's plate, `r3` | 1.7 / 7.9 expand; 1.9 / 8.1 fold | 9.5 / 9.5 expand and fold, both at frame 1 |
| WebKit, `base12`; `r3` with no capsule within 0.6 of a level of it in both modes; the capsule's plate | 2.2 / 13.3 expand; 2.1 / 13.3 fold; the capsule's 1.6 / 8.1 and 1.7 / 7.9 | 2.5 / 6.8 expand and 7.9 / 11.9 fold, both at frame 1; the capsule's 7.8 / 7.8 expand and 7.8 / 8.2 fold, both at frame 1 |

- **Why.** A static plate paints its veil as an image over `--card` (`linear-gradient(var(--glass-veil), …), var(--card)`, adaptive-legibility.css), and the veil's alpha is lerped on `--dock-expand-t`. GM-12's fade keeps a leaving copy's `background-color` and `backdrop-filter` inline (`paint.plate`), and its hold copy eases those two (`inkNow`). Neither carries `background-image`. Under reduced motion the scalar lands in one frame, so every glass and hold copy recomputes the veil from the new scalar on the change's first frame. The computed images read that: at rest the folded veil's alpha is 0.06; on the first frame every copy's is the open 0.10.
- **Size.** By day the open veil is about 9 levels darker on a light card. By night it is 1 to 2 levels, a dark ink on a dark card.
- **Whose.** The dock with no capsule steps the same on GM-12 alone as with M-26, so the step is GM-12's. The capsule inherits it. Its plate, held at the end, is held by one copy for the whole fade (round 2's cure for the dip at mid-fade). That copy eases the same two properties, so in static mode the capsule's band takes the whole change on the first frame.
- **Not cured here.** The cure belongs in GM-12's fade: its ink record and its copies keep the static veil (the leaving copy the veil it painted, the hold easing from that veil to the new one). That is the dock-rail lane's code, and its round is running. M-26's hold names the two properties it eases (`from.ink`, `to.ink`), so it takes the same addition, re-cut over GM-12's.
- **Who sees it.** The invitation runs the static mode, and Reduce Motion is the owner's own check. Round 2's `rm` cells and the critics' all ran in live mode, so no earlier reading met it.

### At rest: the invitation's look (`sitelook`, `chromium-look.json`; WebKit `webkit.json`)

390 and 1440, light and dark, with no capsule and with one, open and folded. Three hosts: `today` (the invitation's CSS as it stands: the border, the 999 px radius, the background colour, the backdrop filter and the shadow on `.glass-dock`), `tokens` and `dropped`. Each reads the dock plate's computed background, lens and edge, the root's box, a band in the dock plate clear of its seats, and, open with a capsule, the gap.

| reading (Chromium) | `today` | `tokens` | `dropped` |
| --- | --- | --- | --- |
| the open plate's band, by day / by night (mean, spread) | 228.9, 0.4 / 22.6, 0.5 | 221.7 to 222.9, 0.6 / 28.3 to 29.5, 0.6 to 0.7 | 228.9, 0.4 / 22.6, 0.5 |
| the plate's background and lens | the opaque card with the veil; no lens | the plate colour at 0.78 with the veil; `blur(16px) saturate(1.3)` | as `today` |
| the edges | the root's 1 px rule outside, the plate's own 8 % edge inside | the rule on the plate, 1 px | as `tokens` |
| the root's box | 58 px tall | 56 px tall | 56 px tall |
| the gap, open with a capsule (mean, spread), by day / by night | 242.5 to 244.5, 0 / 30.3 to 32.1, 0 to 0.1 | the page: 216.9 to 223.5, 23.4 to 23.8 / 52.6 to 58.5, 21.0 to 21.4 | as `tokens` |
| WebKit | the open band 229.0 / 22.4; root 58 px; the gap 242.1 to 243.6 by day, spread about 5 (the root's colour over stripes its captures do not blur) | the open band 222.3 to 223.1 / 29.0 to 29.6, spread 4.1 to 4.5 (the stripes through the see-through plate); root 56 px; the gap is the page, spread 21 to 24 | the open band 229.0 / 22.4; root 56 px; the gap is the page |

### Stacking and the hunks shared with GM-12

`readings/r3/stack.txt` and `readings/r3/shared.txt`, over `trees/r3`'s two commits. The list is round 2's with two changes: the sheet lane's `cure.patch` is now `5d200f87…`, and `slider-press/cure.patch` (`b83fefdf…`) is added. Both share no file with M-26 and apply with it on. The hunks that meet GM-12's lines are round 2's ten, all in `dockMorphMeasure.ts`; LANDING.md has the table.

### Unit suites

`vitest run --maxWorkers=2 tests/components/custom/dock/` on `trees/r3`, under `guarded` (`readings/r3/vitest-dock.txt`): 39 files, 348 passed, 1 expected fail, 1 skipped, exit 0. The folder holds the capsule's two files (`GlassDock.capsule.test.ts`, 13 tests; `dockMorphMeasure.capsule-fade.test.ts`, 4), GM-12's fade test and the lattice gate. The run reads the README-only change over round 2's bytes; round 2's whole-suite comparison and its falsifiers stand (`r2/ROOT.md`).

### Carried from round 2

Every reading in `r2/ROOT.md` was taken over the same script, style, test and demo bytes as this patch's, with only the README different. No test reads the dock's README (`rg` over `tests/`). Those readings stand: the dock with no capsule unchanged per frame (`ident`, both engines), the four phases, reduced motion in live mode, the presses, hovers and switch, the keys, the tracker's posture, the rims, the folded twin, the demo's stage, right to left and vertical, and the reversal.

## What does not hold

1. **The static veil under reduced motion** (above). GM-12's fade, inherited by the capsule's hold: by day, in static mode, a body's veil changes from the folded tier to the open one, or back, on the change's first frame. That is 9 to 9.5 levels, and on the capsule's held plate the whole change. It is not cured here; it goes to the dock-rail lane.

Carried, not read:

2. **Shapes other than the pill.** Mid-morph the dock plate's leading corners paint the rest corner × m along the axis; only the pill's are counter-scaled, as the dock without a capsule counter-scales only the pill's.
3. **`DockCrossfade` faces** in the run are not under the run's clip; a face that overflows the dock's plate mid-morph could show in the gap.
4. **A capsule first rendered after mount** is measured at the dock's next capture (a morph, or a resize the dock observes).
5. **The capsule's plate sits inside `.dock-controls`**, after the dock's plate in document order, with the root as its containing block; GM-12's `:scope > .dock-plate` still finds the dock's plate first.
6. **`#capsule` toggled at run time beside `#persistent-end`.** The end region is in a different `v-if` branch with the slot and without it (`GlassDock.vue`, the `v-else-if="$slots.capsule"` template), so a host that adds or removes `#capsule` after mount remounts the `#persistent-end` region, and a seat focused there loses focus. It adds to item 4.

## Not run

- **The whole suite and the types.** This round ran the dock's own tests (above). The script, style, test and demo bytes are round 2's, so its whole-suite run and `vue-tsc` on `cut12` stand (`r2/ROOT.md`, "Unit suites and types").
- **Round 2's browser cells** (`ident`, `phases`, `rm`, `press`, `keys`, `tracker`, `leave`, `pad`, `inflight`, `twin`, `stage`, `postures`, `cap`, `hold`, `rims`, `reverse`). Their readings were taken over the same script and style bytes, and they stand.
- **The live backdrop's lens at the join** at an expand's first frames: the striped page cannot show it.
- **WebKit's pixels where blur matters.** Playwright WebKit's captures paint no backdrop blur, so there the `tokens` plate and the `today` gap read over unblurred stripes. The edges' alphas, the copies' strengths, boxes, shadows and backgrounds were read frame by frame as in Chromium.
- **A cure for the static veil.** It is GM-12's fade (above).
- **The sites.** Neither the invitation nor the tracker was built with the patch. `SITES.md` is the note for each, and the `site` and `sitelook` cells stand in for the invitation's CSS on the witness page: its `--rule`, `--plate`, `--card`, border, radius, background, backdrop filter and shadows, copied by value. Its page, fonts and glyphs were not.
- **Safari.** The shipping app was not run (no `safaridriver`, by the brief). Playwright WebKit is the engine build, not the app.
- **Frame cost.** Not read. Chromium ran its default headless shell, not the GPU lane.
- **Items 2 to 6 under "What does not hold".**
- **Two runs stopped before they started.**
  - The witness build waited 27 minutes for the heavy pool's load gate (load 41 to 58 against 36). I stopped it and ran the same build with `guarded --light`, since round 2's took 4 s at 0.11 GB.
  - The first WebKit run waited for the `webkit` lock. I stopped it so that it would not overlap this seat's Chromium runs of the new cells, and queued one WebKit run with every cell (`readings/r3/webkit-site.stopped.log`).
- **The trees are not deleted.** The session's permission check refused the `rm -rf` of round 2's `base` by literal path. It and `build`, `r1`, `r1old` and `cut12` (29 MB each, node_modules a link) are logged as not deleted in `~/.dev-logs/disk-reclaim/DELETED.tsv` and can go with no loss. `r3` and `base12` hold this round's patch source and witness pages. The critic's `critic-r1`, `critic-r2` and `critic-r2b` are the critic's.

## Tools

- `tools/tree.sh` makes a tree; `tools/build.sh` builds the witness page into it (this round with `guarded --light`: round 2's build of the same page took 4 s at 0.11 GB).
- `tools/slim/` is the witness page. This round it takes `bm=static` (the static backdrop mode), from the critic's round-2 copy.
- `tools/probe.mjs` runs round 2's cells and this round's `site`, `sitelook`, `sitecols` and `veil`. `TREE` and `BASE` name the trees it reads (default `r3` and `base12`); `SITE_HOSTS` narrows the `site` cell's hosts.
- `tools/cut.sh` cuts the patch; `tools/stack.sh` reads how it stacks; `tools/shared.py` finds its hunks that meet GM-12's lines; `tools/failing.cjs` compares two suites' failing tests by name.
