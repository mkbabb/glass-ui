# Challenge to RULINGS-10: the owner's eye and restraint

2026-12-08, from 04:59 by this Mac's clock. Challenger seat, claude-opus-5-5 (asserted from my own system identity), in a seat once written for Fable; the owner's order of 2026-11-19 ("No fable usage for now") puts every seat on Opus. I wrote none of the rulings, the build, the measures or the verification. I ran no browser and no build, changed no source and staged nothing. I enlarged two crops of two strips with ImageMagick in the session scratchpad; nothing else ran.

**Read.** In full: `docs/precepts/restraint.md`, `RULINGS-10.md`, `verify-10.md`, `challenge-9-restraint.md`, `fold-9.md`, `ORCH-LINES-9.md`. `OWNER-READ.md:240-352` (the tenth section). BL `audit/INBOUND.md` O-275 (`:250`) and `:585-640` (the owner's 11:40, ~11:45 and 21:25 words with their entries). BM `study/choices/CHOICES.md` choices 3, 5, 8, 9, 21, 34, 35 and 36 to 45, and the conflicts list; `RULING-2026-11-23.md:1-60`. `design/dock-linger/LANDING.md:1-30` and `ROOT.md:93-99`; `design/capsule-fission/LANDING.md` (the law and the seam lines, `:139-158`); `design/run-centre-1121/LANDING.md:185-196`; `driver/release/land-1122/LANDING.md:155-210`, `:465-480`. `RULINGS-2.md:74-75` (RU-13), `RULINGS-6.md:192-194`. Memory notes on gates, execution discipline and outward prose. On `bl/dock/wi8` (worktree head `413bf02d4`, src at `fd6dc77cc`), read only: `styles/run.css:1-140`, `:440-500`, `:700-830`; `styles/dock.css:230-320`; `styles/density.css:85-170`; `styles/controls/icon-button.css:1-200`, `tab-button.css:10-60`, `triggers.css:30-60`; `src/styles/glass/glass-capsule.css:88-130`; `composables/useDockBody.ts:255-300`; `composables/useDockRunMark.ts` (whole). With `git show`: v11.2.1's `icon-button.css:110-150` and the `--dock-control-press-bg` lines at v11.2.1 and `fd6dc77cc`.

**Strips opened**, every `-10` one: q5, q10 (grid, field, daraksha), q12, q14, q18, q19 (Chromium), q20, q21, q23, q25; and `owner-frame-120.png`. Enlarged at 3x: q18's first row and q23's canvas-tools row.

**What is a reading.** *Record* quotes a log, a strip label or a document. *Source* quotes code. *Pixels* is my look at a strip or an enlarged crop. *Arithmetic* is mine, on recorded or source numbers, with any assumption named. *Hypothesis* has no reading behind it.

## What survives

Eight objections: one blocking, two major, five minor.

Under this lens these stand:
- **The removals:** RU-191 (the fit memory), RU-192 (108 lines that compute a scale of 1), RU-194 (about −12 +8, and it restores 11.1.3's published cure), RU-201's removal of the safe inset inside a dock (the comment at `glass-capsule.css:92` calls that inset "the 10% band-aid the user rejected"), RU-205 (one name fewer) and RU-222 (one writer of the run's offset, 11.2.2's own loop out).
- **Additions with an asker:** RU-223 (the owner, 2026-12-06 21:33 and 2026-12-07 11:40), RU-226 (his sections, as a paragraph), RU-227 (a stadium, and the segment's edge on paper not drawn), RU-210's dip (choice 8 A, in the form challenge-9 objection 4 asked), RU-210's mark width (`useDockRunMark.ts:203-230` already carries x, y, w, h and r on its spring between seats; the change sends a same-seat resize down that path), RU-198 (forced by g5, published in 10.1.5, and O-427), RU-214 (the weakest step that shows), RU-212 (keeps 11.1.2's published size).
- **Records, harness and questions:** RU-189, RU-190, RU-195 to RU-197, RU-199, RU-200, RU-202 to RU-204, RU-207 to RU-209, RU-211, RU-215, RU-217 to RU-220, RU-228 to RU-234.

### 1. RU-224 with RU-27 and RU-225: the whole-seat window leaves blank plate at the run's ends, and the odd count makes it larger. Blocking.

- **What RU-224 promises.** "On a coarse pointer, a run that scrolls shows the largest odd number of whole seats that fits … at either end the run rests flush on its end seat … needs no new rule beyond RU-27's window counted odd" (`RULINGS-10.md:310`, `:314`). Its witness: "no empty plate past the reserve" (`:315`). RU-225 keeps 11.2.2's end rule: "at most the 4 px reserve of plate beside an end seat" (`:319`). Question 31 tells the owner the carousel rests "flush at either end with nothing blank beside it" (`:553`), and the invitation's draft says "no blank plate beside the end page" (`:763`).
- **What RU-27 does on the branch.** *Source* (`run.css:446-466`): the window is `round(down, 100% − reserve + gap, pitch) − gap + reserve` with `justify-self: center`, and its own comment says: "What is left over, under one pitch, is room at the run's two ends inside the plate. A percentage cap is not counted in the run's own preferred size, so the dock still takes all the room its host gives." So the leftover is plate with nothing on it, split between the run's two ends. The run is flush inside its window, and the window is centred in a wider plate.
- **At 390, the owner's own case.** *Arithmetic*, on RU-224's own window (167 px from 11.2.2's witness, plus RU-139's 8 px: 175 px) and the coarse pitch (`run.css:118-119`: 44 + 0.5rem = 52 px): the cap rounds 179 down to 156 and returns 152 px. About 23 px of plate is left over, so roughly 11 to 12 px of blank plate lies beside each end of the run at rest. RU-225 allows 4. 11.2.2's own `ends.mjs` greens at most 12 (`land-1122/LANDING.md:192-193`).
- **At 430 to 440.** *Arithmetic, with one assumption*: the window grows as it does from 360 to 390 (149 to 167 px, `run-centre-1121/LANDING.md:191-192`, so 0.6 px a viewport px). At 430 the window is about 199 px. Three seats still fit and about 47 px is left over, some 23 px a side. That is the size of the blank the owner named at 21:25: 11.2.2's room read 23.5 to 24.5 px beside page 1 (`land-1122/LANDING.md:194-198`). Four seats fit from a window of 204 px, about 438 px wide. At 440 the odd count then drops the fourth seat and leaves about 53 px over, some 26 px a side. The odd count's worst case is two pitches less a pixel.
- **No reading exists.** No m9, m10 or s10 log reads the plate beside the run's ends under `data-run-whole` (grep of `MEASURE-9.md`, `MEASURE-10.md` and the rulings for "run-whole", "left over" and "empty plate"). The fault is on the tenth tip now, wherever RU-27's window applies.
- **What the owner sees.** The invitation's dock on his phone, open, with a band of empty glass between the divider and the first page and after the last. On 2026-12-07 21:25 he called that "blank to the left", and the 23:03 ruling cured it in 11.2.2.

*Remedy.*
- H reads the tenth tip's invitation-form page at 360, 390, 402, 430 and 440 now, with no source change: the plate beside each end of the run at rest.
- RU-224 says where the leftover goes. The restrained form is that the plate sheds it: the open dock is as long as what it shows. That is a new rule, so price it and give it its own plant. MEASURE-9's `g2-whole-length` shows a length in place of the percentage broke the host's cap lift, so the form needs a reading. "Needs no new rule beyond RU-27's window counted odd" is struck.
- The odd count stays only once the plate sheds the leftover. Otherwise it goes, and the current seat rests in the nearer middle slot where the count is even.
- Question 31 and the invitation's draft promise "nothing blank" only after the reading. Question 31's strips add 430 or 440, where the odd count first drops a seat that fits.

### 2. RU-224's "the plate's cut cap is the cue" brings back what RU-13 struck on "Rounded.", and RU-221 is silent on 11.2.2's cut cap at the merge. Major.

- **The sentence.** "The plate's cut cap is the cue where more lie beyond; no seat shows as a sliver" (`RULINGS-10.md:310`).
- **What the branch says.** *Source* (`run.css:818-821`): "W-I.8 R-1 (RU-13): the cut cap's writes to the plate are deleted. The carrier is the plate's only corner writer, in travel and at rest, so a pill is a stadium in every frame and at every scroll position." The only keyframes left in `run.css` are the run's own clip (`gl-dock-clip-*`, `:926-962`).
- **The rulings it reverses.** RU-13: "the cut cap leaves the plate. Evidence: the owner, five times: 'Rounded.'" (`RULINGS-2.md:74-75`). `RULINGS-6.md:193` says "RU-27 shows whole seats and RU-13 struck the cut cap, so nothing cues." Choice 40, ratified, has the default "no cue".
- **What the merge brings.** 11.2.2 reads "the progress of the plate's two cut-cap arms (0 is the rest corner)". At a flush end the plate's corner is 28 px, and the far end is cut to 16 px (`land-1122/LANDING.md:190-205`). RU-221's row for 11.2.2's end rule (`:284`) does not say the arms stay out. RU-225's witness reads "that end's cap at rest" (`:319`), which is a clause about a part the redesign deleted.
- **What the owner would see if it is built.** A dock whose far end flattens from 28 to 16 px whenever more pages lie beyond. It would not read as a stadium at every scroll position.

*Remedy.*
- Strike the sentence. RU-224 says that nothing cues, by choice 40 and RU-13.
- RU-221's row 1 adds: "11.2.2's plate cut-cap arms stay out (RU-13); the run's clip is the only scroll-keyed shape."
- RU-225's and `ends.mjs`' cap clause becomes "the plate's corner at its rest at every offset", with the arms back as its plant.

### 3. RU-221 carries 11.2.1's dwell fold whole: it is choice 36's other way, which the owner declined on 2026-11-23. Question 26 tells him he asked for it, and RU-221 plants his ratified rule as the fault. Major.

- **The ratified choice.** Choice 36 (`CHOICES.md:672`): "6 s for a site's dock and 3 s for a controls dock, every time". The other way is "a pause that grows, or less for a pointer that only brushes past". The owner's ruling of 2026-11-23: "Each choice on the board … takes the option it names as the default" (`RULING-2026-11-23.md`). Restraint, rule 1: "The latest ruling wins. An overruled ask does not come back."
- **What 11.2.1 shipped.** `dock-linger/ROOT.md:93-99` cites O-275 (2026-11-12, "It should persist a bit, based on dwell time too") and grows the wait with dwell. A brushing pointer gets 400 ms, and "from 12 s the six seconds". That is choice 36's other way. The landing cites no owner word after 2026-11-23, and INBOUND has none from the owner on dwell after O-302 (2026-11-12).
- **What the owner was told.** "These read well … A dock folds 6 s after you leave, and a controls dock 3 s" (`OWNER-READ.md`, tenth section). M0 will change that. Question 26 lists "the dwell fold" among "about 1,300 more lines of dock you asked for" (`RULINGS-10.md:549`). The daraksha draft announces "a dock now waits by how long it was used before it folds" (`:692`).
- **The plant.** RU-221's witness for the row is "plant: `linger()` returning the fixed six seconds" (`:280`). The behaviour the owner ratified is the one the harness treats as the fault.
- **The cost.** Most of `useDockState.ts`'s +160 code lines over 11.2.0 (RU-221's count, `:19`). dock-linger's patch is `useDockState.ts` +183 −33 and `constants.ts` +14 −4 (`LANDING.md:16-17`). Part of that is the keyboard-focus and Escape fixes (B1, B3, B11, B12, N25), which stand on their own.

*Remedy.*
- RU-221 names the conflict.
- Question 26 drops "the dwell fold" from "you asked for".
- A question goes to the owner: keep 11.2.1's growing wait, or return to choice 36's fixed waits. The fixed waits are his latest word and the smaller code, and dock-linger's keyboard and Escape fixes are kept either way. The row's plant becomes "the fold before its wait ends", which bites under either answer.

### 4. RU-193 and question 29: the strip that goes to the owner now is captioned as atlas's production. The default keeps a one-frame push without naming his word against it. Minor.

- **The caption.** `strip-q14-10.chromium.png` is captioned "atlas's figure header, this build". RU-193 says that strip "shows a different composition: a dock left in a row with no lift" (`:67`), while atlas's production docks lift themselves out of the row. RU-202 retitles q18 and recrops q19, but leaves q14's caption. Challenge-9 noted the same caption.
- *Pixels.* Folded, the dock shows two glyphs. Open, it shows four, and the legend (North-east, South, West, sources) sits 33 px further left, light and dark.
- **The question.** "Default: no change in 11.3.0; a dock left in a row still pushes it" (`:552`). Choice 35's B and C are not listed. Nor is the owner's own word: "hovering over cards/dashboard items should not shift the main cards or vizzes around, too", or the tween law ("Growing instantly … is not acceptable ever", restraint.md). The figure dock opens on hover, and the push lands in one frame. Choice 35 A was ratified without the "one frame" fact and on RU-136's premise, which line 8 struck.

*Remedy.*
- Caption the strip "a dock left in a row with no lift (atlas's production lifts it)".
- Question 29 lists A, B (opens over the row, covering 1,872 px² of the legend on the eighth build) and C (the row keeps the open dock's room). It quotes his hover word beside the default. The default can stay.

### 5. RU-201 and question 24: "a full disc around its icon" is not what the owner will see for square and diagonal glyphs. Minor.

- **The claim.** RU-201: the fill takes the whole seat, "2 px past a nine-tenths glyph on each side" (`:132`). Question 24 says "Icon buttons now show their hover and current fill as a full disc around the icon" (`:547`). Nine drafts carry the phrase.
- *Pixels and arithmetic.* In q23's canvas-tools row enlarged at 3x (the strip is at 1x: the plate reads 56 px), the grid glyph is drawn as a 30 px square. Its corners sit 21.2 px from the seat's centre, against the 40 px disc's 20 px radius. The pencil spans about 33 px on its diagonal. "2 px past" holds on the axes only. At the corners a square, table, panel or diagonal glyph meets or crosses its own highlight's edge. The glyphs are heavy, and the grid reads as a near-solid black square.
- **The owner's eye.** On a hovered or current square glyph, the disc shows as four crescents with the glyph's corners on its rim, a stamp the size of its coin. This follows from his ratified nine tenths (choice 41). It is the strip question 24 should show him, and none of the strips do.

*Remedy.*
- The q23 re-shoot (RU-201) adds the grid and pencil, hovered and current, enlarged.
- Question 24 says that a square glyph's corners reach the disc's edge.
- The drafts say "fills its whole button as a disc".

### 6. RU-213: the line sentence is a new measure priced at +5. Minor.

- **What it needs.** "A face is one line when every leaf box it shows (a seat, a field, a word) overlaps the tallest one on the cross axis" (`:220`). *Source*: `restRadius` today reads one computed corner (`useDockBody.ts:268-274`). The sentence needs a walk over every shown leaf and a layout read of each. "A word" is a text node, and its box needs a `Range` read. The budget prices "the line sentence +5" (`:531`). The +5 in RU-213 itself is the stadium answer's one value (`:222`), not the sentence.
- **Why it matters here.** "Dock seems like a mess with all of this complexity." The carrier otherwise never measures a posture it is not in (RU-17), and its root writes land on trigger frames only so that G-11's rest clause holds (`RULINGS-4.md:120`). A leaf walk at rest would be the first read there.

*Remedy.*
- RU-213 states its leaves as elements with no element child, so there are no text ranges.
- It reads them on the frame a face changes, beside the layer read that frame already takes, and never at rest.
- The budget counts the walk.

### 7. RU-216 quotes "is it still glass", which no one in the record wrote. Minor.

- *Record.* The phrase appears in `RULINGS-10.md:238` and `:240` only. It is not in INBOUND, CHOICES, OWNER-READ or RULINGS-2 to -9. The docs tree has it only in an AX hardening note and test titles, none the owner's. His words are "why is this dock so transparent" and "the dock is a bit too transparent".
- **Why it matters.** A ruling balances the owner's actual ask against a quotation he did not make. The identity reason exists without it: restraint, rule 3 ("His palette … glass … are owner rulings").

*Remedy.* Strike the quotation marks. The reason cites restraint rule 3 and choice 3 A, ratified with its stated cost.

### 8. The step-10 drafts break the owner's outward-prose rules. Minor.

- **"The last build"** appears in five drafts: atlas `:585`, Home Assistant `:619`, speedtest `:641`, value.js `:682` and keyframes `:727`. Home Assistant's also has "in a test of exactly your form". The owner's complaint on this word: "wtf is the "build" they know nothing of this". The rule: "No internal terms. Leave out … 'the build'."
- **Mike in the third person** in letters signed by Mike: "Mike is being asked about it" (atlas `:588`) and "Mike is choosing between 44 px buttons and larger ones" (the invitation `:763`). The rule is whole sentences in the first person.
- **"11.3.0, the dock release"** opens all ten drafts, where RU-232 (`:343`) supersedes "the dock release" for messages.
- **Internal terms.** "the goo" and "the theme seat … the seat that splits off" (daraksha `:693`), "The glyph seats" and "the faces seat" (Home Assistant), "the 6rem pre-mount seat" (gregg).
- **The sign-off** is "Thanks, Mike" on one line, where the rule gives "Thanks,\nMike".

*Remedy.* Before any draft goes, the step-10 seat rewrites these lines in Mike's first person: "In my last test…", "I'm deciding…", "button" for "seat", "11.3.0" alone, and the two-line sign-off.

## Dropped on the second reading

- **RU-224 shows one page at 360.** Dropped. run-centre's landing reads a 149 px window at 360 (`run-centre-1121/LANDING.md:191-192`), and with RU-139's 8 px that is 157 px. Three seats need 148 px plus the 8 px of reserve, so three fit, by 1 px. One px narrower, the odd count steps from three to one rather than to two. That is worth a line in the strip's label, not an objection.
- **RU-214 chooses the press step by a test's threshold.** Dropped. The weakest step that shows is the restrained direction, and 11.1.1 published that a press under Reduce Motion shows.
- **RU-198's +4 px makes the phone row more crowded.** Dropped. Phone seats are icons only (question 8), and the gap is forced by g5, published, and O-427.
- **RU-216's second blur value (11.2 px against 16).** Dropped. Choice 3 named that cost against his one-blur rule, and he ratified it.
- **RU-217 should default to 5 % in light.** Dropped. Choice 42 left 5 % to his eye on the strip, and the ruling sends him the readings that favour it.
- **RU-210's mark width as a new layout-property motion.** Dropped. The mark already writes its box on its spring between seats (`useDockRunMark.ts:178-230`). Nothing new is animated.
- **RU-223 carries capsule-fission's WebKit seam as printed.** Dropped. 22/255 on one column for one frame (`capsule-fission/LANDING.md:142`) is below what I can show he would see.
- **Question 31's "it glides a whole page at a time".** Dropped as an objection. A swipe is the platform's mandatory snap (`run.css:28-35`) and can pass several pages; only a reach glides on the spring. The wording should say so.
- **The new cells and plants** (RU-190, RU-193 to RU-195, RU-218 to RU-220, RU-224, RU-227, RU-228). Dropped. Each names a fault or a site it reads, and none hardcodes a roster that a later wave must hand-edit (the owner's 2026-07-13 word on gates).

## What the owner would see

- **q23.** On canvas tools, neither the current Grid nor the hovered Layers shows a fill. Draw's 32 px disc is the only mark, sitting behind a pencil that pokes past it. The glyphs are 36 px, heavy and black, the grid a near-solid square. On the worded docks the hovered and current pills are one shape a shade apart. The "Layers" tooltip is cut by the crop's edge.
- **q18 and q21.** In light the theme sun is a solid black eight-point star, the heaviest mark on the dock. In q21 this build's sun and search glyphs stand taller than "Settings" beside them. dials's selected 5Y in dark is a faint pill where today's is a dark thumb.
- **q10.** On the warm page in dark the third step reads as a brown band with the page muted under it, closer to a tinted card than to glass. On the grid page it lets 0.10 of the grid through against today's 0.22. On daraksha's ground the folded disc stands 1.08 off and nearly vanishes.
- **q14.** The legend jumps 33 px left as the dock opens and back as it folds, under a caption that says atlas's figure header.
- **q5.** Open at 56 px tall, the card (24 px corner) and the pill (28) are almost the same shape. The rounded dock (16) reads as a rounded rectangle beside two capsules.
- **q25.** At 28 px the tall dock reads as a card. As a stadium it is a wide lozenge 52 px wider.
- **q20.** The controls dock's glyphs are half their seat, the calmest marks on any strip, beside main docks at nine tenths.
- **Not in any strip.** The invitation's dock at 390 to 440 with the whole-seat window. By RU-27's own comment it rests with blank plate beside the run's ends (objection 1).
