# glass-ui 11.2.1: the landing, part three

Build seat, `claude-opus-5-5`, round 1, 10:18 to 12:21 EST on 2026-12-07 by this Mac's clock,
round 2, 12:37 to 12:47 (below, "Round 2"), and round 3, 12:57 to 13:16 ("Round 3"). This
part lands the capsule's race-mark row from part two's close, then the three lanes in the order
their records give: rings (focus rings and inks, twelve rows), the Chip flood (one row) and the
item-70 fixes (four rows), each with its ruling's fixes. Then the CHANGELOG, the boot graph and the ratchet, and the head's reads.

## The branch

- `release/11.2.1`, in the worktree `/Users/mkbabb/Programming/.glass-release-1121`, from the head
  part two left, `63f2dc716`. Nothing on the branch was amended, moved or dropped.
- 24 new commits on top: round 1's 21, to `fbd940fd7`, round 2's CHANGELOG cure, `d33b59362`,
  and round 3's two, `a1b2a008c` and `72e05af35`. The head is `72e05af35`. The worktree is clean
  (its ignored `dist/` and `dist-demo/` are the head reads' builds).
- Nothing is pushed, tagged or published.

How it was put together:
- In part one's scratch tree, `../land-1121/trees/stack`, on branch `land3f` from `land2r3`
  (`072e1c7`, whose tree equals `63f2dc716`'s outside `docs/`). Messages are in site words with no
  internal ids (`~/.dev-logs/glass-1121/land3/msg/`). The author is Mike Babb on every commit.
- The series went to the release branch by `git format-patch --binary` and `git -C <worktree> am`
  (`~/.dev-logs/glass-1121/land3/patches/`, 21 patches, none touching `docs/`). Outside `docs/`, the release head's tree lists the same 1,709 paths and blobs as `land3f`'s, and `63f2dc716`'s the same 1,704 as `land2r3`'s (`git ls-tree -r`, docs left out, compared by checksum).
- Each lane's rows were applied with `git am` from its record, and each row the ruling changes was
  changed in its own commit's place (the race row, the Chip row, the static dock and Escape), so
  every fix sits in the row it belongs to. The as-cut rows are kept on scratch branches:
  `land3-chiprow` (the Chip row as its lane cut it, over rings) and `land3-escrow` (Escape as
  cut), the trees of the as-cut reads, and `land3-r702` (the static dock as cut; the landed row
  differs from it in 2 files, 21 lines in and 64 out). Nothing was read over `land3-r702`: the
  landed row's browser test is the static dock's witness.

The lanes' patches, as read: rings `cure.patch` sha256 `40c12c041b7bba99…`, the Chip flood's
`21f804dfdd7e4eeb…`, the item-70 fixes' `6a3d937f86543e49…`, part two's critic's
`capsule-race-cure.patch` `f85f2307129d16ed…`, each the hash its ruling names.

## The commits

Patch ids (`git patch-id --stable`) say which rows landed as their lanes cut them: rings' twelve
rows, the Slider's touch target and the caption-floor test are each byte for byte their lane's row
patch. The race row, the Chip row, the static dock and Escape carry their rulings' fixes (below).
"Units" are the row's own cases; "cells" are the browser witnesses, read in Chromium and Playwright
WebKit on pages built over `63f2dc716` (base) and over the head (`land3f`), and for the Chip row
and Escape over the row as its lane cut it.

| # | Commit | Row | Witness | State |
|---|---|---|---|---|
| 1 | `790b07b54` | the capsule's race mark: part two's critic's patch with N1 | units: `GlassDock.click-integrity`, 16 cases; cells: `hold` (the held dock) and `long` (a finger's long press) | landed with its fixes; 3 new cases red on the base, 16 of 16 on the head; both cells red on the base and green on the head in both engines |
| 2 | `073ff6beb` | rings 137: every faint-shadow ring is an outline | cell `rings` (every atom's ring over four grounds), and under forced colours | landed as cut; red on the base, green on the head |
| 3 | `317a5942a` | rings 138: a ring follows its control's round shape | cell `rings` (the radius, the pager dot) | landed as cut; red on the base, green on the head |
| 4 | `0f8134cdf` | rings 140: every ring in `--focus-ring-color` at full strength | cell `rings` | landed as cut; red on the base, green on the head |
| 5 | `dcb0fa0c6` | rings 139: a scroller's and a tab's ring show whole; a pointer pick leaves no ring | cells `rings` (SegmentedTabs, FadingScroll) and `pick` | landed as cut; red on the base, green on the head |
| 6 | `6a5aa8267` | rings 141: the light glass Dialog's words | cell `dialog` | landed as cut; red on the base, green on the head |
| 7 | `21668b7c3` | rings 142: a disabled Switch recedes | cell `states` | landed as cut; red on the base, green on the head |
| 8 | `e04362622` | rings 143: the light Chip, the icon Chip's glyph, a static Chip's tone | cell `chips` | landed as cut; red on the base, green on the head |
| 9 | `25461c684` | rings 144: a pressed quiet Button shows it is on; a sort header answers a pointer | cells `q` and `qc` (a quiet toggle on against off), `r5` (its fill fades); the sort header's hover is rings' `press` cell, not read again | landed as cut; red on the base, green on the head |
| 10 | `b45d5e550` | rings 147: the Button's colours fade under Reduce Motion | cell `r5` (fill and ink, Reduce Motion) | landed as cut; red on the base, green on the head |
| 11 | `9a62996a3` | rings 145: the Badge's md step, and the inks that read | cells `q`, `qc` (destructive quiet and text, disabled), `inks`, `chips`, `marks` | landed as cut; red on the base, green on the head |
| 12 | `ad72ae71c` | rings 235: forced colours | cells `fc`, `rings` under forced colours, `disabled` and `slidefc` (Chromium) | landed as cut; red on the base, green on the head |
| 13 | `8967ead83` | rings 236: every ring fades its ink | cells `r5` (`ring`) and `r2` (every ring, frame by frame), Reduce Motion and motion | landed as cut; red on the base, green on the head |
| 14 | `ee3a2923c` | the Chip flood, with S1 (the dark wash at `inset: 0`) | cells `profile`, `words`, `hwords`, `step`, `house step`, `edge`, `motion`, `hfade`, `forced` | landed with S1; red on the base and green on the head; `edge` red on the row as cut and green on the head in dark |
| 15 | `156ef0ec5` | item 70: a static dock's controls on the card, with S4 | browser test `dock-static-nested`; cell `dock` | landed with S4; test red on the base and green on the head in both engines |
| 16 | `f26827dc1` | item 70: the Slider's 44 px touch target | browser test `slider.touch-target`; cell `slider` | landed as cut; red on the base, green on the head |
| 17 | `b9f16c85f` | item 70: one Escape per layer, with S2 | units `layer-escape` (8 cases); cells `escape`, `escape2` | landed with S2; units 8 red on the base, the 3 new cases red on the row as cut, 8 of 8 on the head; `escape` red on the base and green on the head, `escape2` red on the base, `tip` and `nest` red as cut, all green on the head, both engines |
| 18 | `d1f1e90bb` | item 70: the tab caption's 14 px floor (a test) | browser test `segmented-tabs.caption-floor`; cell `tabs` | landed as cut; green on both trees (it holds what 11.2.0 already does) |
| 19 | `473313874` | the CHANGELOG | the diff touches no line under `## [11.2.0]` | landed |
| 20 | `b7d58d3ea` | the boot graph's byte ceiling, 495 to 496 KiB | `boot-graph` gate, 14 of 14 on the head | landed |
| 21 | `fbd940fd7` | the ratchet, 3258155 to 3274331 | `verify:package` CLEAN, equal | landed |
| 22 | `d33b59362` | the CHANGELOG cure, round 2: the ring line's light figure and Escape's reach | the diff touches only 11.2.1's section; register lint and the shipped-prose patterns clean | landed |
| 23 | `a1b2a008c` | the CHANGELOG cure, round 3: the ring lines name most rings, and the inks say which way they move | the diff touches only 11.2.1's section; register lint clean; the shipped-prose test 6 of 6 | landed |
| 24 | `72e05af35` | the CHANGELOG cure, round 3: a static dock at rest, and an untoned Chip's figure | the same | landed |

## Round 3: the critic's two items, and two of its notes

Round 2's critic (`critique.md`, "Round 2") found that the landing holds after two more fixes, both
in 11.2.1's CHANGELOG section. No commit on the branch may be amended, so both are cured in one new
commit on top, `a1b2a008c`, as the critic asked. It changes only 11.2.1's section of
`CHANGELOG.md`, 26 lines in and 23 out, and no line under `## 11.2.0`
(`tools/changelog-r3.py`, which refuses any edit it cannot find once above that heading).
- **B1, the rings' lead.** The lead said "every focus ring is an outline in `--focus-ring-color`
  at full strength, and it fades in and out". Its own entries take that back: `.input-pill`'s ring
  is still a faint shadow, the music staff's window and the Blob's ring keep their own ink, and the
  dock's ring and the Blob's ring still appear at once (the dock's rule,
  `.dock-icon-button:focus-visible` in `dock/styles/index.css`, sets its outline with no
  transition). Now:
  - the lead reads "most focus rings are outlines in `--focus-ring-color` at full strength, and
    they fade in and out". I chose "most" over "glass's ... but for the few the entries name"
    because an invalid field's ring, an outline in `--destructive`, is not in
    `--focus-ring-color`, and no entry names it;
  - the reduced-motion lead reads "a ring on a dock's plate" for "a dock's ring", as its entry's
    heading does ("Under reduced motion a ring on the dock's plate fades with the dock"), so it no
    longer reads against the fade entry's "the dock's ring ... still appear[s] at once";
  - the fade entry's heading reads "Glass's focus rings fade in and out", parallel to the
    full-strength entry's "Glass's focus rings are drawn in ...", and its body takes the plural
    ("where they appeared", "They still fade"). Its last sentence still names the dock's ring and
    the Blob's;
  - with it, the critic's N4: the shadow rings' heading reads "The focus rings drawn as a faint
    shadow are outlines", plural, since its list names them; rings' record has `.input-pill`'s as
    the last 30 % shadow ring in `src`, and the full-strength entry names it.
- **B2, "darker" in dark.** The lead and the controls entry said a disabled `Button`'s words and a
  `Slider`'s marks are darker. The row sets the disabled ink to the page's ink at 0.6 (it was 0.5)
  and the marks' default to `var(--foreground)` (it was 34 %), in both schemes, so in dark both get
  lighter: this landing's dark readings are 3.71 to 4.24 / 4.63 to 5.48 for the disabled words and
  2.70 / 13.09 for the marks off the range (base / head). Now:
  - the lead reads "a disabled `Button`'s words and a `Slider`'s marks are darker in light and
    lighter in dark, and a destructive quiet or text `Button`'s words are darker in light";
  - the entry reads "A disabled `Button`'s words take more of the page's ink and a `Slider`'s marks
    take all of it, so both are darker in light and lighter in dark, and `LabeledField`'s
    description is darker in light", and adds "A site's `--value-mark-color` still sets the marks"
    (the default is private, `--_value-mark-default`, and the public token outranks it), so a dark
    site that wants fainter marks has the token.
  - No letter says "darker" for these: value.js's and fourier's say the marks are "drawn in full
    ink", which holds in both schemes, and atlas's "darker in light" is LabeledField's.
- **The second commit, `72e05af35`: the critic's N1 and N2.** Both are CHANGELOG claims the release
  does not keep, so they are cured too, in a commit of their own on top, 5 lines in and 5 out
  (`tools/changelog-r3b.py`). I read N1 in the code: in a static dock the plate sets
  `--glass-level: 1`, and a pointer hold mounts the grasp carriers inside `.dock-plate`; the grasp
  carrier's filter is `blur(calc(var(--glass-grasp-radius, var(--glass-blur-resting-radius)) *
  1.625 * var(--glass-level)))`, and the static rule sets `--glass-blur-resting` to `none` but not
  its radius, so a held control blurs the opaque plate under it while held. The page behind the
  dock is not seen. The lead now reads "and at rest nothing in it samples a backdrop", and sci's
  letter "at rest nothing in it blurs a backdrop". The entry's "nothing in the dock samples what is
  behind it" stands, since the plate is opaque. Holding the carrier at level 0 in a static dock is
  a code change, booked for the tenth dock pass. N2: "its words read 4.6:1 on a card" is an
  untoned Chip's figure (4.64 in Chromium, 5.21 in WebKit); a toned one reads 3.94 to 4.24 in
  Chromium and 4.73 in WebKit. The line now reads "an untoned Chip's words read 4.6:1 on a card".
  The toned Chip stays the owner's question below. keyframes' letter keeps "4.6:1": its readout
  Chips carry no tone (`SequenceTarget.vue`, `SpringTarget.vue` on its `origin/master`).
- **The letters.** fourier's letter said its focus rings fade in and out with no word of the
  dock's, and fourier's docks are glass's (`AppDock.vue`, `StageDock.vue` and four more), so it
  now says "The dock's ring still cuts", as value.js's, keyframes' and daraksha's do. daraksha's
  bullet opened on "Every glass ring fades" and ended on "The dock's ring still cuts"; it now opens
  on "Glass's rings fade". The rest of this bullet as first written was wrong, and round 3's
  critic (`critic/r3/consumers.txt`) corrected it at the close: value.js mounts glass's Blob with a
  press label (`HeroBlob.vue`), whose ring reads the token but cuts, and an invalid glass Input
  (`GradientStopInspector.vue`), whose ring is in `--destructive`. atlas mounts glass's dock
  (`Dock.vue`, `VizPlate.vue`), and so do gaggle's branches that carry glass (`host-wk10`,
  `site-r-w6`). The three letters now say so, and so does `SITES.md`'s opening list.
- **What stays as it was.** Five commit subjects already on the branch say "every":
  `073ff6beb` ("every focus ring that was a faint shadow is an outline"), `0f8134cdf` ("every focus
  ring is drawn in --focus-ring-color at full strength"), `8967ead83` ("every focus ring fades its
  ink in and out"), `ad72ae71c` ("every ring takes the system ink") and `f26827dc1` ("every Slider
  thumb"). The first three claim what B1 takes back; the brief keeps every commit on the branch as
  it is, so they stand, and the CHANGELOG is what a site reads. Critic's N3 (a `dismiss="locked"`
  Dialog marks from reka's `window` listener, after a page listener added before it opened): the
  CHANGELOG's sentence holds for a free Dialog; recorded, not changed.
- **The boot graph and the ratchet stand.** Neither commit changes a file outside `CHANGELOG.md`,
  which is not in the pack. The head's reads ran again (below).

## Round 2: the critic's two items

Round 1's critic (`critique.md`) found that the landing holds after two fixes, both in sentences of
the CHANGELOG commit. No commit on the branch may be amended, so both are cured in one new commit
on top, `d33b59362`. It changes only 11.2.1's section of `CHANGELOG.md`: 10 lines in, 6 out, and
no line under `## 11.2.0`.
- **B1, the ring line's light figure.** "and 8.5:1 and up in light" now reads "and 4.5:1 and up in
  light". The 8.5 was row 140's figure for the main family (8.54 and up), written before rows 138
  and 139. The lowest light rings on the head are SegmentedTabs on the glass sheet (4.83 in
  Chromium and 6.98 in WebKit in this landing's `rings` cell, 4.52 in rings' record) and the pager
  dot (5.22 in rings' record). Each reads 4.5:1 or more. No letter carries the figure.
- **B2, Escape's reach.** A glass Dialog or Sheet is not on the hook, so its Escape goes unmarked.
  The lead now reads "one Escape closes only the `Select`, `Popover`, menu, `Command` list or
  `Tooltip` on top (a submenu closes with its menu), and marks the key for the page", and the
  entry's bold heading names the same five. The entry adds two sentences: "An Escape in a submenu
  closes its menu with it", which is the `escape` cell's reading (the submenu and its menu close,
  the panel stays), and sci's letter's own, "A glass `Dialog` or `Sheet` does not mark its Escape
  yet, so a page listener under one still hears it."
- **Why a new commit.** The brief keeps every commit already on the branch as it is, so 11.2.1's
  CHANGELOG lines are now in two commits, `473313874` and `d33b59362`. It was cut on the scratch
  tree's `land3f` (`aebc280`) and taken to the branch with `git am`
  (`~/.dev-logs/glass-1121/land3/patches-r2/`), as round 1's were.
- **The boot graph and the ratchet stand.** The CHANGELOG is not in the pack: of its 929 files the
  only Markdown is `MIGRATION.md` and `README.md`. No script, demo page or source module reads it,
  and the one test that does, the shipped-prose test, reads the 11.0.0 entry.
- **The witnesses stand.** Outside `docs/` and `CHANGELOG.md`, the head's tree lists the same
  1,708 paths and blobs as `fbd940fd7`'s, and outside `docs/` the same 1,709 as `aebc280`'s
  (`git ls-tree -r`, compared by checksum). Every browser witness round 1 read on pages built over
  `land3f` reads this head's source. The head reads ran again on `d33b59362` (below).

The critic's notes:
- **N1** (the static dock's "a choice still shows"): not changed. sci's letter says how the
  segment stands out (its label, its lifted shape and its shadow); the owner's question and the
  11.3.0 booking stand.
- **N2** ("8:1" for the light glass Dialog's words): not changed. The head reads 7.93 to 8.26,
  which is 8:1 to the nearest whole ratio.
- **N3** (the record's "as `[data-surface="opaque"]` does"): the S4 bullet below now says what the
  static dock shares with the opaque rung.
- **N4** (the Escape unit file leaks a mounted wrapper across cases when one fails): recorded, not
  built. The red reads stand as recorded: the hover case fails as cut only when the file runs
  whole.
- **N5** (an inline `Command` marks every Escape on its page while its list is mounted): recorded
  beside the held-open Popover and the shadow-root notes below, not built.

## The race-mark row (part two's ruling at its close)

Part two's round-3 critic found two holes in the mark that keeps a hover's press off the capsule:
under Reduce Motion the mark did nothing, since the rule read only `data-morphing` and a reduced
open never sets it (the seats fade in under `data-fading`); and a finger's long press raised the
mark with no hover behind it, so the next tap on a capsule seat landed on the dock. Its patch cures
both. The row is that patch with N1:
- **B1.** `capsule.css`: `.glass-dock[data-capsule][data-press-race]:is([data-morphing],
  [data-fading]) > .dock-controls > .dock-capsule { pointer-events: none }`.
- **B2.** `useDockClickIntegrity.ts` records whether the last pointer the root saw was a finger
  (`onPointerMove`, `onPointerDownCapture`) and marks no race under one.
- **N1, built.** The mark is written only on a dock with a capsule. It is one condition on the
  write, so it sits there: `markRace(!flipByPress && !!flipAt && !pointerAtTouch &&
  rootEl.value?.hasAttribute("data-capsule") === true)`. The header comment says the root of a
  dock with a capsule carries the mark. A third unit case holds it: a dock with no capsule,
  hover-opened after a move, never carries `data-press-race`.
- **The CHANGELOG line, narrowed.** The capsule paragraph now reads: "While a hover is still
  opening the dock, and with Reduce Motion on while the capsule's seats fade in, a press where the
  pointer rested reaches no capsule seat, so a menu or select in the capsule stays shut; with
  motion on its click is dropped, as a run seat's is. A press after the pointer moves reaches the
  seat under it, and so does a finger's tap on a dock a long press opened." A run seat's click
  under the same press passes under Reduce Motion, as in 11.2.0 (the critic's read of the code),
  so the parity is claimed with motion only. The letters take the same narrowing (`SITES.md`,
  "Changes to part two's letters").
- **S1, the record.** Every `place=end` cell in part two's records (the press tables, `expandpress`,
  `menupress`, S5's correction) is a dock centred in a row 120 px short of the viewport's end, not
  one held at its end: the dock centres itself in its box with auto inline margins, so at 1440 its
  folded face spans 614 to 705 and the open capsule rides out from under the point. Those readings
  stand for that geometry. The held cells (`place=hold`, a wrapper sized to the dock at the end of
  its row, so the open dock's trailing edge stays where the folded dock's stood) are this row's
  witnesses (below).
- **S2, routed.** A tap from a touch laptop's finger on a capsule seat during a morph that a
  resting mouse started still lands on the dock: no move precedes a touch press, so the mark
  stands, and the press is hit-tested before any listener could lift it. No rule keyed on the mark
  reaches it. It goes to the tenth dock pass, with the run's menu half.

### The race row's witnesses

The page is part two's round-3 critic's (`tools/pages/cpage`, with its `place=hold` and
`expand=hover` switches), built over `63f2dc716` (`cpage-base-dist`) and over the head
(`cpage-head-dist`). The probes are the critic's `holdpress.mjs` and `longpress.mjs`
(`tools/race/`), run on both trees in each engine: eight held-dock contexts (light and dark, 1440
and 390, with motion and with Reduce Motion), each a menu, a select and a popover seat pressed 0,
40, 80 or 120 ms after the flip or 120 ms after the pointer arrived; and four long-press contexts
(390 and 1440, a hover dock and a press dock), each a real tap on the capsule's `theme` seat and on
a card seat 120, 200 and 280 ms after the long press's flip. Tables: `python3
tools/race/holdtable.py readings/race/hold-*.json` and `longtable.py readings/race/long-*.json`.

**Held at its edge** ("acted" is a menu or list opened, a popover shown, or a capsule click):

| engine | context | base: acted (under full strength) | head: acted (under full strength) | head: when, and the seat's opacity |
|---|---|---|---|---|
| Chromium | light-1440, dark-1440, light-390, dark-390, with motion | 0 of 15 each | 0 of 15 each | - |
| Chromium | light-1440 under Reduce Motion | 15 of 15 (12), at 18 to 140 ms, opacity 0 to 1 | 3 of 15 (0) | 138 to 163 ms, 1.00 |
| Chromium | dark-1440 under Reduce Motion | 15 of 15 (12) | 3 of 15 (0) | 136 to 139 ms, 1.00 |
| Chromium | light-390 under Reduce Motion | 15 of 15 (12) | 3 of 15 (0) | 137 to 140 ms, 1.00 |
| Chromium | dark-390 under Reduce Motion | 15 of 15 (12) | 3 of 15 (0) | 139 to 140 ms, 1.00 |
| WebKit | the four with motion | 0 of 15 each (one base cell at dark-390 and one head cell at light-390 errored on load) | 0 | - |
| WebKit | light-1440, dark-1440, dark-390 under Reduce Motion | 15 of 15 (15), at 5 to 126 ms, opacity 0 to 0.90 | 0 of 15 | - |
| WebKit | light-390 under Reduce Motion | 13 of 13 (13; two cells errored on load) | 0 of 15 | - |

- Red on `63f2dc716` and green on the head in both engines: under Reduce Motion every press where
  the pointer rested reached a capsule seat drawn at nothing on the base; on the head none does
  while the seats fade in. The three Chromium cells that act on the head press at 136 to 163 ms,
  after the 140 ms fade has ended and the seat is whole, as the critic's cure read; WebKit's fade
  still runs at 125 ms, so no WebKit cell presses after it.
- With motion on, both trees read 0: part two's row holds the morph, and this row does not change
  it.
- Errors: four cells of 480 timed out on `page.goto` or wedged (the probe's 60-second watchdog), as
  in the critic's WebKit run; the context's other cells read.

**A finger's long press** (each tap: ms after the flip, what lay under the point, the capsule's
opacity, whether the tap landed on the seat):

| engine | tree | `theme` (a capsule seat), at about 125, 207 and 285 ms | a card seat |
|---|---|---|---|
| Chromium | base | the dock, the dock, then the seat once the morph ends: 2 of 3 lost, in all four contexts | 3 of 3 land |
| Chromium | head | 3 of 3 land (0.57 to 1.00), in all four contexts | 3 of 3 land |
| WebKit | base | 2 of 3 lost, in all four contexts | 3 of 3 land |
| WebKit | head | 3 of 3 land (0.62 to 1.00), in all four contexts | 3 of 3 land |

**Units** (`GlassDock.click-integrity.test.ts`, happy-dom, `tools/units-race.sh`): 16 of 16 on the
head; with the row's two source files put back as `63f2dc716` has them, the three new cases fail
(the Reduce Motion fade, the long press, the dock with no capsule) and the other 13 pass
(`readings/units/race-green.log`, `race-red.log`).

## Rings: twelve rows, and its ruling's record fixes

The twelve rows landed as round 5 left them, in its order (137, 138, 140, 139, 141, 142, 143, 144,
147, 145, 235, 236), each with its round-5 message rewritten in site words. They share no file
with the race row. The ruling's fixes are to the record and the letters:
- **The blocking sentence.** Rings' "Not run", third bullet, said its build seat read the ring's
  fade in WebKit. It read it in Chromium only; the WebKit read is its round-5 critic's
  (`../../design/rings-1121/critic-r5/readings/webkit-ring.json`: the ring fades in and out with 5
  mid frames each way, light and dark, with and without Reduce Motion; on the base it cuts). This
  landing read the fade again in both engines on the head (below, `r5`, cell `ring`).
- **S2.** fourier's gallery batch delete (`GalleryView.vue:613`, a primary destructive Button)
  joins the destructive primary and secondary Buttons the owner's question names, and fourier's
  letter now lists it beside the red confirms whose words this release does not change.
- **N1.** The head this landing reads is `d33b59362` (base `63f2dc716`). Round 1 read
  `fbd940fd7`; the two differ only in `CHANGELOG.md`.
- **N2.** The Chip flood's patch is `21f804df…`, the hash its round 3 left (09:01 or later).
- **N3.** Rings' B2 bullet, "The destructive primary and secondary Buttons' words read the same on
  the base as on the cure", holds but for the light Dialog: there they read higher on the head,
  since the light glass Dialog's plate now frosts halfway toward the card (the row for the glass
  Dialog's words). The booked row's table and rings' ROOT already said so.
- **Booked, not built.** A text Button's hover underline, which cuts in one frame under Reduce
  Motion on the base too, goes to the next reduced-motion round with the CardHeader title and the
  Switch thumb's travel. The fix is to keep the line drawn and fade `text-decoration-color`.
- With 142 in, 11.2.1's reduced-motion lead says "a Switch's thumb as it slides", as rings'
  record asked.

### Rings' witnesses

The page is rings' witness page (`tools/pages/rw`), built over `63f2dc716` (`rw-dist-base`) and
over the head (`rw-dist-head`). The probes are rings' round 1, 2, 4 and 5 probes (`tools/rings/`),
with two changes: round 5's keyboard step presses Alt+Tab in WebKit, where Tab skips a button (the
cause of rings' empty WebKit `ring` cell), and rounds 1 and 4 scroll each atom to the middle of the
view before its screenshot, since at 390 the clip fell outside it. Chromium 149.0.7827.55 and
Playwright WebKit 26.5, headless, one browser per run, a fresh context per tree and scheme. The
summaries are rings' own scripts with "cure" read as "head" (`tools/rings/sum/`), and
`r1-digest.py` and `r2-digest.py`, which fold a cell into one line per tree and ground.

**Every ring at rest after a keyboard focus** (137, 138, 140 and 139's two; cell `rings`, 19
atoms over four grounds: the page, a card, a tinted card and a glass sheet; the figure is each
atom's median arc ratio, the lowest and highest over the atoms; the hue thumb and the Timeline mark
are left out, since their arcs cross their own fills, riders 3 and 4):

| Engine | Scheme | Base | Head | Lowest on the head |
|---|---|---|---|---|
| Chromium | light | 1.99 to 5.38 | 4.83 to 15.71 | SegmentedTabs on the glass sheet |
| Chromium | dark | 1.74 to 10.15 | 4.70 to 8.85 | the tinted card (4.70 to 6.09) |
| WebKit | light | 1.00 to 3.24 (FadingScroll 1.00) | 6.98 to 15.71 | SegmentedTabs on the glass sheet |
| WebKit | dark | 1.00 to 4.27 (FadingScroll 1.00) | 4.70 to 8.57 | the tinted card (4.70 to 5.64) |

- 1440 and 390 read alike: within 0.13 in Chromium and 0.09 in WebKit.
- The hue thumb in dark reads 1.73 to 1.76 on the head and 1.19 to 1.20 on the base, in both
  engines; in light 7.04 to 12.98 on the head. The Timeline mark reads as the other atoms but for
  the tinted card in dark (4.70). Both are riders 3 and 4, as rings' record has them.
- **Forced colours** (Chromium, `forced=1`): on the base the sortable handle and the Timeline mark
  draw no ring (1.00) and the rest read 9.19 to 11.31; on the head every ring reads 11.21 to 11.31
  in light and 9.09 to 9.10 in dark. The pressed toggle's edge is the base's 2px Highlight on both
  trees (cell `fc`, `r5-forced-chromium.json`), as rings read it.

**Every ring fades its ink** (236; cell `r2`, 27 rings frame by frame after a keyboard focus and
again after the blur, a ring counted as fading when two or more frames fall between rest and full
both ways):

| Engine | Motion | Base: fade both ways | Head: fade both ways | Head: mid frames in, out |
|---|---|---|---|---|
| Chromium | on | 0 of 27 | 27 of 27 | 7 to 12, 8 to 13 |
| Chromium | Reduce Motion | 0 of 27 | 27 of 27 | 8 to 10, 8 to 10 |
| WebKit | on | 0 of 27 | 27 of 27 | 4 to 8, 4 to 8 |
| WebKit | Reduce Motion | 0 of 27 | 27 of 27 | 4 to 5, 4 to 6 |

Light and dark read the same. On the base some rings ease in, and none eases out.

**A quiet Button's keyboard ring** (236 on the Button's own list, cell `ring`): in Chromium under
Reduce Motion the base cuts both ways and the head has 11 or 12 mid frames each way, light and
dark, at 1440 and 390. In WebKit, with Alt+Tab, the base cuts and the head has 5 or 6 mid frames
each way, light and dark, under Reduce Motion at 1440 and 390 and with motion at 1440. This is the
WebKit read rings' third "Not run" bullet lacked.

**The Button's colours under Reduce Motion** (147, 144 and 145; cell `r5`; mid frames, base / head;
"no step" is a colour the base does not change):

| Step | Chromium | WebKit |
|---|---|---|
| a destructive quiet Button: hover in, press, release, hover out (fill) | cut / 14 to 15 | cut / 7 |
| the same Button's words | no step / 14 to 15 | no step / 7 to 8 |
| a quiet toggle turns on, then off (fill; words) | no step / 14 to 15; no step / 12 to 15 | no step / 7 to 8; no step / 6 to 8 |
| a coarse pointer holds a quiet Button, then lets go (fill) | cut / 14 to 15 | cut / 7 to 8 |
| a primary or secondary Button pressed from its hover, then released (fill) | cut / 14 to 16 | cut / 7 |

Light and dark, 1440 and 390 read alike. With motion on, the Button's own fill fades on both trees
alike (Chromium 21 to 22 mid frames, WebKit 10 to 11); a toggle's on fill and the words change, and
fade, only on the head.

**The quiet toggles and the destructive words** (144 and 145; cells `q`, fine pointer, and `qc`,
coarse; lowest ratio of the words over the ground under them, base / head; Chromium, with
WebKit's figure where it differs by more than 0.02):

| | Light | Dark |
|---|---|---|
| destructive quiet, off, at rest (page; card) | 4.40 / 6.71; 3.34 / 5.10 (WebKit 3.36 / 5.12) | 5.43 / 5.43; 5.68 / 5.68 |
| the same, held (page; card) | 3.66 / 7.39; 2.82 / 5.70 | 4.51 / 5.91; 4.69 / 6.15 (WebKit 4.57 / 5.99; 4.77 / 6.25) |
| destructive quiet, on, lowest state | 2.82 / 4.90 (held, on a card; WebKit 4.93) | 4.51 / 4.83 (held, on the page) |
| neutral quiet, on (page; card) | 4.87 / 12.22; 4.49 / 9.50, where on the base it reads as off | 6.08 / 9.10; 8.43 / 9.54 |
| neutral quiet held on a coarse pointer (page) | 3.81 / 12.30 | 4.35 / 8.96 |

1440 and 390 read the same.

**Home Assistant's lead glyphs** (cell `ha`; the glyph's stroke against the brightest pixel
under it, base / head): a lit capsule, a lit fan and a lit bubble read 8.58 to 8.87 / 17.49 in
light and 4.41 to 5.06 / 6.90 to 7.37 in dark, in both engines; an unlit capsule's glyph keeps its
ink (5.60 / 6.44 in light, as its ground lightens, and 9.83 in dark). The grow light's edge, as
`data-edge` goes and comes back: on the base it cuts in one frame; on the head it fades out and in,
over 11 or 12 sampled frames in Chromium and 5 or 6 in WebKit, light and dark. 1440 and 390 read
alike in both engines (WebKit's 390 cell is the scrolled re-read, `r4-ha-webkit-390.json`).

**The rows' own cells** (round 1's cells, `r1probe.mjs`; light and dark at 1440 and 390, both
engines; base / head). At 390 the `chips`, `inks` and `tabpill` cells error on both trees in both
engines (the clip falls outside the screenshot) and were read at 1440 only; the rest read at 390
as at 1440, within 0.25.
- **141** (`dialog`): on the light glass Dialog the title, description and body read 3.15 to 3.43
  / 7.93 to 8.26, and the muted line and a labelled Separator's word 1.26 to 1.28 / 5.30 to 5.39.
  Dark is the same on both trees, 9.01 to 14.24.
- **142** (`states`): a disabled Switch that is off changes 5.2 to 5.7 % of its pixels against a
  live one on the base and 10.7 to 25.3 % on the head; one that is on, 25.7 to 26.0 % and 37.6 to
  38.3 %. A disabled Checkbox reads the same on both trees.
- **143 and 145's Chip half** (`chips`, 1440): a selected Chip's words in light 3.22 / 17.49, in
  dark 5.08 / 5.60. A resting Chip's words on a light card 4.10 / 4.64 in Chromium and 4.55 / 5.21
  in WebKit; a toned one 4.02 / 4.20 and 4.55 / 4.73. An icon Chip at `lg`: an 8 by 24 px glyph
  with 20 and 8 px pads in its 48 px box on the base, a 16 px glyph with no pad on the head.
- **145** (`inks`, 1440): the Badge's `md` is 24 / 28 px tall (`sm` 24, `lg` 34). A disabled
  Button's words: light 2.57 to 3.14 / 3.14 to 4.12, dark 3.71 to 4.24 / 4.63 to 5.48. The
  destructive quiet and text words, light 4.40 / 6.71 on the page and 3.36 / 5.12 on a card, dark
  the same on both. LabeledField's description in light 4.50 to 4.87 / 6.08 to 7.39. A Slider's
  marks (`marks`): off the range 2.12 / 15.76 in light and 2.70 / 13.09 in dark; on the range
  1.09 / 1.30 and 2.25 / 7.55 to 7.59.
- **139** (`pick`): after a pointer pick, the Select trigger and the dock's Select match
  `:focus-visible` and draw the ring on the base, and on the head they do not, in both engines
  and schemes. (`tabpill`): the selected tab's pill against its track is the same on both trees,
  1.22 to 1.56 in light and 1.03 to 1.21 in dark (the owner's question below).
- **235** (Chromium, forced colours; `disabled`, `slidefc`): a Button disabled through
  `aria-disabled` draws its words and edge in LinkText on the base and in GrayText on the head,
  light and dark; a disabled and a destructive Button read GrayText on both. After a focus and two
  arrows the Slider keeps its track's ring and the range its thumb's, on both trees.

## The Chip flood: one row, and its ruling's fixes

The row (`21f804df…`) applied over rings' rows, after 145 and 236, which it needs; it does not
apply over `63f2dc716` alone. Its as-cut commit is `land3-chiprow` (`5a0e189`); the landed row
adds S1.
- **S1, the dark rim, built.** The dark rule sets the wash at `inset: 0`, as the critic's trial
  did; light keeps `inset: 1px` and its whole rim. The comment says why each scheme differs: in
  light the wash lies inside the 1px rim, which a wash over it lifted to white; in dark it covers
  the rim, whose light edge stays a catch-light above the fill. Read on the head in both engines,
  light and dark (below, `edge`).
- **B1, the house's figures.** Home Assistant's letter gives its own figures, read on its 12 %
  dark band (`rows.css:241`): a lit pill against the unlit Porch Light reads 1.62 to 1.68:1 with the
  row, where 11.2.0's flood read 2.23 to 2.30 at the middle and 1.68 to 1.72 at the ends, and its
  names read 6.8 to 7.0:1. The step section below adds the house's pills beside glass's own. N4:
  the 19 to 23 levels are named as read along the middle of the pill.
- **N1.** The landing takes `glass-chip.css` as the row leaves it.
- **N3.** value.js's letter takes the row's dark tag figure, 5.60:1, in place of "under 4:1"; gaggle's
  takes glass's own floor, 4.63:1 at every letter in dark, for the same reason.
- **Rider 7, recorded.** A pale icon Chip's 2 px glyph reads 4.50:1 at its lowest WebKit pixel at
  1440, above a graphic's 3:1 floor. Not built.

### The Chip flood's witnesses

The page is the Chip lane's (`tools/pages/cw`), built over `63f2dc716` (`cw-dist-base`), over
`land3-chiprow` (`cw-dist-chiprow`, the row as cut, over rings) and over the head
(`cw-dist-head`). The probes are the lane's round 3 probe and its critic's `edge3.mjs` and
`hfade.mjs` (`tools/chip/`), with the critic's summaries (`summ.py`) and two of this landing's:
`house-step.py` (each lit house pill's middle and ends against the unlit Porch Light) and
`topedge.py` (each selected Chip's top catch-light and round ends against its fill). 390 at
device scale 2, 1440 at 1, light and dark. The base has neither rings nor the row, so its light
figures are 11.2.0's and the light change is rings' (143 and 145); the row's own change is in
dark, where the row as cut and the head differ only at the edge (S1).

**The flood along the long axis** (`profile`, 29 selected Chips; a Chip is uneven when a point
along its middle sits more than 1.5 levels off the centre):

| Engine | Scheme | Base | Head |
|---|---|---|---|
| Chromium | dark | 29 of 29 uneven, 18.9 to 27.9 levels | 0 of 29, at most 0.8 |
| Chromium | light | 16 of 29, up to 22.4 | 0 of 29, 0.0 |
| WebKit | dark | 29 of 29, 18.9 to 27.9 | 0 of 29, at most 0.5 |
| WebKit | light | 16 of 29, up to 22.2 | 0 of 29, 0.0 |

A resting Chip in light at 390 in Chromium varies by up to 3 levels on both trees (5 of 23).

**The words in dark** (`words`; per tone, the lowest best letter pixel over the pill and icon Chip,
three grounds and both widths):

| Engine | Base | Head | Lowest on the head |
|---|---|---|---|
| Chromium | 3.91 to 5.14 | 4.63 to 6.27; untoned 5.58 to 5.60 | the plant tone, 4.63 |
| WebKit | 3.90 to 5.10 | 4.68 to 6.27; untoned 5.58 to 5.60 | the plant tone, 4.68 |

- Glyphs read as the words, from 4.50 up (the plant icon Chip in WebKit, rider 7; 4.63 in
  Chromium), but value.js's easing tile: 2.84:1 in Chromium and 2.77 in WebKit (the owner's
  question below).
- In light every selected Chip's words read 5.12 to 17.49 on the head in both engines (1.76 to
  2.54 on the base, before rings' 143 and 145).
- **Home Assistant's names** (`hwords`, the `house` page): in dark 4.20 to 6.61 on the base and
  6.82 to 7.01 on the head, in both engines; in light 17.49 on the head (the base's icon Chip
  8.87 to 8.97).

**The step from rest** (`step`; a selected Chip's flood against its resting partner, and how far its
ends sit from its middle):

| Engine | Scheme | Base: contrast, ends off the middle | Head: contrast, ends off the middle |
|---|---|---|---|
| Chromium | dark | 2.53 to 4.11, 17.5 to 26.2 levels | 1.82 to 2.80, 0.1 to 0.7 |
| WebKit | dark | 2.56 to 4.07, 18.3 to 25.7 | 1.83 to 2.75, 0.1 to 0.7 |
| Chromium | light | 1.58 to 9.64, 0.2 to 15.0 | 1.37 to 9.45, 0.0 |
| WebKit | light | 1.58 to 9.56, 0.0 to 15.3 | 1.38 to 9.44, 0.0 |

**The house's pills** (`profile` on the `house` page, dark, on its 12 % band; each of nine lit pills
against the unlit Porch Light):

| Engine | Width | Base: middle, ends | Head: middle, ends |
|---|---|---|---|
| Chromium | 390 | 2.24 to 2.30, 1.68 to 1.71 | 1.63 to 1.67, 1.63 to 1.67 |
| Chromium | 1440 | 2.23 to 2.29, 1.68 to 1.71 | 1.63 to 1.67, 1.62 to 1.67 |
| WebKit | 390 | 2.23 to 2.30, 1.69 to 1.72 | 1.63 to 1.67, 1.63 to 1.67 |
| WebKit | 1440 | 2.23 to 2.30, 1.68 to 1.71 | 1.63 to 1.68, 1.63 to 1.67 |

**The edge in dark (S1)** (`edge`; 63 selected Chips per width over three grounds, and the
house's nine; the top edge's lightest outer pixel above the fill, and each round end's outer
pixel under the fill, in levels):

| Engine | Tree | Top catch-light | Ends under the fill |
|---|---|---|---|
| Chromium | the row as cut | -5.6 to 1.0 | 8.1 to 25.6 (median 19.4 at 390, 20.0 at 1440); the house 8.0 to 18.0, and 38.0 at one end |
| Chromium | head | up to 15.5 (the house 14.6 to 15.9) | median 3.5 at 390, 0.8 at 1440; the house -3.0 to 6.1, and 38.0 at the same end |
| WebKit | the row as cut | -0.7 to 1.7 | 5.6 to 21.3 (median 18.4, 19.0); the house 6.1 to 15.5 |
| WebKit | head | up to 16.2 (the house 14.9 to 16.5) | -8.4 to 4.8 everywhere |

- Red on the row as cut and green on the head: the catch-light along the top is back, and the
  two-pixel seam round the ends is gone. Light reads the same on both trees, to the level.
- In Chromium at 390 a pill on the house's band in glass's own page keeps one edge pixel 10 to 15
  levels under its fill (17 of 63 above 5); the next pixel in is the fill or the catch-light. It
  is the round edge's anti-aliased pixel against the darker band, where the row as cut shows two
  pixels at 19 to 25 under. On the `house` page one pill's end (the fifth lamp's right end, 390,
  Chromium) reads 38 levels under on both trees, the same pixel on the row as cut.

**The fade** (`fade`, 390, the flood's opacity steps strictly between 0 and 1; `ring`, the frames
between rest and full as Tab, or Alt+Tab in WebKit, gives the first selected Chip focus and takes
it away):

| Engine | Motion | Base, in / out | Head, in / out | Ring, base / head |
|---|---|---|---|---|
| Chromium | on | 34 / 34 steps, about 60 to 350 ms | 34 to 35 / 34 to 35 | cuts to 0.48 / 10 to 11 each way |
| Chromium | Reduce Motion | cut / cut | 12 to 13 / 12 to 13, done by 113 to 127 ms | cuts to 0.48 / 11 each way |
| WebKit | on | 17 / 17 | 17 / 17 | cuts to 0.48 / 5 to 6 |
| WebKit | Reduce Motion | cut / cut | 7 / 6, done by 115 to 127 ms | cuts to 0.48 / 5 to 6 |

**Home Assistant's cards** (`hfade`, a lit capsule in a shadow root with the house's bare-`:root`
rewrite): with motion on both trees fade as above. Under Reduce Motion, as the house builds it,
both trees cut; with glass's reduced-motion gate paired with `:host`, the base cuts and the head
fades: 12 to 13 steps by 110 to 116 ms in Chromium, 6 to 7 by 116 to 130 ms in WebKit, light and
dark.

**Forced colours** (Chromium, `forced`, 390): the words read the same on both trees, 21.00 at
every Chip but the `sm` tag's bare text (3.52 up on both); a selected icon Chip's glyph reads
21.00 on the head and shows no step on the base (1.00), which is rings' 143; the easing tile reads
8.58 on both. Forced colours drop the wash.

## The item-70 fixes: four rows, and five fixes

The four rows land on the head as their lane cut them, over rings and the Chip flood, with the
ruling's five fixes:
- **S1, the static dock's CHANGELOG line** says what holds in both inks. The lead: "in a dock with
  `backdrop-mode="static"` the controls rest on the card, with no second veil, and nothing in it
  samples a backdrop". The entry: "a `SegmentedTabs` track, a `Select` trigger and every other
  control's resting fill is the card under the dock's ink ... With a page's ink set to the card
  the wells match the plate; with glass's own ink they read a step lighter than it." sci's letter
  says the paper look comes with atlas's paper rule, which sits on atlas's 8.0.0 line and not in
  atlas 7.0.0, which sci pins, and that without it the wells read a step lighter than the plate.
- **S2, Escape.** Tooltip takes the hook at its call site (`TooltipContent.vue`: a ref on reka's
  content, and `@escape-key-down` through `useLayerEscape`, closing through the tooltip root).
  HoverCard is Popover's hover arm in glass (`PopoverContent.vue` renders reka's `HoverCardContent`
  when the root opens on hover), and the row as cut already passed it through the hook; a unit case
  and a browser cell now hold it. The hook finds its layer in the order `matches`, then
  `querySelector`, then `closest`, so a Popover kept inside another (not portaled) finds itself and
  marks its key. Neither needed more than the hook at its call site, so the line keeps its claim and
  names both: "A `Select`, a `Popover` (opened by a click or a hover), a menu, a submenu, a
  `Command` list and a `Tooltip` now mark the key handled before any `window` listener on the page
  hears it, so a page panel that closes on an unhandled Escape stays open, and a tooltip over a
  popover closes alone." Three unit cases (a
  Tooltip over a Popover, a Popover that opens on hover, a Popover inside a Popover), red where
  the row as cut was red, green on the head; and the `escape2` cell in both engines.
- **S3, the Slider's ring.** Rings landed, so the Slider's ring ships in 11.2.1 and sci's letter
  says so.
- **S4, parsimony.** The static dock's rule sets each `--glass-plate-*` colour and
  `--control-surface-bg` to `var(--card)`, and every blur to `none`. `[data-surface="opaque"]`
  sets its own background to the card and its blurs to `none` but leaves the plate tokens alone,
  so the static dock matches it on the blurs, and on what a site sees. The seven copied recipes
  and the byte-parity walker in `dock-static-edge.test.ts` are gone (that file is as on the
  base). Its comment says a static dock's level is 0 and is never set
  above it. The lane's browser test is the witness: all seven plates and the rest fill read as the
  card, light and dark, with both inks, in both engines.
- **S5, the record.** Facts the lane's record left out or misstated:
  - The base the four rows land on is this landing's: rings and the Chip flood under them, over
    `63f2dc716` (the lane read `ac9de04cd`; its critic `fb4c2e290`).
  - rings also changes `SelectContent.vue` and `leaving-popper.ts`, besides `slider/styles.css`.
    They meet in no hunk: rings' focus hand-back runs on the content's own keydown, before the
    Escape hook's document listener closes the layer.
  - In a static dock the Slider's liquid fill loses its backdrop blur (`blur(14px)
    saturate(1.5)`), with the trigger's: nothing in the dock samples a backdrop.
  - Which handlers see `defaultPrevented`: ExpandableContainer's shortcut-registry handler does,
    and returns on it; GlassDock's element-level key handler runs before the document listener and
    does not, so it keeps its own check for an open `[data-dismissable-layer]`.
- **Notes, recorded and not built.** A Popover its host holds open with a constant (`:open="true"`,
  no `update:open`) marks every Escape, though it never closes. A layer inside a shadow root is not
  counted by the hook's `covered()`, which reads only `document`. No consumer does either. An
  inline `Command`, whose list reka mounts as a layer while it is open (by default), closes its
  list on any Escape on the page and marks the key, so a page listener that checks
  `defaultPrevented` waits for a second press; on the base reka closed the list too, unmarked.
  sci's `SciFilter` mounts its list only while a query is typed (this landing's round 1 critic, N5).

### Item 70's witnesses

The page is the lane's (`tools/pages/sw`), built over `63f2dc716` (`sw-dist-base`), over
`land3-escrow` (`sw-dist-escrow`, Escape as cut) and over the head (`sw-dist-head`). The probe is
the lane's (`tools/sci70/probe.mjs`), with one cell added at the landing, `escape2`: a Tooltip
over a Popover (`tip`), a Popover that opens on hover (`hover`) and a Popover kept inside another
(`nest`). Summaries: `tools/sci70/digest.py` and `esc2.py`. Chromium and WebKit, light and dark,
1440 and 390.

**The static dock (S4)** (cell `dock`; each control against the dock's plate, and the selected
segment against its track):

| Engine | Scheme, ink | Base: track, trigger / segment on its track | Head: track, trigger / segment on its track |
|---|---|---|---|
| Chromium | light, glass's | 1.204, 1.164 / 1.392 | 1.211, 1.211 / 1.047 |
| Chromium | light, paper | 1.211, 1.206 / 1.166 | 1.009, 1.009 / 1.047 |
| Chromium | dark, glass's | 1.048 to 1.058, 1.040 / 1.188 to 1.199 | 1.052, 1.052 / 1.078 |
| Chromium | dark, paper | 1.060, 1.057 to 1.066 / 1.138 | 1.004, 1.004 / 1.078 |
| WebKit | light, glass's | 1.201 to 1.204, 1.157 / 1.389 to 1.393 | 1.211, 1.211 / 1.047 |
| WebKit | light, paper | 1.208 to 1.211, 1.190 / 1.164 to 1.167 | 1.009, 1.009 / 1.047 |
| WebKit | dark, glass's | 1.043, 1.043 / 1.192 | 1.060, 1.060 / 1.078 |
| WebKit | dark, paper | 1.056, 1.060 / 1.142 | 1.004, 1.004 / 1.078 |

- On the head the track and the trigger are the card itself (`#fdf5ec` in light, `#352a22` in
  dark) in every engine, width and ink, and the trigger's backdrop filter is `none`; on the base
  each is its own veil over the plate, and the trigger blurs (`blur(14px) saturate(1.5)`). With the
  paper ink the wells match the plate (1.004 to 1.009); with glass's own they read a step lighter
  (1.21 in light), as the CHANGELOG line now says.
- A hovered control and the Slider read the same on both trees.
- **The lane's browser test** (`dock-static-nested.browser.test.ts`, ten cases): 10 of 10 on the
  head and 2 of 10 on the base (the two hover cases pass on both), in Chromium and WebKit. Each
  plate and rest fill reads as the card, light and dark, with both inks.

**The Slider's touch target** (cell `slider`, a coarse pointer at 390; `elementFromPoint` at points
round each thumb, and taps 18 px beside it):
- Base: a 20 px thumb whose target is its disc; a point 12 to 21 px beside it lands on the track,
  in both engines. In WebKit a tap 18 px beside the thumb moves the value (`mid` 3 to 4 and to 2,
  `ends` 0 to 1). In Chromium the value stays on both trees: glass's held touch press does not slide
  on a still tap there, as the lane read.
- Head: the target is 44 px, every point within 21 px of a thumb is that thumb, the value stays,
  and the painted thumb is still 20 px. Two ends one step apart: a tap at the lower end's centre,
  or 6 px past it, focuses the lower end, in both engines.
- **The lane's browser test** (`slider.touch-target.browser.test.ts`, four cases): 4 of 4 on the
  head and 0 of 4 on the base, both engines.

**The tab caption** (cell `tabs`; the test row, which holds what 11.2.0 already does): 14 px at
390 under a mouse and a finger and behind a coarse slice, 16 px at 1280 and 15.36 px at 1024 under a
finger, on both trees and in both engines. Behind a slice under a fine pointer the caption is
12.18 px on both trees, which the row does not claim. The browser test
(`segmented-tabs.caption-floor.browser.test.ts`) passes 3 of 3 on both trees, both engines.

**One Escape per layer** (cell `escape`, 1440 and 390, both engines; one Escape with a page panel
open that closes on an unhandled Escape, and a layer over it):

| Case | Base: after one Escape | Head: after one Escape |
|---|---|---|
| a Select, a Popover, a menu or a `Command` list over the panel | the layer and the panel close; the page hears the key unmarked | the layer closes, the panel stays; the key comes marked |
| the same in a sheet over the panel | the layer and the panel close, the sheet stays; unmarked | only the layer closes; marked |
| a submenu | the submenu, its menu and the panel close; unmarked | the submenu and its menu close, the panel stays; marked. A second Escape, with no layer left, reaches the page unmarked and closes the panel |

`escape2` (S2), each in light and dark at 1440 and 390, both engines:

| Case | Base | Escape as cut | Head |
|---|---|---|---|
| `tip`: a Tooltip over a Popover | the tooltip and the panel close; unmarked | the same | the tooltip alone closes; marked |
| `hover`: a Popover that opens on hover | the popover and the panel close; unmarked | the popover closes, the panel stays; marked | the same |
| `nest`: a Popover kept inside another | the inner one and the panel close, the outer stays; unmarked | the same | the inner one alone closes; marked |

**Units** (`tests/components/_shared/layer-escape.test.ts`, happy-dom, `tools/units-escape.sh`): 8
of 8 on the head; all 8 fail with `63f2dc716`'s source; with Escape as cut, the three new cases
fail when the file runs whole, and the hover case passes when it runs alone, as the `hover` cell
has it green as cut (`readings/units/escape-*.log`).

## The CHANGELOG

One commit extends 11.2.1's section; 11.2.0's published section is as published (the diff touches
no line under `## [11.2.0]`). Each line is the lane's "For the changelog" line as its ruling
corrects it, put under the section's own headings:
- the lead's defaults gain the static dock, the focus rings, one Escape per layer, the glass
  Dialog's words, the quiet Button's on fill, the light and selected Chip and the Slider's target;
  the reduced-motion lead becomes "a Switch's thumb as it slides and a text Button's hover
  underline" (round 3 set the rings' lead to "most focus rings", the inks' to "darker in light and
  lighter in dark", the static dock's to "at rest", and the reduced-motion lead's "a dock's ring"
  to "a ring on a dock's plate");
- the capsule paragraph is narrowed (above);
- the dock section gains the static dock; the Dialog section gains one Escape per layer and the
  glass Dialog's words (round 2 narrowed the Escape lead and heading to the five layers that mark
  the key, and added that a Dialog or Sheet does not mark its Escape yet);
- a new "Focus rings" section holds rings' six ring lines (round 2 set the full-strength line's
  light figure to 4.5:1 and up; round 3 made the shadow rings' and the fade's headings plural);
- reduced motion gains the Button's fade and the Chip's fade;
- the controls section gains the light Chip, a selected Chip's flood, the disabled Switch, the
  quiet Button, the Badge, the inks that read, and the Slider's touch target (round 3 gave the
  light Chip's 4.6:1 to an untoned Chip and said which way each ink moves in each scheme).

## The boot graph

On a fresh demo build of the committed tree the eager graph is 57 modulepreloads and one entry,
507,706 B, 826 B past the 495 KiB ceiling (the gate failed, 13 of 14). Built after each group in
turn on the scratch tree: base 506,758; the race row 506,863 (+105, the click guard both shell
docks mount at boot); rings 506,855 (-8); the Chip, the static dock and the Slider 506,855 (0:
stylesheets, or a Slider no shell part mounts); Escape 507,706 (+851: the hook's `escape.js` chunk
+742 and `index.js` +123, the overlay chunk the shell's dock menus and tooltips load at boot). Each
is behaviour the eager overlays and docks carry, not a new eager module, so no cut at the cause
takes it out without undoing a fix. The ceiling is rebound to 496 KiB (507,904 B, 198 B over the
graph) in its own commit with that reason in its comment and message; the count ceiling is
unchanged.

## The ratchet

`npm pack --dry-run --ignore-scripts` after `npm run build` of the committed tree: 3,274,331 B
unpacked, 929 files, against 3,258,155 B and 926 files on `63f2dc716`. By group: the race row +143,
rings +12,006 (one more file, a split `openInput` chunk), the Chip +508, the static dock +299, the
Slider +234, and Escape +2,986 (two more files: the hook's chunk and its declaration file; the
CHANGELOG is not in the pack). `.bundle-ratchet` is rebound 3258155 -> 3274331 in its own commit.

## The head's reads

On the release worktree at `72e05af35`, round 3's head, in this order, each under the seat's lock
and the guard (`tools/heads3b.sh`; logs and times in `~/.dev-logs/glass-1121/land3/head-r3b/`,
13:09 to 13:14). Round 3 read its first commit, `a1b2a008c`, the same way (`tools/heads3.sh`, `head-r3/`,
13:02 to 13:08), round 2 read `d33b59362` (`tools/heads2.sh`, `head-r2/`, 12:40 to 12:45) and
round 1 `fbd940fd7` (`tools/heads.sh`, `head/`, 11:16 to 11:35), each with the same results.

| Read | Result |
|---|---|
| `npm run build` | exit 0 |
| `npm pack --dry-run --json --ignore-scripts`, after the build | 3,274,331 B unpacked, 929 files, equal to `.bundle-ratchet`; `MIGRATION.md` and `README.md` are its only Markdown |
| `npm run typecheck`, after the build | exit 0 (`vue-tsc --noEmit`, and again with `tsconfig.test.json`) |
| `npm run demo:dist:build` | exit 0; the eager graph is 57 modulepreloads and one entry, 507,706 B |
| `tests/gates/boot-graph.test.ts`, on that demo build | 14 of 14 |
| `tests/docs/consumer-prose.test.ts` | 6 of 6 |
| `vitest run --maxWorkers=2` | 362 files; 3,168 passed and 5 expected failures, none failed; every landed lane's units among them |
| `npm run test:browser -- --maxWorkers=2` (Chromium) | 6 files, 59 of 59 |
| `npm run verify:package` | CLEAN: 11.2.1, 197 claims, 471 declarations, 154 CSS files; the packed tarball installs in a fresh consumer and its types resolve; `.bundle-ratchet` 3,274,331, equal to the pack |

The three item-70 browser tests ran in WebKit (`GLASS_BROWSER=webkit`) and Chromium on round 1's
head and on the base (above, item 70). Their source is this head's.

## The owner's questions

From the three lanes' records, each with its readings in that lane's ROOT:
- **A destructive primary or secondary Button's words** (rings): as low as 1.29:1 in light, the
  same on 11.2.0. Seating them in light changes their look. fourier's gallery batch delete is one.
- **The destructive quiet and text words on the light glass Dialog** (rings): 3.26 to 4.40:1.
  Seating them on that plate takes them 68 % toward the page's ink, a darker red than on a page or
  a card; the same choice as the one above.
- **The selected tab's pill against its track** (rings): 1.03 to 1.56:1, the same on the base.
- **A toned Chip's words on a light card** (rings): 4.2:1.
- **A selected Chip in light, white to its edge** (the Chip flood): whether a lit pill stays white
  inside its edge or keeps a little of its colour. Home Assistant's letter asks the house too.
- **Glass's own dark step from rest** (the Chip flood): 1.8 to 2.8:1, under 3:1, the cost of
  reading the words at 4.5:1. Home Assistant's letter asks whether a lit pill still reads lit
  enough beside an unlit one on its band (1.62 to 1.68:1).
- **value.js's easing tile** (the Chip flood): 2.77 to 2.84:1 in dark against a graphic's 3:1.
- **The static dock's look with glass's own ink** (item 70, ruled for 11.2.1 by its critic): the
  wells read a step lighter than the plate (1.21:1), and the selected segment's fill sits 1.05 to
  1.08:1 on its track; a clear edge for it on a paper plate is booked for 11.3.0.

## Not run

- **Safari and devices.** Every browser cell ran in Playwright's WebKit 26.5 and Chromium 149,
  headless. Neither is Safari, nor a phone or tablet: no safaridriver run and no device was read.
  The coarse-pointer cells ran under emulation (`hasTouch`, `isMobile`).
- **Firefox.** Not read.
- **Consumers.** No consumer was built or run against the head. Home Assistant was read as the
  witness pages mount its markup (the Chip lane's `house` page, rings' `ha` cell), not in its own
  build. The letters (`SITES.md`) go once 11.2.1 is on `latest`.
- **A touch laptop's tap during a morph a resting mouse started** (the race row's S2): not read;
  routed to the tenth dock pass with the run's menu half.
- **Forced colours in WebKit.** Playwright WebKit matches `(forced-colors: active)` but does not
  force the palette; every forced-colours cell was read in Chromium only.
- **Cells that error by geometry.** At 390 the rows' own `chips`, `inks` and `tabpill` cells error
  on both trees in both engines (their clip falls outside the screenshot); they were read at 1440.
  Four of the race row's 480 held-dock cells errored on load or wedged (above). Nothing else
  errored.
- **Cells not read again.** Rings' `rows` (a pointer-opened list's row, 236), `disable` (142's
  thumb fade), `press` (144 and 147 in oklab), and the round 4 critic's `dps`, `dlg` and `dlg2`
  cells: their rows landed byte for byte as rings left them, so their figures stand in rings'
  record. The Chip lane's `rim` cell in light (3000 px viewport) was not read again; light reads
  the same on the row as cut and on the head (`edge`, `step`, `profile`).
- **Refused or stopped.** Nothing: the guard refused no run, and no run was stopped or timed out.
  The only steps that exited non-zero are the two base runs of item 70's browser tests, which
  fail by design (above).
- **Round 2's browser cells.** Round 2 changed only `CHANGELOG.md`, so it built no witness page
  and ran no browser cell, and took no WebKit lock. Every cell above was read on round 1's trees,
  whose source the head carries unchanged. Round 2 made no tree and deleted nothing.
- **Round 3's browser cells.** The same: round 3 changed only `CHANGELOG.md`, ran no witness
  cell, took no WebKit lock, made no tree and deleted nothing. Outside `docs/` and
  `CHANGELOG.md` the head's tree is `fbd940fd7`'s, blob for blob. N1's grasp carrier was read in
  the code, not measured.

## The orchestrator's ruling at the close (2026-12-07 13:30)

The run (`wf_3f411a2a-1d3`) ended at about 13:29 after three rounds. Round 3 held after fixes.
release/11.2.1 is at `72e05af35`, 24 commits over part two's `63f2dc716`. The worktree is clean
and nothing is pushed.

- **Round 3's B1 is fixed here, in the letters and the record; no commit is needed.**
  - atlas's letter says the dock's ring still cuts on its dock and the plates' controls.
  - gaggle's letter says the dock's ring still cuts.
  - value.js's letter names two rings that still cut, the dock's and the hero blob's (the Blob's ring
    reads the token, `Blob.vue` `.goo-blob-hit:focus-visible`, but has no fade). It also names the
    invalid field's ring in `--destructive`, which is N4.
  - The bullet above that read value.js, atlas and gaggle wrongly is corrected in place, and
    `SITES.md`'s opening list names the three letters.
- **N1** (the static dock's src comment): narrowed with the grasp carrier's level-0 fix in the
  tenth dock pass. **N2** (a Slider's marks under the fill read 1.30 in light and 7.55 in dark):
  booked for the Slider's next pass. **N3** (a disabled Button's words no longer follow
  `--opacity-disabled`): one clause in the next CHANGELOG touch, 11.2.2's. **N5** (daraksha's
  static docks): no change found at rest by reading; its letter stays.
- **The version.** 11.2.1 releases now from `72e05af35`. The dock run's centring lane
  (`design/run-centre-1121/`, launched 11:45 on the owner's "Expedite this within glass-ui") is
  at its first critic. It lands in 11.2.2 as soon as it closes. Holding 11.2.1 for it would not
  bring centring out sooner, since either way one release follows the lane's close. It would only
  hold back Home Assistant's Chip, sci-report's Escape and static dock, and the invitation's
  capsule.
- The owner's questions in this file stand, with rings' and the Chip's.
