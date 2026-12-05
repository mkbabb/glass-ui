# B22: the design review

Review seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04, from 19:55 by this Mac's clock. This seat did not write the designs. It called the frontend design skill first, then read `ACCEPTANCE.md`, `OWNER.md`, the four `DESIGN.md` and the four `mock.html` in full, and held them to:

- the owner's words as the records carry them (IN O-253, O-254, O-360, O-373, O-406, O-408, O-414, O-426, O-432, O-438, O-439; the seven memory files the brief names);
- the waves (BM-14, BM-15, BM-5) and BM's study (`BM/study/DESIGN.md` §1, §5, §8.3, §13.6, §13.10);
- glass as it is: `src/components/slider` and `src/components/blob` on release/11.2.0 at `b172fbfed`, BL's slider build at `fe30f9882`, `BL/design/slider-press/ROOT.md` (round 3), `BL/design/slider/MEASURE.md` §2.2, `BL/design/blob-1112/ROOT.md` rows 121 and 122;
- value.js on origin/master `b447e4304`, read only.

## Verdict

Ready for the owner after the fixes below, all of which are made. No finding reverses a design. Two findings change what the owner is told and asked: the discrete slider's question now names the two references that part on it, and the haptics question is a different one, because the iPhone line it stood on was out of date. What stays open is his four answers, one comparison this seat is fenced from, and the readings the builds owe first.

## What was run

Each mock opened in headless Chromium 149 through the guard, one browser a run and a context a cell: this seat's `tools/review-probe.mjs` before the fixes (`shots/review-before.json`) and after (`shots/review-after.json`), which films a reading on every frame so a cut shows as one step; then the design seat's `tools/probe.mjs` again on each changed mock, which rewrote `shots/<name>-check.json` and its stills. Nothing was run in Playwright WebKit, in Safari or on a phone.

## Each design against his words

### 1 The discrete slider (BM-14)

| His ask | Held? |
|---|---|
| "thicker" (A1) | Yes. The band is the size's own plus 8 px; the mock reads 28 px at md. |
| "shorter" (A1) | Yes. The length follows the stop count: 248 px for twelve. |
| "its stops shown as dots (discrete values)" (A1) | In part, by default. A stop ahead of the value is a dot; a passed one is swallowed, so a slider at its last stop shows none. The design asks him exactly this, and both forms are on the page. See the first finding. |
| "wherever a slider is discrete" (A1) | Yes. Sixteen stops or fewer by rule, one prop to keep a slider as it is, and a census of each site's sliders. The census rows for color were checked against its source and hold. |
| The grow on use, in and out (A2, O-254) | Yes. BM-5's leg is unchanged: 8 px on a press, 4 px under a resting mouse, about 200 ms both ways (`shots/discrete-slider-check.json`). |
| No knob; the capped end is the grip (A3) | Yes. |
| The growth floats (A4) | In the design. The mock's growth is not a top layer, and says so. |
| Two events, the site's colour (A5); one height (A6) | Yes. |
| Nothing changes instantly | The mock broke it at a change of stop count. Fixed. |
| Intent first | Yes. The stop under the pointer answers before the press. |
| Breath of life | One gap that is BM-5's, and the design names it: on BL's default fill (`currentColor`) the held ink step shows nothing, so a held default slider answers by its ground alone. |
| No masking fallback | The dots' floor hides the dots in a container too narrow for them. It is named as the form's own narrow state and warns in development, which is a chosen and recorded state, not a cover. |

**Finding 1: the reference the design did not open.** The owner named the ChatGPT app's slider for the grow on use on the day of this note (O-426). BL measured it: a short, thick, five-stop slider with "dots on the shell's axis, grey outside the fill and white inside it" (`MEASURE.md` §2.2). That is this order drawn. BM's study refused those dots only while "no site asked for marks" (§13.10), and records iOS 27's as "a pill that absorbs the next stop's dot" (§13.6, S9). So his two references part on the design's one question, and the design had cited neither: its default rested on color's stand-in and on glass's marks. BM-14's own list leans to the kept form (the dots' ink "against the fill and the ground"; "how a dot's ink changes as the value passes it"). The default is left as the design set it, since iOS 27 and glass's own law for a passed mark stand behind it, and the question is his. What changed is that he is shown both references and told that a swallowed slider at its last stop shows no dots.

**Finding 2: a lurch at a change of stop count.** The fill's end moved 5.7 px in one frame on a grow and 5 px on a shrink, then sprang back over 280 ms: the fill's box changed length while its travel was still tweening a percentage of it. It holds still now.

### 2 The Blob's body (BM-15)

| His ask | Held? |
|---|---|
| "more substantial" (B1) | By what color already draws (0.29, from 0.27 on the day of his note) and by painting the whole ramp. The design adds no size: beside satellites this large the hero's box holds no more. A larger footprint is color's own token, and that is the only room left. |
| "larger satellites" (B1) | Yes: the drawn bead goes from 0.03 to 0.05 of the wrapper, 11 px to 18 px at 180. The cost was in the design and not in his note: a bead stands free in 15 % of frames against 29 % today (the stand-in, three seeds). It is in his note now. |
| "less jittery" (B1) | Yes, and it is the strongest finding of the four. The third fault is real: the breath's phase is the Blob's whole elapsed time multiplied by the mood's rate (`uploadBlobUniforms.ts:189-192`), a split's kick is delivered as a click (`blobSimulation.ts:109`), and a click sets the mood to excited (`useBlobMood.ts`, `update`). Each line was read on `b172fbfed` and says what the design says. |
| "more pronounced, less shaded" (B2) | Fission stays at 0.8, `morphT` at 0.3 and the shadow off, and he is asked about the cadence. |
| Smooth, with inertia (B3) | Yes: each leg of the split leaves rest at no speed and stops; one pass of 4 %. |
| Row 121, row 122 | Both read. `row-122.patch` is the file the train cites (sha256 `9cdbc9ee…`, checked). The design took the patch without answering the question row 122 left it, whether the body should paint the seed's own lightness. Its answer is now written in §5: no, the ramp is the site's. |

This seat's own reading of the mock, with the page five minutes old and the pointer coming over a pane: today's pane changes 9 to 15 % of its area in one frame and the design's 1.5 to 1.6 % (`shots/review-before.json`, `shots/review-after.json`). That is the stand-in comparing its two panes, as the design says, and the film of the real hero stays the witness (9.25 % in one frame at a split).

**Finding 3: the stand-in.** Every figure for the design's own form is from the mock's engine, and the owner judges "substantial" and "larger" on a flat painting of the Blob, not on glass's shader. The design says so and makes a film the build's first step. His note says so too. Given his rule that a named thing is shown as itself, a film of glass's own Blob at 0.29, 0.365 and 0.17 beside color's values is worth making before he looks, if a seat can: the geometry needs no source change.

### 3 The thin line on a colour ramp (BM-5)

| His ask | Held? |
|---|---|
| "should not be fully circles" (C1) | Yes. |
| The thin capped line, "yes." (C2) | By his words. The frame he said yes to is unread by the design seat and by this one (both are fenced from the study). The design says where it may differ, and asks. |
| "capped and invisible, like your's just pulling the track" (C3) | Yes: a slit the band's height, an eighth of it wide. |
| The grow on use (C4) | The line grows as a knob does, to the band plus 8 px. The ramp's own ground stays on its box, which is BM-5's rule. |
| Nothing changes instantly | The mock broke it twice. Fixed. |
| Reduce Motion fades, never cuts | The design gave no form for a step. Added. |

**Finding 4: the mock cut where the design tweens.** A press on the ramp moved the line 214 px in one frame, and a site's ink changed from light to dark in one frame. §3 says a press travels on the press spring. The mock now does: the largest step of a 215 px travel is about 28 px, a drag keeps the finger, and the ink tweens over 200 ms.

**Finding 5: the un-inked line is faint in light.** In the page's colour on a hue ramp at a lightness of 0.72 it reads 2.1:1 to 2.6:1, under the 3:1 a value's only mark is owed, with about half the ring's painted area. color inks its marks from the colour under them (`ComponentSliders.vue`, `thumbInk`), so color is not at that figure; a bare spectrum slider is. It is in §6 and in his note.

### 4 Haptics (O-253)

| His ask | Held? |
|---|---|
| "integrate haptics into every element" (D1) | The table named its parts and left twelve of glass's interactive parts with no row. A rule by kind and the list of the unnamed are added; the lane reads each before it wires it. |
| "NO shortcuts. Full and grand implementations." (D2) | Each engine's route is named with its limits. The iPhone line was out of date (finding 6). No pattern has been felt on a device, which the design says and makes the lane's first step. O-253's placed loop (two proposals, an A/B on devices) was not run; this is one design. |
| "No workaround and no masking fallback" (D3) | The design refuses the hidden-switch route. That refusal now stands on the law alone. |

**Finding 6: the iPhone line.** The design, and the owner's note, said the hidden-switch trick "wouldn't reach your phone anyway", on one library's README at 3.1.1 ("apple patched it in ios 26.5"). Read today: that library is at 3.3.0 on npm, its README describes a transparent label over the control whose "label forwards the tap to the switch as a trusted click", and it carries no line on iOS versions or a patch. So the route may be open again, and nobody here has tried it. A law of his is his to waive, and his order asks for every element, so this is now the question he is asked, with the design's refusal as the default. The mock has a button built that way for his iPhone, so the fact is his to read in one tap.

**Finding 7: the table against its own rule.** "A haptic answers a hand", yet the dock's row fired on any fold (a dock folds by itself after idling) and the Toast row fires after the hand. Both are squared in §4.

## Fixes made in place

Mocks:

1. **discrete-slider**: the fill's end holds through a change of stop count (5.7 px and 5 px lurches to none).
2. **discrete-slider**: two frames of the ChatGPT app's slider under "Where it starts", from BL's measure, embedded so the page stays one file; both references named under "The one choice left".
3. **discrete-slider**: a kept stop under the pointer answers (the page's colour whole); the kept form has forced-colours and more-contrast rules.
4. **spectrum-line**: a press on the ramp and a key's step travel on the press spring; a drag keeps the finger.
5. **spectrum-line**: a site's ink tweens over 200 ms.
6. **spectrum-line**: under Reduce Motion a step dips, out where it is and in where it lands, 100 ms each way.
7. **haptics**: under Reduce Motion the tab's mark and the switch's thumb dip where both cut.
8. **haptics**: the solid button's press is the even shrink to 0.97 on the press clock, where its opacity changed in one frame.
9. **haptics**: the row "A borrowed tick", for the owner's iPhone.
10. **haptics**: a row's lit mark goes when its bars have played; before, a change of Reduce Motion replayed the last patterns.
11. **blob-body**: a new seed eases the palette in over 200 ms on the panes, the stills and the ramp bars, as glass's Blob eases its own; "Page open five minutes" restarts behind a 150 ms fade; each swatch takes a finger's reach.
12. **all four**: a press on the theme toggle tweens every colour (the plates, grounds and notes cut while the page faded); on a finger the page's buttons are 44 px tall.

Documents:

13. **OWNER.md**: the opening says what "if you say nothing" means (none is built before his yes; a default answers a question he leaves open), where it read as if silence built the default.
14. **OWNER.md §1**: the two references on the question, and that a swallowed slider at its last stop shows no dots.
15. **OWNER.md §2**: the satellites' cost (free about half as often); that the page can draw the shudder stronger than the film; that the colour change brings the hue onto his swatch and not the lightness.
16. **OWNER.md §3**: the un-inked line's faintness in light.
17. **OWNER.md §4**: the iPhone facts as read today; the question changed to the borrowed tick; the sound default kept and stated.
18. **discrete-slider/DESIGN.md**: the second reference in the header, §1 and §9, with the kept form's figures; §4's rule for the fill's end; §10's tolerance for the stop count (`1.5 / 0.1` is `15.000000000000002`); §11's changes.
19. **spectrum-line/DESIGN.md**: the ink's tween (§3), the step under Reduce Motion (§4), the mid-toned ramp (§6), §9's changes.
20. **blob-body/DESIGN.md**: row 122's question answered in §5; §9's changes.
21. **haptics/DESIGN.md**: §1's iPhone row, sources and refusal; §4's unnamed parts, the dock's row and the Toast line; §8's question; §9's added reading; §10's changes.
22. **ACCEPTANCE.md**: row A7 (O-254, which the brief names and the list lacked); the discrete slider's second reference in §6; value.js's taste list as §7.
23. **tools/probe.mjs**: one wait raised from 200 to 450 ms, for the palette's ease. **tools/review-probe.mjs** is new.

Every file this seat wrote or changed was linted with `register-lint.pattern`, with no hit.

## What stays open

1. **His four answers** (`OWNER.md`). The discrete slider's default is the contested one: his words and the ChatGPT app read as kept, iOS 27 and glass's marks as swallowed.
2. **The frame he said yes to** for the thin line is unread. A seat that may open value.js's study compares its page 1, variant B, with `spectrum-line/mock.html` before the note goes to him, or he is the comparison.
3. **Nothing has been in Playwright WebKit, Safari or on a phone**, and forced colours are unread in a browser. The mocks are stand-ins: no top-layer growth, no touch intent, no readout, no glass shader.
4. **The Blob on glass's own shader.** No frame of the design's form exists on it. The film is the build's first step; a film of the geometry alone could come before he looks (finding 3).
5. **The breath's clock has no row with the Blob lane.** The design routes it as a fix for the next 11.2.x and writes no patch; this seat writes only in this folder. The orchestrator files it, with `blob-body/tools/film-reading-cure.txt` as its witness.
6. **The fill the dots sit beside.** The slider designs assume BL's build: a default fill of `currentColor` on a ground at 16 %. release/11.2.0 fills with `--glass-capsule-warm` in light and the text colour at 22 % in dark. If 11.4.0's default stays there, the dots' figures are re-read, the kept form needs a site's ink on glass's own default, and the held ink step is a different sight. BM-5's lane settles which.
7. **The held default slider shows no ink step** on BL's default fill, as the design notes. BM-5's.
8. **Haptics has no device reading**: no pattern felt, the borrowed tick untried, the painted Switch untried. This seat checked the library's current release and the two WebKit bugs, which exist and say what the design says (259380, "Add support for <input type=checkbox switch>"; 285120, "haptic feedback for <input type=checkbox switch> should require user activation"; both resolved fixed). The Firefox line holds too (MDN's notes for Firefox 129: "The `Navigator.vibrate()` method has been removed"). The 3.1.1 README quote stays the design seat's reading.
9. **Haptics: twelve parts unread** against the table (§4's list).
10. **A vertical discrete slider** is not drawn or specified, and the dots' floor is written and not shown in the mock.
11. **The census rows for fourier, atlas and Home Assistant** were not re-read by this seat.
12. **F-36, the slide-to-confirm control**, is placed with B22 "beside BM-14's discrete slider" in the train's placement and was in neither brief. No design for it is here.
