# Pass 16, the critiques

## Round 1

2026-12-30 00:46 by `date`. Seat: adversarial critic, claude-opus-5-6 (from its own system identity). Read: LANDING.md, verify-15, the diff `ff630cb33..b57fca741` whole, the carrier (`useDockBody.ts`) whole, the logs, OWNER-READ's diff, `strip-q29-16`. Run on my own archive of `b57fca741`, with `ff630cb33` and v11.4.1 beside it, in Chromium and Playwright WebKit, light and dark, with motion and under Reduce Motion. The probe, its page and its output are in `critique-1/`.

**Verdict: holds after fixes.** Items 1 and 2 each leave a jump of the kind they cure, and both jumps are new against `ff630cb33`. Items 3, 5, 6 and 7 hold.

### Blocking

**1. The leaving face is left behind when the page moves the dock in the same change (item 1).** A crossfade in one flush with a 40 px block arriving above the dock:

| | the glass against its place, first frame | the leaving face against the glass |
|---|---|---|
| `ff630cb33` | 40 px off, eases back | together at first |
| `b57fca741` | 0 | **40 px off at full opacity, for its whole fade** |
| v11.4.1 | 0 | 0 |

The same in both engines, both schemes, both motions, on the block arriving and leaving. *Cause.* `exchange()` stores the leaving face's box in the page's px in `pendingLeaves` before the DOM changes. `sync("exchange")` then calls `followPage`, which moves `layout`, the regions and the seats, and not `pendingLeaves`; `placeLeaves` puts the face at the old place. Its own comment says that all that is held in the page's px goes with it. *Cure tried* (`critique-1/leaves-follow.diff`, one line: the pending boxes move by the same x and y): 0 px in every one of those cells, both engines. The tests move the page 200 ms before the change, so none of the 30 sees this. A cell with both in one flush is owed. LANDING's sentence that a crossfade was already right at rest holds only for a move that came earlier.

**2. Under Reduce Motion, what stands beside the two faces in their seat now jumps at full opacity (item 2).** The cure takes the whole seat out of the dip as soon as it holds a face that changes. The faces are held; anything else in the seat isn't. A seat of a Back button, a crossfade and a toggle, in a centred dock, faces 92 px apart in length:

| Reduce Motion | Back | the toggle |
|---|---|---|
| `ff630cb33` | dips, no jump | 92 px in one frame |
| `b57fca741` | **46 px in one frame at opacity 1** | **46 px in one frame at opacity 1** |
| v11.4.1 | 46 px | 46 px |

Both engines, both schemes. The ruling is that under Reduce Motion nothing travels and nothing jumps. value.js has this form: `demo/shell/dock/Dock.vue` puts all its layers in one `DockLayerGroup`, and its action layer holds a Back button, a separator, `ActionBarLayer`'s `DockCrossfade` and a toggle (read at origin/master `b447e430`; I drew the form, I did not run the site). gaggle's seat holds the crossfade alone, which is why its readings are clean. What the seat holds beside the faces must still fade, land and fade in. The test needs a kept thing before the crossfade and one after it.

### Not blocking

- **The same toggle with motion** jumps 92 px in one frame on `ff630cb33` and on `b57fca741`, both engines, then eases; v11.4.1 steps it 46. A seat is carried by its start, so what follows a crossfade inside a seat goes to its new place at once. This pass did not cause it and no record names it. It belongs in "What remains", and it stands in the way of the merge for value.js's form.
- **Item 4 was read in Chromium only** (`plate-*.chromium`), and LANDING doesn't say so. I could not find atlas's `be90b8da` in the checkouts here, so the line for its letter is unread by me.
- **A fold or an open** in one flush with a move of the page still starts from the old place, since `sync("posture")` doesn't follow the page. I take this from the source; it is as it was before, and "Left" could name it.

### Upheld

- **The new tests bite and hold.** Chromium, my own runs: `dock-place` 22 of 30 fail on `ff630cb33` and 30 pass on the cure; `run-status.browser` 8 of 8 fail and 8 pass. That is LANDING's 30 of 38. WebKit's same counts I take from `place-base.webkit.txt` and `place-tip.webkit.txt`.
- **A seat arriving or leaving** in one flush with the block, and after a scroll: 0 px on the cure, both motions, Chromium.
- **Item 5** is release/11.5.0's `662e6a945` with the `data-dock-leaving` test and the quiet second reach. The unit file passes (2 of 2).
- **The size.** My counter reads 6,721 and 6,752: 31 lines more, as said. No public name is added. The gzip figure is taken from `g16.json`.
- **The record.** OWNER-READ says the jump, question 31's exception and the corrected captions. `strip-q29-16` shows atlas's dock with the 10 px corner. Its first bullet, "stays where it stands", needs finding 1 cured to be true of a crossfade.

## Round 2

2026-12-30 04:04 by `date`. Seat: adversarial critic, claude-opus-5-6 (from its own system identity). Read: LANDING.md, the source diff `ff630cb33..91f0697f5` whole, `followPage`, `readSeats` and `sync` in place, the test and its fixture, OWNER-READ's diff, the logs. Run on my own archive of `91f0697f5`, with `b57fca741`, `ff630cb33` and v11.4.1 beside it, in Chromium, with motion and under Reduce Motion. My WebKit run waited for the lock behind about fifteen others and I took it out of the line, so **no WebKit reading here is mine**. The probes, their output and a tried cure are in `critique-2/`.

**Verdict: holds after fixes.** Round 1's two blocking faults are cured. `followPage` brings two new ones, both read as regressions against `ff630cb33`, and both have a small cure that I tried.

### Blocking

**1. A dock whose place depends on being open jumps there in one frame.** Round 2 made a fold or an open follow the page too. The second read is taken at the old size and in the new posture, so a place the host gives the open dock is taken for a move of the page, and the glass and the folded face go there at once, at full opacity. The largest one-frame step of the glass, motion / Reduce Motion:

| the host's rule | `ff630cb33` | `b57fca741` | `91f0697f5` | v11.4.1 |
|---|---|---|---|---|
| in the corner folded, centred open | 51 / 55 px | 49 / 59 | **659 / 659** | 49 / 698 |
| the same, centred by a margin | 52 / 64 | 55 / 58 | **687 / 687** | 54 / 687 |
| `bottom` 8 px folded, 32 open | 2.7 / 3.3 | 2.5 / 3.0 | **24 / 24** | 24 / 39 |
| its row aligns it at the end folded, at the start open | 15 / 18 | 14 / 19 | **196 / 196** | 196 / 196 |

With motion the first two glide in the version people have today. I found no site at origin/master that places its dock by posture, and atlas's own header, lifted out of its row, opens with no step over 7 px on `91f0697f5` (`atlas.chromium.txt`). It is still what a host's CSS may do, and nothing may change at once. No record names it.

**2. The second read cancels every transition running on the dock's root.** It writes `transition:none` on the root and reads, which ends a running transition; what was easing lands in that frame. It needs a change of size with a move that the growth does not explain. A seat and a 40 px block arriving while:

| | `ff630cb33` | `b57fca741` | `91f0697f5` |
|---|---|---|---|
| the host fades the dock over 600 ms, opacity in one frame | 0.01 | 0.56 | **0.56** |
| glass's own ease of `--glass-level` (`dock.css`, the solid switch), level in one frame | 0.18 | 0.37 | **0.33** |

The second is glass's own transition, so no host rule is needed. The vertical dock's `box-shadow` and `transform` are on the same root; I take those from the source. Round 1 brought this in and my round did not see it.

**Cure tried for both** (`try.diff`): the second read sets `transition-duration:0s;transition-delay:0s` in place of `transition:none`, and in a change of posture it turns the root's `expanded` and `collapsed` classes back for that read. Every row above returns to `ff630cb33`'s reading (55 / 61, 52 / 63, 2.6 / 3.3, 16 / 18, 0.01, 0.19), and `dock-place.browser.test.ts` still passes 80 of 80 in Chromium (`try-place.chromium.txt`). A host that places the dock by a state of its own above the root is not covered by the class turn. Each needs a cell, RED on `91f0697f5`, in both engines.

### Not blocking, each owed a line in "What remains" or a cure

- **The flash under Reduce Motion is cured only when the same things move again.** A seat arriving and then a swap at 150 ms: First, Back, Grid, Toggle and End go up by 0.51 of opacity in one 7 ms frame, as on `ff630cb33` (0.50). `dip.ms` starts at 0 as soon as one new thing joins the dip. LANDING's row reads as if the flash is gone.
- **A leaving face steps 24 px when a seat arrives 50 ms into the swap**, at half opacity, in both motions. It is so on `ff630cb33` too. The face is held against its region's place at the swap and not placed again when the region is laid out anew.
- **A crossfade in `#persistent` is not carried**: the toggle jumps 92 px and, under Reduce Motion, the leaving face 46 px, at full opacity, as on `ff630cb33`. v11.4.1 steps it 46. I found no site with this form.
- **A thing beside the faces with a transition on `translate`** (a host's `transition: all`, glass's own `.hover-lift`) still jumps: 92 px with motion and 46 under Reduce Motion, at full opacity. `ff630cb33` reads 92 in both. A `translate` of its own is overwritten during the travel. value.js's transitions there are of colour.
- **WebKit's 13 RED tracks at the recorder's tie** were explained and not read again. The takes should be run once with the mended `seats16.mjs`.

### Upheld

- **Round 1's two findings.** `dock-place.browser.test.ts` passes 80 of 80 in my own Chromium run. The counts on `ff630cb33` and `b57fca741` (68 and 42 fail) and WebKit's three I take from the `r2-place-*` logs, which agree with LANDING.
- **A swap and a seat in one flush**, left to right and right to left, and a toggle that goes with the swap: no jump on `91f0697f5`, both motions, where `ff630cb33` steps 92 and 140 px.
- **Item 4's line for atlas** matches `DockPhoneBar.vue` at `be90b8da`: the seat's width and both pads close together.
- **Items 3, 5 and 6** are unchanged in source since round 1. No public name is added. I did not count the lines or the bytes again.
- **OWNER-READ** says what LANDING says. "It now glides with the dock's end" holds for value.js's form.

## Round 3

2026-12-30 07:38 by `date`. Seat: adversarial critic, claude-opus-5-6 (from its own system identity). Read: LANDING.md, the source diff `91f0697f5..a5407cb16` whole, `followPage`, `sync`, `exchange`, `readStale` and the loop in place, the test and its fixture, OWNER-READ's diff, round 3's logs, and atlas (`be90b8da`) and daraksha (origin/master) where they lay out by the dock's posture. Run on my own archive of `a5407cb16`, with `91f0697f5`, `ff630cb33` and v11.4.1 beside it, in Chromium and Playwright WebKit, with motion and under Reduce Motion, in light only. The probes, their output and a tried cure are in `critique-3/`.

**Verdict: holds after fixes.** Round 2's two faults are cured in both engines. One fault of the same root is left, listed under "Left" from the source and not measured. It came in with this pass, it is worse on an open than the version people have today, and it has a smaller cure than the code that stands.

### Blocking

**1. A dock whose neighbours answer its opening jumps there in one frame.** The cure turns the dock's own two classes back for the second read. A host that reads the dock's `expanded` and changes its own page in the same flush isn't turned back, so that change still counts as a move of the page. LANDING gives this as a class above the root. The plain form is commoner: a title beside the dock that goes while the dock is open. The glass and the face that shows go there at full opacity. Largest step of the glass in one frame, motion / Reduce Motion:

| Chromium | `ff630cb33` | `a5407cb16` | v11.4.1 | tried cure |
|---|---|---|---|---|
| a title in the row goes as it opens | 7.8 / 9.1 px | **66 / 66** | 8.7 / 105 | 8.1 / 8.9 |
| the title comes back as it folds | 7.3 / 8.1 | **66 / 66** | 66 / 105 | 8.1 / 8.1 |
| a class on its wrapper: corner to centre, open | 49 / 63 | **659 / 659** | 53 / 698 | 49 / 64 |
| the same, fold | 49 / 61 | **624 / 624** | 620 / 698 | 56 / 63 |

WebKit agrees: title 66 / 66 where `ff630cb33` reads 14 / 16 and v11.4.1 opens at 26 / 105; class 659 / 659 on the open where `ff630cb33` reads 102 / 112. (`host3.chromium.txt`, `host3.webkit.txt`.) I found no site at origin/master with the title form. A host may write it, and nothing may change at once.

*Cause.* `sync("posture")` calls `followPage` after the host has patched. A move of the page since the last sync is already read before the change, by `exchange()`, so this second call only adds moves made in the same flush, and most of those are the host's answer to the posture.

*Cure tried* (`try3.diff`, four lines fewer): `sync("posture")` no longer follows the page, the four lines that turn the classes go, and `GlassDock.vue` sets `data-morphing` one line earlier, before `body.exchange`. The last part is needed for atlas (next paragraph). Every row above returns to `ff630cb33`'s reading in both engines, and so do round 2's placement and fade rows in Chromium. The dock's happy-dom files pass (383). `dock-place.browser.test.ts` passes 100 of 104 in Chromium. The four that fail are one cell, a fold opened in one flush with a 40 px block above: the dock then glides those 40 px where the cell asks it to go at once. That cell came from a note of mine in round 1 that was not blocking. The two wishes can't both hold, since a block the page puts above and a banner the host takes away because the dock opened look the same. If the build keeps the cell, it owes another way to tell the two apart; if not, the cell should ask for the glide. The published specs were not run on the tried cure.

**The record is wrong on atlas, and its fold has no cell.** LANDING says no site at origin/master was found placing its dock by its posture at all. atlas does at `be90b8da`, the ref the record itself uses: `ChartFrame.css:473-508` and `StoryCard.vue:391` lift the dock out of its row on `[data-expanded]`, a state above the root, or while `data-morphing=""` stands. `r3-atlas.chromium.txt` prints "fold step 0 of 0" four times: the dock never folded in that film, so the fold was unread. Read through, atlas's header at 390 px on a fold:

| motion / Reduce Motion | `ff630cb33` | `91f0697f5` | `a5407cb16` | tried cure |
|---|---|---|---|---|
| Chromium | **60 / 60 px** in one frame, at full opacity | 4.6 / 4.4 | 3.9 / 5.1 | 4.8 / 5.1 |
| WebKit | **60 / 60** | not read | 7.9 / 9.0 | 8.3 / 9.5 |

So this pass cures a second 60 px jump of atlas's, by the very call that brings the fault above, and nobody knew. *Cause.* When `exchange()` reads, atlas has already dropped `data-expanded` and the dock hasn't set `data-morphing` yet. For that one read the dock is back in its row, which wraps, 60 px lower. A cure that only deletes the posture's follow brings the jump back (I read 60 / 60 on that first try). This needs a cell of its own, RED on `ff630cb33`, and a line in LANDING.

### Not blocking

- **A host that adds a seat and takes its title away in one flush** steps the whole dock 66 px at once, in both motions; `ff630cb33` glides it and v11.4.1 steps it 90. There is no read before such a change, so the tried cure leaves it. "Left" covers it, and could give the number.
- **A seat that arrives in one flush with a swap never fades in.** It is at full opacity from its first frame, in both motions, cut only by the glass's edge as that passes it (`new3.mjs`). It is the same on `ff630cb33`, and no record names it.
- **`trees/t16` still stands** (77 MB), as LANDING says.

### Upheld

- **Round 2's two findings.** `dock-place.browser.test.ts` passes 104 of 104 in my own Chromium run. The 24 new cells pass in my own WebKit run. Their 24 failures on `91f0697f5`, and the four on the plant, I take from the logs, which agree with LANDING.
- **Writing no `transition` in the second read** is right, and better than the durations I offered: no glass rule gives the dock's root a `min-width`, a `min-height` or `interpolate-size`.
- **WebKit's seat changes** were taken again: 27 of 768 RED. The 16 published failures are the same by name in rounds 2 and 3.
- **daraksha** watches the dock's `class` and `style`. It reads the state that stands after the flush, so the turned classes reach it as one more call and nothing else. Read from its source.
- **No public name is added.** The merge with v11.4.1 meets in `useDockRun.ts`, `CHANGELOG.md` and one published spec, as "What remains" allows. I did not count the lines or the bytes again.
- **OWNER-READ** matches LANDING, and passes the lint.
