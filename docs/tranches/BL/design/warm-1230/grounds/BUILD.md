# Grounds: what the build lane builds

30 December 2026, 22:23, written by the fold seat (claude-fable-5-2) from `DESIGN.md`, `PROTOTYPE.md` and `challenge.md`. `DESIGN.md` is the design; this page says what to build, in what order, and what each row has to show before it is handed on. Section and gate numbers are `DESIGN.md`'s. Rows for 11.5.0 come first.

Short paths: `r:` is `trees/snap/8/src/components/constellation/`, the tree with the 11.5.0 rows alone. `proto:` is `trees/proto/src/components/`, the whole prototype. `src/` is `trees/t/src/`, the head. `BL/` is `docs/tranches/BL/`.

## Where it stands

- Six patches for 11.5.0 are built and apply with no fuzz to release/11.5.0 at 4da7093f5 (`gates/apply.log`). Check the head before starting: `git -C /Users/mkbabb/Programming/.glass-release-1150 log -1 --format=%h`. If it has moved, take a new archive of it and run `tools/apply.sh` again.
- `prototype.patch`, 40 files, is the later minor over those rows (`tools/patch.sh` proves rows then patch give `trees/proto`).
- The critic read both in Chromium and found fourteen things (`DESIGN.md`, "What the prototype showed"). None of the cures is built. Every number for a cure is a sum in `design/fold.log`.
- **No WebKit and no simulator has drawn any of it.** The line is held until 11.4.2 is tagged (`INBOUND-WEBKIT.md`); `git -C /Users/mkbabb/Programming/glass-ui tag -l 'v11.4.*'` lists 11.4.0 and 11.4.1.
- The orchestrator's record lands this lane after 11.5.0 (`BL/driver/resume/RESUME-2026-12-21.md:16`). A row marked 11.5.0 is fit for that minor; if the minor is cut first, it rides the next release.
- Three other lanes touch what this one reads or writes: the idle rate (`BL/design/idle-rate/idle-1150.patch`), the sheet rules (`BL/design/sheet-writes/writes-1150.patch`) and the warm rows (`../warm/rows/`). "The base it is read on" below says how each is used.

## How the lane works

| | |
|---|---|
| The tree | `trees/proto`, one tree, reused. Its base is `git -C /Users/mkbabb/Programming/.glass-release-1150 archive 4da7093f5` without `docs/`; `node_modules` is the link already in `trees/`. Nothing is fetched, cloned, staged or committed |
| The 11.5.0 rows | `rows/*.patch`. Rows 4 to 8 are written by `tools/r115.py` and replayed by `tools/replay115.sh`, one snapshot a row (`tools/snap.sh`); row 1 is its patch. `trees/snap/8` is the rows alone |
| Do the rows apply | `tools/apply.sh`, on a fresh archive, each with `git apply` and no fuzz |
| The later minor | `tools/patch.sh` cuts `prototype.patch` from `trees/proto` over `trees/snap/8` and checks it |
| Build the page three ways | `~/.claude/guard/guarded -- tools/build-all.sh` gives `trees/proto/demo-dist`: `/` the whole, `/release/` the rows, `/today/` the head |
| Gates in Chromium | `~/.claude/guard/guarded -- node tools/gates.mjs chromium <gate numbers>`, on 5645; `tools/chromium.sh` runs the gates not yet read, the bench under a hand and the pictures in one hold. Headless shell, the GPU lane, one browser, closed in a `finally`. Never `--light` |
| The bench and the pictures | `tools/bench-proto.mjs` and `tools/shoot-proto.mjs`, on 5644 |
| WebKit, then the simulator, in one hold | `~/.claude/guard/guarded --exclusive webkit --timeout 12 -- tools/wk-grounds.sh`, on 5646. Neither `tools/sim.mjs` nor the WebKit arm has run, so the first hold may fail on the tool: read `gates/webkit.log` before queueing again |
| Unit tests | in `trees/proto`, through the guard: `npx vitest run --maxWorkers=2 tests/components/custom/constellation tests/components/constellation tests/components/grounds tests/composables/motion/pointer` |
| Sums | `~/.claude/guard/guarded --light -- node design/fold.mjs > design/fold.log` |
| What comes back | the patches in `rows/`, `rows/ROWS.md` with each row's witness, `prototype.patch`, the logs in `gates/`, the pictures in `shots/proto/`, and `PROTOTYPE.md` brought up to date |

If the guard refuses, say so and wait. A check should finish in about a minute. A minor adds and corrects, and removes or renames nothing: gate 16's grep holds for every row.

## The base it is read on

The rows are cut against the bare head and must go on applying to it. Readings and pictures are taken on a second build that also carries what 11.5.0 will carry:

1. `BL/design/sheet-writes/writes-1150.patch`, less its `CHANGELOG.md` hunk. It is cut on 4da7093f5 (`BL/design/sheet-writes/WRITES.md:3`) and touches the Sheet and the Dialog header only. Gate 10's reading of the paper under a hand is taken with it.
2. `BL/design/idle-rate/idle-1150.patch`. It writes `src/composables/glass/webgl/createCanvasLifecycle.ts`, which `prototype.patch` also writes: row 14 below is rebuilt on it.
3. The warm track's rows, `../warm/rows/*.patch`, for the demo's own tabs and buttons (finding 14). If they do not apply over this tree, put the three lines of `../RULING.md`, "Read already", on the demo's `:root` and say that the shadows are still the base's. No picture goes to the owner on the base's square controls.

## Order of work

1. Row 1's cures, with the readers for gates 20 and 21 added to `tools/gates.mjs` first, so the fault is read on `/release/` before the cure.
2. Rows 8 and 4. Replay the rows, `tools/apply.sh`, the unit tests.
3. Build; read the 11.5.0 gates in Chromium.
4. The later minor, in this order, each read before the next: row 9 (the law), row 16 (the paper), row 13 (the marks), row 11 (links and `fill`), row 14 (the rate), row 10 (how many), row 17 (the lens).
5. Queue the WebKit hold as soon as 11.4.2 is tagged and a build stands. Do not wait for it.
6. The pictures for the owner (the last section but two), and `PROTOTYPE.md`.

## The rows for 11.5.0

### Row 1, the field (`rows/1-the-field.patch`)

- **The reach.** `HAND_REACH` (`r:evenField.ts:11`) is no longer one number. In the pass that already visits each node (`r:constellationField.ts:213`) the frame takes the hand's distance to its second and thirteenth nearest homes and sets `R = max(R₀, min(420, d₂ / 0.447, d₁₃ / 0.75))`, with `R₀ = max(120, 2.5 s)` and s the field's spacing (`spacingOf` for a field given a count). `leanAt` and the light (`r:evenField.ts:147`, `:171`) take that R.
- **The leans.** `r:evenField.ts:122`: 4, 5 and 6 px by depth, still never over s / 4.
- **A hand at rest.** `r:evenField.ts:176-198`: once the answer has been let go, a new reading brings it back only if it is a press or stands 3 px or more from where the pointer rested. Bring the later minor's cure for a mouse pressed where it rested into this row with its test (`proto:grounds/hand.ts:66-75`).
- **`seedField`.** `r:constellationField.ts:75-83` lays an even field. Put the head's body back (`src/components/constellation/constellationField.ts:49-73`) and lay the part's own field by a function the barrel does not export.
- **Lines to the cursor.** Three, drawn by the part's own pass: from the hand to its three nearest homes within the reach, at the head's focus alpha times the hand's strength, each fading with its length. `appendPointerWeb` (`r:constellationField.ts:358`) stays exported and as it is, for any caller. The dot and the ring stay undrawn, as the patch has them; `drawPointer`, `drawRipples` and `fireBurst` stay exported until 12.0.0.
- **Leave alone.** The homes, the turn, the fill; `stepField`'s branch for a node with no home, which a deck's own nodes take.
- **Shows.** Gate 20 on glass's own field at 48, 64 and 96 px and by a count of 64: 90 % or more, a mean of 10 or fewer, never more than 24. Gate 4 with its four new clauses. Gate 21. Gate 3 again, since three lines are now drawn under a held pointer. Gate 16: `seedField(mulberry32(1), 64, 1440, 900, 0.16)` equals the head's, place for place, as a unit test.
- **Check first.** That the search for the thirteen nearest adds under 0.05 ms a frame at 256 nodes. On glass's own field the reach is past its least at 6 to 7 % of pointer places (`design/fold.log`, block D3): read a pointer crossing one of them in held frames and see that no node steps.
- **Question 1.** If the owner says "nothing", drop the three lines. If he says "keep the ring", draw `drawRipples` as the head does. Until he answers, the set does not land in a minor (`DESIGN.md`, section 6).

### Row 4, the link's reach (`rows/4-link-reach.patch`)

No change in code. The README's line on `link` says it is scaled by the field's width over 1280 (`proto:constellation/README.md:147`; `proto:constellation/composables/useConstellation.ts:100`).

### Rows 5, 6 and 7

As built. Row 5 applies alone to the head and can go before the others. Row 6's limit, a mouse pressed where it rested, is cured in row 1 above; take the sentence out of `rows/ROWS.md`.

### Row 8, warm inks (`rows/8-warm-inks.patch`)

- **Change.** Nodes take the ceiling alone, as the head does: take out `palette.alpha *` at the node's fill. The node tokens take the colours that read the same on glass's page at full strength: light `--constellation-node` rgb 197, 176, 155 and `-node-dim` 214, 198, 184; dark 97, 84, 66 and 79, 68, 54 (`design/fold.log`, block J), written as literals a canvas reads (`src/styles/tokens/color-radius.css:260-268`). `DEFAULT_PALETTE` takes `#c5b09b` and `#d6c6b8`.
- **Leave alone.** The line token and `--constellation-alpha` on links.
- **Shows.** A unit test in place of "nodes take the field's own strength": a node's opacity is its ceiling; each token reads 2.00 and 1.59 off glass's light page and 2.69 and 2.08 off its dark one, within 0.03. A site's own `--constellation-node` is drawn at the strength it was.
- **CHANGELOG.** Strike "If you set the node colours yourself they now show at 0.8". Add to the list of defaults that change a page by themselves: a `StillConstellation` that sets no colour draws warm dots.

### The CHANGELOG for the set

It says the live `Constellation` is cured, and names what goes: the heap, the dot under the pointer, the ring on a tap. It does not say atlas's home is cured: that page draws `StillConstellation` and no site mounts the live field (`DESIGN.md`, section 5).

## The later minor

### Row 9, the law (`proto:grounds/law.ts`)

- **Targets** (`:31-32`): light fine 1.08, fifth 1.30, link 1.18, lit link 1.50; dark 1.10, 1.40, 1.22, 1.70. Nodes as built.
- **Rooms** (`:61-79`): the fine line and the link at rest clamp to the quiet ink's room, each by itself; the joint scale `k` (`:66`) goes. The fifth line and the lit link clamp to the page's ink's room, as nodes do.
- **Clear** (`:83-94`, `:99-109`): `readColour` gives the alpha back, and a paper under 255 is clear.
- **When** (`:114-123`; `proto:grounds/GridPaper.vue:170-180`; `proto:constellation/composables/useConstellation.ts:398-402`): on mount, at the window's `load`, on a theme change, and where a hand's arrival reads the box (`proto:grounds/hand.ts:107`). The watcher still observes `style` and runs only when `document.documentElement.style.colorScheme` differs from the last it saw. Each caller compares the four colours and solves only on a change.
- **Shows.** `law.test.ts` with block C's six pages as fixtures, each ink within 0.03. Gate 6. Gate 11's new clause: 0 style reads from a ground while one root property is written each frame. Gate 19's line on the inks.

### Row 16, the paper (`proto:grounds/GridPaper.vue`)

- **The paper** (`:219`): `var(--ground-paper, <glass's warm paper>)`, `oklch(0.972 0.012 64)` in light and `oklch(0.175 0.014 64)` in dark, kept with the part. No new public token.
- **First-paint inks** (`:246`, `:255`): the sheet's fallbacks become glass's own solved values, 5.7 % and 14.0 % in light and 5.5 % and 10.7 % in dark (the second of each is what the fifth lacks over the fine: 1 − (1 − fifth) / (1 − fine), from block C), so nothing steps when the script's solve lands on glass's colours.
- **A server's paint.** The fifth lines' standing layer, `.grid-paper__back` of the strong weight (`:233-237`), is at opacity 0 until the script has cut the marked boxes, then rises over 200 ms, 150 under Reduce Motion. A part mounted in the browser sets it before its first frame.
- **Shows.** Gate 6 with the three papers side by side. Gate 13 with its new clause. Gate 7 at seven scales, and the pictures at 1.1 and 2.2. Gate 12: the advance still lists only `translate` and `opacity`.
- **Check first.** That the card on the warm paper still reads as a card: it stands 1.02 off it by sum (block B). If it is lost, say so; the paper's value is the thing to move, not the card.

### Row 13, the marks (`proto:grounds/clear.ts`)

- **The fifth lines.** `GridPaper` subscribes with `onClear` and reads `clearBoxes` with no room, and writes one `clip-path` with the even-odd rule on the strong weight's `.grid-paper__back`, in that layer's own px, when the boxes change. It reads them again 150 ms after a scroll stops, as the field does (`proto:constellation/composables/useConstellation.ts:409-415`). The lens leaves its strong pass out of the same boxes (`proto:grounds/GridPaper.vue:154-164`).
- **The lines to the cursor** are clipped out of each marked word's 24 px room in the canvas.
- **The README** (`proto:grounds/README.md`): a bare quiet word on a ground is marked or stands on a plate; a ground that stays put while words scroll over it is laid behind words on a plate, or the paper is laid where it scrolls with them. Its example lays the paper `fixed`: lay it in the page's scroller.
- **Shows.** Gate 5 whole: every bare quiet word on the gate page marked, one left unmarked that must read under 4.5 over a fifth line in light, one on a plate over grounds that stay put while it scrolls.
- **Check first.** In WebKit, that the sheet's `translate` stays on the compositor under the clip (gate 12 reads the advance). If it does not, cut the boxes out of the strong tile's layer another way and say which.

### Row 11, a site's places (`proto:constellation/groundField.ts`)

- **`fit="fill"`** in `keptPlaces` (`:58-88`): the places take the field's own width and height. The same value on `StillConstellation` (row 15).
- **A link's reach** in `linkHomes` (`:104-140`): each place's reach is 1.25 times the distance to its second nearest neighbour, at least 1.5 s and at most the greater of 3 s and 120 px; two places may link when either reaches the other; a link's ink goes by the pair's reach (`:143-146`). On glass's own field the reach is 1.5 s, as `useConstellation.ts:100` has it.
- **The order.** Two passes: first each place, the loneliest first (the one whose nearest neighbour is farthest), takes the nearest of its four nearest neighbours that it reaches, that has a link to spare and that crosses nothing; then the rest are laid nearest first, as now. `design/fold.mjs`, `linkBy`, is the sum's form of it.
- **Shows.** Gate 1 on atlas's 293 places at 28, 36 and 64 px, desk and phone, cropped, whole and stretched: under 5 % alone. By sum 0 to 1.7 % (block N). Gate 2 once more, with a place seen to join and to leave on a resize. Unit tests on a seeded field with heaps and open country that the test makes itself; atlas's digest stays on the gate page.
- **Check first.** The order changes which links glass's own field draws: read gate 1 on it again (none of 931 alone by sum, block N), and look at one picture of it beside the prototype's. At 36 px 9 of 119 dots have only links fainter than a quarter of a link's ink (block E2): if they read as specks, raise the floor of a link's ink and say by how much.

### Row 14, the rate at rest

- Take out `restMs` and its test (`proto:constellation/composables/useConstellation.ts:446-453`; `tests/composables/glass/webgl/restRate.test.ts`). The constellation passes the idle lane's `idleHz` at 30 (`BL/design/idle-rate/IDLE.md:18-24`). Keep the prototype's change that draws frames at the field's clock, so a pause eases, rebuilt on the idle lane's `createCanvasLifecycle.ts`.
- **Shows.** Gate 9: 30 a second at rest, within 2. Gate 18. Gate 10's scrolling rows again: the idle lane brings the display's rate back on a scroll, so the field draws more often while the page scrolls than the prototype's did.
- If the idle lane's two-second wait after an input cannot pass gate 9 or gate 10, say so and name what differs. Do not add a second timer.

### Row 10, how many

Read gate 10 with the field at 1,024 and at 512 nodes. `MAX_PLACES` (`proto:constellation/groundField.ts:15`) is the largest that passes, or the frame's work under a hand is kept to the nodes in reach by the cell index the links already use. By the critic's two readings 0.5 ms falls at about 420 (block I).

### Row 17, the paper's answer to the hand

- **The paper** behind the lens is CSS: the canvas takes `background-color: inherit` and the frame clears it where it filled it (`proto:grounds/GridPaper.vue:149-150`).
- **Device pixels.** The lens's place is `round(v × scale) / scale` (`:142`). Lines are drawn in device px: the width the sheet inks at that scale, 1, 1, 1, 2, 2, 2 and 3 at the seven scales (block H), and each run's cross-axis place rounded to a whole device pixel, so a bowed line is whole-pixel steps (`:152-164`).
- **No lens** where one 24 px square is not a whole number of device pixels, or the paper is clear.
- **The demo.** Take the "More ink" switch and `demo/InkRoom.vue` out of what is shown (`demo/Demo.vue:39`, `:74-79`).
- **Shows.** Gates 7, 14 and 19 at scale 1, 1.25, 1.5, 1.75, 2, 2.5 and 3, and gate 10 on the base with `writes-1150.patch`. It ships only when all four hold in Chromium and in WebKit. If one fails, row 16 ships without it.
- **Then** take a strip of held frames at scale 1 with the hand moving, and look at it. If the steps read as a jitter there and hold at 2 and over, lay the lens only at two pixels to one or more, and say so on the owner's page.

### Rows 12, 15 and 18

As built; row 15 takes `fit="fill"` and row 11's reach. Row 19 is one line in `docs/precepts/restraint.md:138`: the precepts are the owner's, so the orchestrator is asked before it is written.

### Held rows

| Row | Built when | What it is |
|---|---|---|
| 20, `pan` | the owner answers question 2 with the crossing | seconds a leg; with `fit="slice"` the box's window crosses the field and back on a sine, by the field's own clock; the middle under Reduce Motion and `freeze`. Its gates: the hand lands within 1 px of a node's drawn place at every tenth of a leg; no box is read in a frame; a marked word's room is kept at rest |
| 21, the swell | he answers question 3 with it | the fifth lines' layer between opacity 1 and two thirds, 8 s each way; stops under Reduce Motion, `freeze`, a pause, off screen and in a hidden tab. Its gate: one animation, `opacity` alone, and no ink above block C's |
| 22, `near` | atlas says it wants it | an event with the index into `nodes` of the kept place nearest the hand and its place in px, and null when there is none; sent under Reduce Motion too |

## The gate page

Add to `demo/Gate.vue`, with a reader in `tools/gates.mjs` for each:

| For gate | On the page |
|---|---|
| 20 | the field's nodes and their drawn places readable by the reader, for glass's own field and for atlas's 293 places at each `fit`; the reader moves a pointer over a 20 px mesh in held frames |
| 21 | the three lines countable: the reader takes the field's own list of them |
| 5 | every bare quiet word marked; one unmarked; one on a plate in a section whose grounds are `fixed` |
| 6 | today's class, the prototype's paper and this one side by side, light and dark |
| 7, 14 | the page at device scales 1, 1.1, 1.25, 1.5, 1.75, 2, 2.2, 2.5 and 3 |
| 19 | a button that sets `--ground-paper` on the part, on a wrapper and on the root, one that adds a style sheet after mount, and a paper at alpha 0.6 |
| 11 | a button that writes one custom property on the root each frame |
| 13 | the page drawn by a server, or its markup written before the script loads, with a marked quiet word across a fifth line |
| 1, 2 | atlas's 293 places at 28, 36 and 64 px with `fit` set to each of its three values |

## Before a tag

1. **WebKit and the simulator.** One hold reads every gate in Playwright's WebKit, then gates 3, 4, 8, 9, 13, 14 and 19 in the simulator's Safari (iPhone 17 Pro, iOS 26.5, booted by `xcrun simctl boot` and shut down in a `finally`). An iPhone is the brief's own test, so nothing here is called done without it.
2. **Gate 15.** The dock's contrast gates on its pages with each ground behind; it needs the dock lane's page (`BL/design/dock/owner-1229/frosted/`).
3. **Gate 16.** Pack the tarball and build each site of `DESIGN.md` section 7 against it.
4. **What the prototype left unread**: gate 3 over 120 s and gate 8 over 5 s in a browser; a tap on the later minor at 390 px; gate 5 on atlas's three sets of colours in pixels; the field's legs held frame by frame (`PROTOTYPE.md`, "Failing, or not read").
5. The whole vitest run, the library build and `tools/bytes.sh` once more.

## The owner's three answers

| Question | Default, built now | If he says the other |
|---|---|---|
| 1 At the cursor | three lines; no dot, no ring | "nothing": drop the lines, and `appendPointerWeb` joins section 5's list for 12.0.0. "Keep the ring": `drawRipples` as the head |
| 2 Atlas's home | `fit="fill"`, each dot turning in place | build row 20 |
| 3 The paper at rest | still | build row 21 |

Pictures he is owed: the paper at three strengths, light and dark (gate 6's page); the field on atlas's places stretched to the window at 36 px with two links a place, at rest and under a pointer in open country; the lens at scale 1 and at scale 2, as held frames. Then `OWNER-READ.md`'s "not as pictured" lines can be checked against real pictures.

## 12.0.0

Nothing is built on that branch. There: the deletions of `DESIGN.md` section 5; `.paper-grid` takes the new ruling; `GridPaper`'s sheet goes in `@layer components.glass`; `./grounds` comes with `./styles/grounds`, by `vite.part-sheets.ts`; the door is entered in that branch's `package.json`, `scripts/data/surface.json` and `scripts/lib/subpath-policy.mjs`; the idle and sheet-rules patches are that branch's forms (`idle-1200.patch`, `writes-1200.patch`).

## Word owed to other lanes

The orchestrator sends these; each is a fact with its place.

- **Atlas.** The address of the prototype as soon as it opens (`BL/driver/resume/RESUME-2026-12-21.md`, "Owed to atlas"). Glass's fifth line is 1.30 and 1.40, 13.4 and 13.3 % of its inks, where `LANGUAGE.md:103` has 8.5 and 8 %; its own stand-in draws 13.6 and 12.8 % on a dense screen. Its bare quiet words on the page take `v-ground-clear`; the title row's line of state is one to check. A place stays by the order given: districts first, each group most spread first, gives its rule. Glass's field takes `fit="fill"`, two links a place under the greater of three spacings and 120 px, and three lines to the cursor. It does not ink a dot to 62 %: the page's ink over that reads 3.30. It is still under Reduce Motion. Asked of atlas: does it want `near`, to name a place; and one device pixel or 1 px for a line, with a picture of both.
- **The idle lane.** The constellation takes `idleHz` at 30 in the later minor; `IDLE.md:21` lists it with no `idleHz` today.
- **The landing.** Row 5 applies alone and takes nothing away. The other five wait for question 1.
- **The dock lane.** Gate 15 needs one of its pages with a `GridPaper` and a `Constellation` behind the dock.
- **slides.** Nothing changes for the parked deck: `seedField` returns what it did.

## Not settled here

- The owner's three answers.
- Whether atlas keeps 8.5 % for its fifth line. `opacityCeiling` lowers both weights together, so one weight alone would need a new name.
- Whether whole-pixel steps read as a bow at scale 1 (row 17).
- The most nodes (row 10).
- The precept's line (row 19).
