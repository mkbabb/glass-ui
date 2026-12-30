# Challenge to the warm track

30 December 2026, 11:50 to 13:17 by this Mac's clock. Seat: critic, claude-opus-5-6. It wrote nothing else here.

**What was read.** `rows/1` to `rows/11` were applied to 4da7093f5 with no fuzz, and glass's own demo was built from that tree and from the bare commit. All 68 of its pages were opened in Chromium 149 (headless shell, GPU lane) at 1440 light and 390 dark, every painted box's corner was read, and each was photographed. The track's own page was read from `trees/builds/{today,warm,whole}` at 390, 1000 and 1440, light and dark. "Warm" below is the eleven rows; "whole" adds `later/`.

**Not read.** WebKit and the simulator. The run stood in the WebKit line from 11:51 to 13:16 and never got a turn, so gate 17 is as open as the builder left it. No site was built (gate 16). The dark dashboards of atlas were not opened with these rows.

**What held.** Across the 68 pages at both widths no box outside a dock, over 56 px on both sides, drew a corner over 28.5 px, save the swatch on /foundations/radii that shows the round shape. One-row controls are capsules. Cards, menus and dialogs read as one family. Corners are the largest part of what the owner asked, and rows 1 to 6 give most of it.

**Verdict.** Rows 1 to 6 should ship in 11.5.0 after findings 1 to 4. Row 7 should not ship with this colour (finding 5). Row 10 needs the owner's eye (finding 6). Row 9 is a correct small fix that does not cure row 5 of the order (finding 7).

## Must change before the tag

### 1. The Configurator is a square panel in a round frame, and no gate looked at it

- **Seen.** /containers/configurator, 1440, light, warm. The studio's frame now rounds at 20. The inspector's section card runs edge to edge inside it (`.configurator-aside` 1007 to 1407 px, `.configurator-layer` 1008 to 1407) and draws its own 8 px corners against that frame's straight side: four small notches with a second hairline 1 px from the frame's. On a phone in dark the same card's 8 px foot stands inside the frame's 20.
- **Also seen there.** The three preset chips (`Quiet`, `Default`, `Lush`) draw a hard offset shadow, `-3px 3px 0 0` at 32 %, which their scroller cuts off at the foot. Under a square chip it was a thin bar; under a capsule it is a dark crescent at the left end of each. The shadow is older than this track. The crescent is new with row 3.
- **Why.** The card's corner is outer less inset (`src/components/configurator/styles.css:136-157`), and the inset it is told is the row pad, 20 px (`Configurator.vue:336`), while it stands at 0. The builder says the part was not on the gate page (`PROTOTYPE.md`, gate 10; `rows/ROWS.md`, row 8). It holds sliders, chips, fields and a panel, which is the owner's row 7 ("all far too square").
- **Amend.** Where the section touches the frame it takes no corner and no side edges: a hairline between sections and nothing else. Take the hard shadow off the chips, as restraint asks (one soft shadow at most). Put the Configurator, docked and as a sheet, on the gate page at 390 and 1440.

### 2. Three public tokens, and their utilities, now mean "round without limit"

- **Seen in source.** `--radius-control`, `--radius-button`, `--radius-tab` and the utilities made from them (`rounded-control`, `rounded-button`, `rounded-tab`) all resolve to `calc(infinity * 1px)`. Glass bounds them inside its own parts; a site that reads one gets no bound. `--radius-button` was 10 px in 11.3.1, 6 in 11.4.1, and is unbounded now (`git show v11.3.1:src/styles/theme/radius.css`, `v11.4.1:`).
- **A site it breaks.** fourier-analysis draws each paper search result with `border-radius: var(--radius-button)` (`origin/HEAD:web/src/components/paper/search/PaperSearchDropdown.vue:261-268`). Its label is set to wrap and never to cut (`PaperSearchResultRow.vue`, `.paper-search-label`), so a chosen result of two or three lines becomes a full ellipse-ended bar, which is the December complaint. The matched letters inside it take `--radius-floor`, which goes from 4 to 8. (Read in source; the site was not built.) `DESIGN.md` section 8 does not list it. value.js reads `--radius-control` on a toolbar and a dock field (`GenerateControls.vue:477`, `ColorInput.vue:482`); those are one row and come out as capsules, though the note beside the field says 16.
- So `DESIGN.md` 1.6, "at any size a site gives", holds for glass's parts and not for its tokens.
- **Amend.** Bound the aliases a site reads: `--radius-button` and `--radius-tab` as `min(var(--radius-control), 1.375rem)`, half of 44 px, the number row 2 already uses for a bare `.glass-capsule`. Leave the role itself unbounded and say in MIGRATION that it is for one row. The strip reads `--radius-tab` and is 50 px on a phone, so it must read the role instead. Add fourier's line to section 8.

### 3. A Card inside anything is 8 px, wherever it stands

- **Seen.** On the track's own page a 175 x 46 card in the room, the card in the bottom sheet, and the one 308 x 38 at 390 all draw 8. They are the squarest things in every picture, squarer than the 10 px that drew the owner's complaint. The builder says the same (`PROTOTYPE.md`, "What the browser showed", 1).
- **Why it is wrong and not only a matter of taste.** Outer less gap is true for a box in the corner. The rule in `card/styles.css` keys on being a descendant, at any depth: `:is(.card, .glass-overlay-plate, [data-slot="dialog-content"], [data-slot="sheet-content"]) .card.card`. A card in the middle of a tall sheet, or a grid of cards in a section that is itself a Card, touches no corner. Atlas's page of rules says it (`APPLE.md:79`): "in the middle of a panel, use the part's own radius."
- **Where it lands.** Atlas's Filters panel holds a Card (`src/filter/ui/SelectionSetPane.vue:188`), so the panel the owner called far too square gets squarer. Its three-class weight also beats a site's own `--radius-ctx` set by one class, and `corner="room"` on the card.
- **Amend.** Delete the rule. Give a nested card one step down instead of the floor: 12, or 16 for `size="sm"`, by one low-weight `:where()` rule a site can override. If strict concentric corners are wanted for a card flush with the pad, let the site ask for it.

### 4. Two lists, two shapes

- **Seen.** The highlighted row of a dropdown menu is 115 x 32 at 8 px. The highlighted option of a Select on the same page is 148 x 32 at 16, a full capsule. Side by side one is a tile and the other a pill, for the same act. The Command list is a third case: 486 x 32 at 8, which reads square under a 16 px field. The two plates are also two different creams.
- It follows from the pads (12 and 4), so the arithmetic is right and the language is not. The owner asked for "more consistent UI items" (order row 8). `DESIGN.md` 1.3 itself says a thing you pick from a list is 16 at every height, and 1.4 then gives a menu's row 8.
- **Amend.** One row corner in every floating list. The Select's list takes the menu's 12 px pad and 8 px row, or menu and Command take a 6 px pad and a 14 px row. The second is warmer and nearer iOS; the first agrees with atlas's `LANGUAGE.md` section 2 (menu row, 8). Settle it with atlas and hold it with one gate over all three lists.

### 5. Row 7 puts a cold grey chip among cream ones

- **Read in pixels** (light, `shots/proto/chosen-chromium-warm-light.png` and this seat's own pictures): the chosen Chip is L 0.811, chroma 0.010; its neighbour L 0.967, chroma 0.024. The mark has under half the warmth of what it marks. It looks disabled. The track exists to remove "square and cold", and this row adds the coldest control on the light page.
- **It is not the soft mark.** `DESIGN.md` section 3 says the fill under the wash "is the soft mark". The soft mark in `later/a` reads L 0.871; this one is 0.060 darker.
- **The CHANGELOG line does not hold for a Chip with a tone.** The chosen green Chip reads L 0.934 against 0.967, 0.033 apart, where gate 11 asks for 0.05. `ROWS.md` reports only the plain Chip's 0.156.
- **Amend.** Mix the untoned Chip's mark from the row 10 bronze, `oklch(0.35 0.07 70)`, or from the primary Button's honey, and not from the near-black ink. Read word contrast again, and give toned Chips their own floor in gate 11. The dock's run draws the same mark from the same ink (`later/a`: chroma 0.005), so send it the warm tone too; one mark, one colour.

### 6. Row 10 changes a site's sliders and says no site is touched

- `PROTOTYPE.md` ("What the browser showed", 6) counts six sites, names the four that set `--slider-range-bg`, and stops. speedtest is a fifth that uses the Slider (`origin/HEAD:src/components/dashboard/DashboardMapControls.vue:65`, `:135`) and `git grep` finds no `--slider-range-bg` there. Its map's sliders turn brown in light and amber in dark on taking 11.5.0.
- **Seen.** In light the fill is dark brown on a cold grey track (track chroma near 0.003). Next to it the Switch, Checkbox and Badge stay near black, the primary Button is honey and the chosen Chip grey: four colours for "on" in one card. In dark the slider is amber while the Switch, Checkbox and Badge are violet.
- It is a default colour that stops following the theme's `--accent-color`, in a minor. The CHANGELOG line that restores it is there, which is right.
- **Amend.** Either move Switch, Checkbox and Slider together to one warm pair, or hold row 10 for the release that does. If it ships alone, warm the track as well, name speedtest in section 8, and put it to the owner as question 2 with the picture. Atlas's `LANGUAGE.md` section 3 already counts on the bronze, so tell them either way.

### 7. Row 9 does not cure order row 5

- **What it does.** With the rows, no wheel notch glides on a page of long frames. Confirmed: 0 glides in every warm run. On the bare head this seat's page, blocked 100 ms a frame, glided one notch in six and the builder's glided six of six, so the head's fault depends on where in the frame the wheel lands.
- **What it leaves.** Every notch is now drawn in one frame. On the track's page a 60 px notch moved the ring 12.97 points of 100, 88 px of its 680, with nothing between; a 12 px notch, 37 px at most. It was the same on the head and is the same in `whole`. The study read up to 24 px on /sci, and atlas's `PERF.md:145` read 6.3 points in one frame even with its main cause removed, and asks for smoothing.
- "Consistent" here means that all of them step. The owner's word was jittery, and his rule is that nothing changes instantly.
- **Amend.** Say in `ROWS.md` and in the note to atlas that row 9 removes a difference between notches and that the steps remain. For the cure, either ease every reader's step over 2 to 4 frames, or bring `later/c` forward with that easing, and gate on the largest step in one frame on /sci and not on a count of glides. The other half, the dock's seats jumping at load, is rightly the dock's and atlas's.

## Should change

### 8. Dark stays cold in 11.5.0, and the reason given does not cover the cure

- A card in dark reads L 0.147 on a page of 0.146 (`STUDY.md`, section 3). In `shots/proto/page-1440-dark.png` the three plates are outlines on black. The study says the owner looked mostly in dark, and calls this the coldest thing there.
- `DESIGN.md` 2.1 defers it because muted ink falls to 3.86 over a light ground. That figure is for a plate at 0.892. A **solid** card has no ground behind it: `design/tone.log`, block 1, at 1.000 gives ink 11.17, muted 5.43 and red 4.85, all over 4.5. The page's other argument, that every dark page would change days before a tag, is what 11.5.0 already does to every light page.
- **Amend.** In 11.5.0 paint the dark Card, and only the Card, with the theme's own `--card`, solid. Menus and popovers wait for 12.0.0. If it is refused, tell the owner in one sentence that 11.5.0 warms light only.

### 9. A Chip is dead under the hand, in 11.5.0 and in `later/`

- Read at 1000 px with a mouse: an unchosen selectable Chip is L 0.967 at rest, on hover and on press in light, and 0.195 at all three in dark. The same in `whole`. The plain Button deepens on hover (0.967 to 0.876) and changes only its size on press; a ToggleGroup item deepens on hover and does not change on press.
- `DESIGN.md` leaves this to restraint-1200 in 12.0.0. It adds a state and removes nothing, so a minor can carry it.
- **Amend.** Give an interactive Chip the ToggleGroup item's hover step in 11.5.0, tweened both ways, and a press step to Chip and item.

### 10. In `later/a` the control that is not chosen has the edge

- **Seen** (`shots/proto/chosen-chromium-whole-{light,dark}.png`). The tile that is on is a soft fill; the tile that is off keeps a hard 1 px outline at 55 % ink. ToggleGroup items do the same more quietly. In dark the outlined "Yearly" is the first thing the eye finds. Atlas's `LANGUAGE.md` section 3 rules a resting chip "a faint fill, never an outline".
- A chosen toned Chip in light has the same lightness as its neighbour that is not chosen (0.942 and 0.941): only the tick tells it.
- A `type="single"` group in dark is told at 2.59 to 1 (`PROTOTYPE.md`, gate 12), under the 3 to 1 the dock's ruling asks of what lasts, and it has no tick.
- **Amend.** At rest a tile and an item take a faint fill and no outline. Give toned Chips at rest the neutral fill. Give the single group a second cue of the same shape (a filled icon, or weight at 600 as atlas has it) and gate it.

### 11. A site's own taller one-row button is not a capsule

- A Button set 48, 56 or 64 px tall on one row draws 20 px: shares of 0.83, 0.71 and 0.63. A Chip at the same heights draws 17.5, and 15.8 at 390. The rung is read from the size and not from the box, so any site that sets a height gets a control between a capsule and a rectangle beside true capsules.
- **Amend.** Say so in MIGRATION with the line that fixes it (set `--button-size`, not `height`), and make the Chip's row a name a site may set. Add 48 and 56 to gate 2.

### 12. The budget gate was widened to pass

- `rows/6-tests.patch` adds `/compositions/settings` and `/dock/corner-controls` to the list of pages allowed over three radii. The law draws up to five corners in a view (capsule, 28, 20, 16, 8). `ROWS.md` states it; the design still says it keeps to `restraint.md`'s three.
- **Amend.** Either restate the budget as three roles and their arithmetic, in the precept and the test, or bring the two pages under it. Do not grow the list.

### 13. The wrapped Button's words touch its edges, and this law points at it

- On the track's page the wrapped `md` Button is 74 px tall with four lines: the first line's box starts 1 px above the Button and the last ends on its foot (6 to 8 px of room on the Chip beside it). The same on the bare head, so it is not new. The page is titled "Grown, it keeps that corner" and shows it to the owner first.
- **Amend.** Give a Button block padding once it wraps, or take it out of the demo until it has some.

### 14. The CHANGELOG's opening list leaves out its largest change

- 11.5.0's opening list, "These defaults change how a page looks or answers without you doing anything", is untouched by the eleven patches, and the corners stand only further down. Every site's silhouette changes, and `--radius-bar` stops having any effect on glass's own controls while staying declared.
- **Amend.** First bullet: corners, with the five lines that keep 11.4's. The same bullet says `--radius-bar` no longer reaches a Button, an item or a strip. Those five lines also need the three exceptions gate 9 found (square Avatar, Skeleton in a Card, `shape="pill"`), which the CHANGELOG does not mention.

## Against the dock and atlas's language

- **The dock.** Capsule on one row, one number when it grows, soft mark: the same law. Until the dock's work lands, `rounded` docks and a pill dock's scrolled edge go from 10 to 20 px by row 1; the builder says so.
- **Atlas's `LANGUAGE.md`** was written at 13:01 and follows this law. It differs in four places the design should settle: a tray pads 12 and holds a 16 px preview (here 8 and 20); a room is 24 on a phone (28 here at every width); a chosen word is weight 600 (a 0.35 px stroke here); hover runs 120 ms (180 as built).
- `DESIGN.md` section 8 says it differed from `APPLE.md` "in two places". There were more: `APPLE.md:60` made a search field a capsule. `LANGUAGE.md` has since taken 16, so only the sentence is wrong.

## Order of work

1. Findings 2 and 3: one line each way, and they protect sites.
2. Findings 1 and 4, then the Configurator, the Command and the Select's list on the gate page.
3. Finding 5, with the dock's run told of the warm tone.
4. WebKit and the simulator, before the tag. Nothing here has been seen on Safari by anyone.
5. Findings 6 and 8 to the owner, each with one picture.
