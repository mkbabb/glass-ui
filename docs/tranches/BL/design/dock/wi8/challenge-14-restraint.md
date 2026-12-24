# Challenge to RULINGS-14: the owner's eye and restraint

**Seat.** An adversarial challenger, `claude-opus-5-6` (asserted from its own system identity), on Opus by the owner's order of 2026-11-19. Written 2026-12-24, 00:03 (`date`). I wrote none of RULINGS-14, the harness, the source or the measure. I ran no browser and no build, changed no source and staged nothing. This file is my only write.

**Read.** In full: `docs/precepts/restraint.md`, `RULINGS-14.md`, `ORCH-LINES-13.md`. In part: `verify-14.md` (from refutation 1's table to the end), `OWNER-READ.md:645-720`, `RULINGS-13.md` (RU-400), `RULINGS-12.md` (question 31, VEHICLES 7), `RULINGS-11.md` (RU-289), `design/v1200/PLAN.md:29`, `driver/resume/PAUSE-2026-12-05-zone.md:612`, `:689`, `logs/m14m/edge.chromium.json`. Source at `2abc8c061`: `GlassDock.vue:415-475`, `useDockBody.ts:600-700`, `dock.css:245-300`, `useDockRunMark.ts:14-60`, `segmented.css:174-240`, `useSelectionIndicator.ts:95-200`, `README.md:105-165`.

**Strips opened (Chromium).** q10-grid, q21, q23, q24 beside q23zpair, q29, q29-first, q31-360, q31-cap4.

*Record* quotes a file or log; *Source* quotes code; *Pixels* is my look at a strip; *Arithmetic* is mine.

## What the owner would see

- q29-first: a half-cut sliders icon in the open's first frames, and a palette cut by the glass's end in the fold's. RU-432 is right to retire B.
- q29, column A: the legend shifts aside when the dock opens. Question 29 says so.
- q31-cap4 at 320: an 8 px slice of the current page over the glass's round end. It is ugly, and no site draws it.
- q23, dials in dark: the selected 5Y reads plainly by its outline. I cannot see a weak side at the strip's size.
- q31-360: a stadium dock with round pages, a shape these rulings remove as an option.

## What survives

RU-432, RU-433 and RU-436 (33 lines and a false claim out), RU-434 and RU-435, RU-439, RU-440, RU-444 to RU-447, RU-448 and RU-450 (they retire more than they add), RU-452 to RU-460 but for the search tokens (objection 3), and RU-461 to RU-463. RU-460's inert seat has a site behind it, atlas.

## Objections

### 1. RU-437: the pixel cure rests on a precedent that says the opposite, and its fallback strengthens every outline in the dock for a fault that is not the ink's. Major.

- **The precedent is reversed.** The ruling puts the segment indicator "on whole device pixels, as RU-400 did for the run's mark". *Record*: RU-400's title is "The run's mark takes the seat's fractional box", and its plant is "the whole-pixel form, RED by 1.13" (`RULINGS-13.md:176-179`). This file's own Home Assistant letter says "The fill now takes the tab's exact width rather than whole pixels."
- **The file is wrong.** *Source*: the indicator's box is inline `width` and `translate` written by `useSelectionIndicator.ts:152-190`, which keeps "the fractional precision the rects carry" on purpose. `segmented.css` sets no measured box. A snap therefore goes into a script that every SegmentedTabs in the library and the dock's switcher share, and moves their marks up to half a device pixel off their tabs. The ruling names no gate outside the dock.
- **The ink is not at fault.** *Record* (`edge.chromium.json`): the dials' edge colour is 225, 214, 210 and the page dock's on the same ground 225, 215, 213. The page dock's lowest side reads 4.83 off the dock and 4.25 off the hover; the dials' median is 5.06 at rest, its 5th percentile 3.27. Only the straddled column is low. The next column reads 4.48 (verify-14, 2).
- **What the fallback would do.** *Source*: `--_dock-edge-step` feeds the one `--_dock-current-edge` (`dock.css:271-275`) that every current seat draws. Raising it makes Reports, Grid and Format starker too, where they already read 4.25 to 9.8 off a hover in dark. That adds outline everywhere to mend half a pixel on one control.
- **Remedy.** Strike the ink fallback and the RU-400 sentence. H reads each side by its strongest pixel column across the line's width, as well as by the present fixed sample, and prints both. If the strongest column holds 3:1 on every side, the line closes with 0 source lines and question 23 loses its "being fixed" sentences. If it does not, the ruling names `useSelectionIndicator.ts`, its other users and a fit gate (the mark within half a pixel of its tab) before S touches it.

### 2. RU-451 builds a new state for a composition no site has, reverses RU-289 without naming it, and removes every page from the dock. Major.

- **No need.** The ruling: "No site does this". The README already limits a phone dock to two capsule buttons (`README.md`, "Below 390 px a dock carries at most two capsule buttons"). RU-454 says the dock grows for nothing else.
- **It was already ruled.** RU-289 (`RULINGS-11.md:284-286`): where no whole seat fits, "the run keeps today's scroll, clipped inside the glass", with the README's limit, from the owner's own words, "it either needs to scroll or be re-designed to be more of a carousel". RULINGS-14's line 3 keeps every earlier ruling it does not name. It does not name this one.
- **Harder to use.** Hidden, the run leaves Home and four capsule buttons: no page can be reached and nothing says which page is current. Today's slice still scrolls. "No Tab stop is lost to a button nobody sees" also takes the pages from the keyboard.
- **The cost is not 3 lines of the same thing.** It takes the run, its room and the divider before it, and moves the glass's end (`windowOf`, the shed, `run.css`), and a width crossing the threshold drops the row with no tween ruled.
- **Remedy.** Not built; the README's sentence is the answer, which the ruling already accepts as its fallback. If the overhang past the glass is to be cured, that is RU-289's own clause ("nothing paints past the run's port or the glass"), a clip and not a mode. The cap4 cell, its strip and its two sentences leave question 31: the owner should not be asked about a dock nobody has.

### 3. RU-469 and RU-459: the search slot is already gone, so "its removal waits" means building it back, and the order deletes its tokens regardless. Major.

- **Source.** `useDockShellProps.ts:14`: "the dock has no search slot (it went with `useDockSearch`)". Commit `668e02a82` removed the slot, the helper and `search.css` (315 and 72 file lines at v11.3.1).
- **The gap.** RU-469 says that if gaggle's bar does not hold as a face, "the slot's removal waits for his answer", and prices it at "0 lines". Restoring it is code. The S order has no step for it, the ready list has no line for the cell, and RU-466 says no line but size is expected red. S8 deletes `--dock-search-shrink-start` and `-end` with no condition on the cell.
- **Why it matters to him.** The bar is his ask of 4 December, as the ruling itself records. PLAN `:29` puts the choice plainly: the letter carries gaggle's lines "or the slot comes back to 12.0.0".
- **Question 12** tells him "the slot stays until you say otherwise". On this build it does not stay; it is absent.
- **Remedy.** Add the cell to the ready list. State the failing branch: the ready commit waits, and the slot's smallest restored form is priced before S starts. Make the token deletion follow the cell. Question 12 says the new dock has already dropped the slot.

### 4. Question 29 tells the owner something that did not happen. Major.

- **The text.** "I told you that jump was fixed; only the glass had been."
- **Record.** The claim stands only in OWNER-READ's 22 December section. `PAUSE-2026-12-05-zone.md:689` says it "must be rewritten before it goes to him", and RU-436 says "nothing goes to him or to atlas from the old ones". The strips he was sent were the thirteenth harness's, on 19 December (`:612`), before that claim was written.
- **Remedy.** Strike the sentence; the rest of the text stands without it. If the orchestrator finds that the 22 December page did reach him, the sentence stays.

### 5. RU-438's gate cannot be met by a pressed tab in dark. Minor.

- **Source.** In dark the current fill is the hovered fill, both 5 % (`dock.css:253-276`). A tab a mouse presses is already hovered, so its fill does not change as it becomes current; only the edge does. The gate asks a 120 ms fill leg of "a tab in dark and light", and S may add up to 2 lines on a missing leg.
- **Remedy.** Read the dark fill leg on a seat made current with no pointer on it. On the pressed seat in dark, "no change" is the expected reading, and no line is written for it.

### 6. RU-442 and RU-443 spend up to forty takes on what the rulings say nobody sees. Minor.

- **The rulings.** RU-443: "Nobody sees 3.5 px arriving 20 ms early", then ten takes alternating with the thirteenth's. RU-442: with the one-row margin applied, both takes (34 and 35 ms against 34, rows of 8.3) already pass; then ten takes on each of two builds.
- **Remedy.** RU-443 is printed and closed now. RU-442 applies its margin, and the fifteenth's whole measure, which reads the cell anyway, is the confirmation. A take past the margin there reopens it.

### 7. Question 31's strips show the dock shape that VEHICLES 7 removes, and VEHICLES 7 no longer says whose docks change. Minor.

- **Pixels.** Every q31 frame of this build is a stadium with round page buttons. A default dock in 12.0.0 has a 10 px corner and rounded-square buttons, as q23 shows. Nothing on the q31 strip I opened says so, and RU-462 corrects only the order of its rows.
- **Record.** RULINGS-12's VEHICLES 7 (`:684`) named the sites that ask for the round dock: gregg, gaggle's newer line, speedtest, Home Assistant, fourier and the invitation. The rewrite drops them, so he is asked to approve a change without being told that six sites' docks go from round ends to a 10 px corner unless each sets the token.
- **Remedy.** Shoot one q31 row at the default corner, or label the strip as a dock that keeps round ends by its token. Put the site list and the 10 px back in VEHICLES 7. The default stands: his order of 15 December asks for "pills not fully rounded".

## Dropped on the second reading

- *RU-432 leaves the neighbour's one-frame move, against "hovering … should not shift the main cards".* B's faults are worse and measured, the published dock does the same, and question 29 says it plainly.
- *RU-439 ships a plate that reads as a brown card.* His words are "why is this dock so transparent", and question 10 gives him both steps with a strip.
- *Question 24 keeps a box in a box.* It now names the cause and both ways out.
- *RU-456's 54 lines.* They are published cures.
- *The letters' "set `--radius-dock: 999px`" keeps the pill alive.* It is one existing token and each site's choice.
