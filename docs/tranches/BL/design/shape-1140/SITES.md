# Corners and surfaces in 11.4.0: the sites

Read 2026-12-16 between 02:40 and 04:00 by the build seat, each site read-only at the ref in the table with `git grep` and `git show` (`tools/sites.sh`, `tools/parts.sh`; the lines are in `readings/sites.txt` and `readings/site-parts.txt`). Round 2 re-read value.js's embed and read the tracker's deployed stylesheet at 04:40. Round 3 re-read every ref at 06:34 (none had moved), read Home Assistant's `sheet.css`, `plate.css` and `sheet.ts`, keyframes.js's critical CSS and its Dialog and Sheet imports, and glass's 11.1.0 and 11.1.4 Dialog, Sheet and plate rules, and measured each site's own lines and each line a letter offers on the sites page (`tools/harness/pages/sites.vue`, `tools/sites-probe.mjs`; `readings/r3-sites-*.json`, judged in `readings/r3-sites.md`). Nothing was changed in any site. Part counts are source files importing that glass part.

Every value below is a drawn corner at a 16 px root, the same in Chromium and Playwright's WebKit, light and dark.

| Site | Read at | glass there | What it sets that 11.4.0 meets | What it sees |
|---|---|---|---|---|
| atlas, the live line | `~/Programming/atlas` `u/lv-atlas` `d581ebb85` (the brief's `~/Programming/.u-build/lv-atlas` does not exist; this is the line BM-6 read; `~/Programming/atlas` `origin/master` `e46ec71` is July's, on 6.0.0) | 10.1.0 | `--radius-button: var(--radius-plate-control)` (6 px) and its own `--radius-mark: var(--radius-sm)` (`src/design/tokens/radius.css:16`, `:22`); `--radius-dock: 1.5rem` (`src/platform/chrome/dock/Dock.css:110`) | Glass's corners now match its own: controls 6, surfaces 10, marks 4. Its `--radius-mark` and glass's new one hold the same value. Its rail's scrolled edge cuts to 10 px where it cut to 16 |
| atlas, its repository | `~/Programming/sci-report` (the connectivity atlas) `origin/master` `bbcbd503d` | 7.0.0 | its germination dashboard and report set `--glass-under-shadow-quiet`, `-default` and `-vivid` to its plate cast (`dashboards/vft-germination/styles/vft-tokens.css:89-91`, `reports/vft-germination/design/paper-tokens.css:81-83`) | Nothing until it moves past 7.0.0; then the plates no longer draw that cast, which moves to `--glass-shadow-<tier>` |
| value.js and color | `b447e4304` | 11.1.0 | `--card-cast-rung: none`, `--glass-under-shadow-default: none` and `--shadow-card: var(--shadow-sm)` (`demo/app/embed/EmbedPicker.vue:111-113`); `--shadow-card: var(--shadow-cartoon)` (`demo/styles/foundation.css:544`); Chips with no `shape` (`SearchFilterBar.vue:52`, `TagChipSet.vue:18`, `ApiStatusChip.vue:14`); icon Chips (`EasingSpecimenStrip.vue:114`) | Every control at 6 px, cards and plates at 10, menu rows at 4; the search chips, tag chips and API status chip take the 6 px control corner; the easing tiles' icon chips become rounded squares; the embed's cards stay bare, as now (its two `none` lines void the cast), and draw the rim and the small shadow if those lines go |
| keyframes.js | `fae4b7c45` | 11.1.0 | its critical CSS sets `--radius-pill: 1rem` and `--radius-card: 1rem` at `:root`, unlayered, and stays in the page after load (`scripts/build/vite/critical-css.ts:57-58`, `:26`); Dialogs (`demo/app/dock/menu/KeyboardShortcutsModal.vue`, `MbabbMenu.vue`), the controls pane's phone Sheet (`ControlsPaneWrapper.vue`), hints, menus, a Popover, Selects and toasts; three telemetry Chips with no `shape` (`SequenceTarget.vue:73`, `SpringTarget.vue:88`, `SquareScene.vue:55`) | Controls at 6 px, menu rows at 4. Its surfaces split while the card line stands: cards, popovers, menus, Select lists and toasts stay at 16; dialogs go from 16 to 10, the phone sheet from 24 to 10, hints from 12 to 10. `--radius-surface: 1rem` in place of the card line keeps every surface at 16. The telemetry chips become rounded |
| fourier | `fourier-analysis` `8fa418825` | 11.1.0 | `--radius-card: var(--radius-3xl)` on the morph demo, the paper view and the workspace (`FourierMorphDemo.vue:259`, `PaperView.vue:612`, `web/src/styles/workspace.css:114`); relay readers on `--radius-floor` | Controls at 6 px, its other cards and plates at 10; the three places that set the card to 24 keep 24 |
| daraksha | `33b37e70c` | 11.1.4 | `--shadow-card: none`, `--glass-shadow-resting: none`, `--glass-shadow-floating: var(--shadow-sm)` and two under-shadows `none` (`src/styles.css:37-41`); `--radius-xl: var(--radius-card, 1rem)` (`src/portraits/frames.css:26`) | Controls at 6 px, plates at 10; its portrait frames follow the card to 10; its shadow lines keep doing what they do, and the two under-shadow lines become unneeded |
| gaggle | `origin/site-redesign` `15780887e` (origin/master `648b2b05d` carries no glass) | 11.1.0 | no corner or shadow token in its app (`--radius-dock: 9999px` is in a prototype page; its `--dock-cap-cut` line was deleted with its move to 11.0.1) | Controls at 6 px, its many cards, dialogs and sheets at 10; a scrolled pill dock's cut edge at 10; controls in its docks' popovers sit flat in the popover |
| Home Assistant | `hassio-config` `hassos/master` `0ffb9a396` (origin/master `a820751bb` carries no frontend) | 11.2.1 | `chipAttrs("pill", …)` (`frontend/src/tiles/capsule.ts:57`) and `chipAttrs("icon", …)` (`car.ts:118`, `sheet_head.ts:140`, `tile.ts:156`, `:191`); its scale copy sets `--radius-strip: 12px` and `--radius-pill: 16px` (`frontend/src/styles/scale.css:125-129`); its plates set `--radius-card: var(--radius-3xl)` (`frontend/src/tiles/css/plate.css:18`); its sheet rule sets `--radius-ctx: var(--radius-3xl)` on `[data-slot="dialog-content"].sheet` (`sheet.css:18-20`), which glass's own inline `--radius-ctx` on DialogContent overrides; both its confirm dialog and its phone sheet carry `.sheet` (`frontend/src/tiles/sheet.ts:415`); the slide's thumb draws its own circle (`slide.css:194`) | The capsule's pill chip keeps its 16 px; the tiles' icon chips become rounded squares; its toggle items and buttons go to 6 px; its tiles keep 24 while the plate line stands; its dialogs and phone sheets go from 24 to 10 (the sheet rule has drawn nothing since 11.2.0), and `.sheet { --radius-surface: var(--radius-3xl); }` keeps them at 24; popovers and menus go from 16 to 10, hints from 12 to 10; vertical strips keep 12 while the scale line stands |
| slides | `origin/main` `a1712668c` | 3.13.0 | its deck's own `--radius-sm`, `-lg`, `-xl`, `-2xl` and two-layer `--glass-shadow-*` (`src/styles/deck.css:89-92`, `:190-192`) | Nothing until it moves; then its own tier shadows stand as it wrote them |
| the invitation | `~/Programming/wedding` `master` `5f77d4399` (no remote) | (its package file names no version) | the admin's unlayered `:root` sets `--radius: 0.875rem`, `--radius-card` and `--radius-dialog` `1.75rem`, `--radius-field: 1.125rem` (`admin/style.css:119-122`) | The admin's buttons, tabs and one-line inputs go to 6 px and its badges to 4; its textareas keep 18; its cards, popovers, menus, Select lists and toasts keep 28; its hints go from 12 to 14 and its dialogs and sheets from 24 to 14, both through its `--radius`. Its `--radius-dialog` line reaches no part, in 11.3 or 11.4.0 |
| the wedding tracker | its deployed stylesheet, `https://tracker.wedding.babb.dev/assets/index-cyhE-IBF.css`, fetched read-only at 04:40 (macOS refuses this process the source folder, `~/Documents/wedding-venue-scout`) | 11.1 (its custom properties match 11.1.2 to 11.1.4; it still carries the Card focus lift that 11.2.1 removed) | its own unlayered `:root` sets `--radius-card: var(--radius-3xl)` beside its `--hq-*` tokens. On its 11.1, the overlay plate (popovers, menus, the Select's list) reads `--radius-card` (`overlay-plate.css:64` at v11.1.4), the Dialog draws the relay's root value, `--radius-card` again (its stylesheet corner is at `:where()` zero weight, `dialog/styles.css:21-22`, and the relay published inline only from 11.2.0), the Sheet its own inline `--radius-3xl`, hints `--radius-panel` (12) | Today: cards, room cards, popovers, menus, Select lists, toasts and dialogs 24 through its line, sheets 24, hints 12. On 11.4.0: cards, room cards, popovers, menus, Select lists and toasts stay at 24 through its line; dialogs and sheets go from 24 to 10, hints from 12 to 10; buttons, tabs, toggles, fields and Select triggers from round ends to 6 px; badges to 4 |

## The rounder-controls line, measured

Each letter offers `--radius-control: var(--radius-pill);` for rounder controls. It does not bring the round ends back. It gives every control a 16 px corner, and the engine draws a corner at most half the box, so it is a full pill only on a control 32 px tall or less. In 11.1 to 11.3 the Button, the icon Button and a toggle item drew half their own height whatever it was (`calc(var(--button-size) / 2)`). Measured on v11.3.0 and the cure in Chromium and Playwright's WebKit (`readings/r3-sites.md`):

| part | height | 11.3 | 11.4.0 | 11.4.0 with the line |
|---|---|---|---|---|
| Button xs | 28 | 14 (round) | 6 | 14 (round) |
| Button sm | 36 | 18 (round) | 6 | 16 |
| Button, default | 40 | 20 (round) | 6 | 16 |
| Button lg | 44 | 22 (round) | 6 | 16 |
| icon Button, toggle item | 40 | 20 (round) | 6 | 16 |
| Button, touch pointer | 44 | 22 (round) | 6 | 16 |
| icon Button, toggle item, touch pointer | 60 in 11.3, 50 in 11.4.0 | 30 (round) | 6 | 16 |
| Input, Select trigger | 40 | 16 | 6 | 16 |
| Textarea, two rows | 75 | 16 | 6 | 16 |
| a Dialog's close button | 44 | 22 (a circle) | 6 | 16 |
| `.glass-well` | 40 | 6 | 6 | 16 |
| menu row, in its menu | 44 | 10 in 16 | 4 in 10 | 4 in 10 |

So each letter says what the line does: 16 px corners, full pills only on the small controls. No one line returns 11.3's controls on this canon; that is now a question for the owner (LANDING, "For the owner").

## Letters

Each letter goes to a site that sees a change, in the order of the table.

### atlas

Hi atlas,

11.4.0 moves glass's corners onto the three you draw. Controls (Button, the icon Button too, ToggleGroup, SegmentedTabs, Input, Textarea, the Select trigger, a Dialog's close button) have 6 px corners; surfaces (Card, Dialog, Sheet, Popover, menus, a Select's list, hints, Toast, panels) have 10 px; marks (Badge, the keycap, a checkbox's box, the Metric's loading bar, the Slider's readout) have 4 px. A menu row follows its menu's corner across the menu's padding, so it sits at 4 px inside the 10 px menu. Round things stay round: the Slider's band, pager dots, the status dot, switches, radios, round avatars.

Three tokens carry it, `--radius-mark`, `--radius-control` and `--radius-surface`, and every other corner reads one of them. You already declare a `--radius-mark` of your own (`src/design/tokens/radius.css:16`) with the same value glass now gives it, `var(--radius-sm)`, so you can keep the line or drop it. Your `--radius-button` line now says what glass says by default.

Your rail keeps its rest: a pill dock still rests at `--radius-dock`, your 1.5rem. Its scrolled edge cuts to `--radius-card`, which is 10 px now, so the cut is a little tighter than the 16 it was. The dock's own seats don't change in this release.

Two other changes you'll see. Every glass surface casts one outer shadow now, where a card drew four layers. And controls placed in a Popover or a GlassDock no longer draw a plate of their own: a SegmentedTabs track, a toggle item, a field or a Select trigger sits flat in the popover or the dock, a field with one edge that holds 3:1 against it. If you'd like the same for a plate of your own, put `data-seats` on it.

If you ever want rounder controls, `--radius-control: var(--radius-pill);` at your root gives every control a 16 px corner. That is a full pill only on a control up to 32 px tall; a 40 px Button gets 16 px corners, not round ends.

The germination dashboard and report in the atlas repository are still on glass 7.0.0, so nothing changes there until they move. When they do: they set `--glass-under-shadow-quiet`, `-default` and `-vivid` to your plate cast (`dashboards/vft-germination/styles/vft-tokens.css:89-91`, `reports/vft-germination/design/paper-tokens.css:81-83`), and from 11.4.0 the glass tiers draw their rim and one shadow, `--glass-shadow-<tier>`, and no longer the under-shadow. Set the cast there (`--glass-shadow-resting: var(--vft-plate-cast);` and so on) to keep it.

Thanks,
Mike

### value.js and color

Hi value.js,

This is for the library's demo and the color site alike, since both are this repository. 11.4.0 gives glass controls 6 px corners and surfaces 10 px. Your buttons, toggles, tabs, fields and Select triggers become rounded squares where they had round ends or 16 px corners; menu rows sit at 4 px inside their menu, where they were 10; your cards, dialogs, popovers and the picker's plate go from 16 px to 10; badges go to 4 px.

The Chip has a new default shape, `rounded`, the control corner. So the chips that name no shape change: the Featured chip in the search bar (`demo/palettes/browser/search/SearchFilterBar.vue:52`), the tag chips (`TagChipSet.vue:18`) and the API status chip (`demo/shared/ui/api-status/ApiStatusChip.vue:14`, `chipVariants()` with no `shape`). Pass `shape="pill"` (or `shape: "pill"` to `chipVariants`) on any you want to keep as they are now, at 16 px. The easing tiles' icon chips (`shape="icon"`, `EasingSpecimenStrip.vue:114`) become rounded squares at the control corner, as icon buttons do; the comment in `GradientEasingEditor.vue:289` that calls them glass's icon circle will be out of date.

On shadows: every glass surface casts one outer shadow now. A card's cast is its rim and `--card-cast-rung`, which reads `--shadow-card`, so your `--shadow-card: var(--shadow-cartoon)` (`demo/styles/foundation.css:544`) is the whole cast.

The embed is worth a look. Its rule (`demo/app/embed/EmbedPicker.vue:111-113`) sets `--glass-under-shadow-default` and `--card-cast-rung` to `none` beside `--shadow-card: var(--shadow-sm)`. A `none` inside a shadow list makes the whole list invalid, so on the glass you have now the embed's cards draw no rim and no shadow at all, not the small shadow the comment above the rule describes. 11.4.0 keeps that as it is: the cards stay bare. If you want what the comment says, delete the two `none` lines and keep the `--shadow-sm` one; the cards then draw their rim and one `0 2px 8px` shadow, which the slice's padding holds.

Controls placed in a Popover or a GlassDock now sit flat in it, with no plate of their own, a field keeping one edge at 3:1. For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, and 16 px corners, not round ends, on a 40 px Button or toggle.

Thanks,
Mike

### keyframes.js

Hi keyframes.js,

11.4.0 gives glass controls 6 px corners and surfaces 10 px, and badges 4 px. Your dock's own seats stay as they are; buttons, tabs, toggles, fields and Select triggers elsewhere become rounded squares, and menu rows sit at 4 px inside their menu, where they were 10.

Your critical CSS sets `--radius-card: 1rem` and `--radius-pill: 1rem` at the root (`scripts/build/vite/critical-css.ts:57-58`), and it stays in the page after load, so it outranks glass's own values. With the card line there, 11.4.0 splits your surfaces. Cards, popovers, menus, Select lists and toasts read `--radius-card`, so they stay at 16 px. Dialogs and sheets now read the new surface corner, `--radius-surface`, which is 10 px: the keyboard shortcuts dialog and the menu's dialogs (`demo/app/dock/menu/KeyboardShortcutsModal.vue`, `MbabbMenu.vue`) go from 16 px to 10, over 16 px cards, the controls pane's phone sheet (`ControlsPaneWrapper.vue`) from 24 to 10, and hints from 12 to 10.

To keep every surface together at 16, put `--radius-surface: 1rem;` where the card line is: the cards read it too, so the card line can go, and dialogs stay at 16, the phone sheet goes from 24 to 16 and hints from 12 to 16. To take glass's new corners everywhere, drop the card line, and every surface is 10 px. The pill line matches glass and can stay.

The Chip's default shape is now `rounded`, so the three telemetry chips (`demo/scenes/sequence/SequenceTarget.vue:73`, `demo/scenes/spring/SpringTarget.vue:88`, `demo/scenes/square/SquareScene.vue:55`) get the control corner. Add `shape="pill"` to keep them as they are now, at 16 px.

Every glass surface casts one outer shadow now, and controls in a Popover or a GlassDock sit flat in it. For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, 16 px corners on a 40 px Button.

Thanks,
Mike

### fourier

Hi fourier,

11.4.0 gives glass controls 6 px corners and surfaces 10 px. Your dock's own seats stay; buttons (you have a lot of them), toggles, tabs, fields and Select triggers become rounded squares; cards, dialogs, popovers and menus go from 16 px to 10, and menu rows sit at 4 px inside them; badges go to 4.

The morph demo, the paper view and the workspace set `--radius-card: var(--radius-3xl)` (`web/src/components/morph/FourierMorphDemo.vue:259`, `web/src/components/paper/PaperView.vue:612`, `web/src/styles/workspace.css:114`), so cards there keep 24 px while those lines stand. Your relay readers on `--radius-floor` still read 4.

Every glass surface casts one outer shadow now, and controls in a Popover or a GlassDock sit flat in it. For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, 16 px corners on a 40 px Button.

Thanks,
Mike

### daraksha

Hi daraksha,

11.4.0 gives glass controls 6 px corners and surfaces 10 px. Your dock's own seats stay; buttons and fields elsewhere become rounded squares, and dialogs, sheets and popovers go to 10 px. Your portrait frames read `--radius-card` (`src/portraits/frames.css:26`), so they follow it from 16 to 10.

Your shadow lines (`src/styles.css:37-41`) keep doing what they do: cards stay flat and floating plates keep the small shadow. Glass's tiers no longer draw an under-shadow, so the two `--glass-under-shadow-* : none` lines are no longer needed.

Controls in a Popover now sit flat in it. For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, 16 px corners on a 40 px Button.

Thanks,
Mike

### gaggle

Hi gaggle,

11.4.0 gives glass controls 6 px corners and surfaces 10 px. Your buttons, toggles, fields and Select triggers become rounded squares; your cards, dialogs, sheets and popovers go from 16 or 24 px to 10. Your docks' own seats stay as they are.

Controls you put in your docks' popovers now sit flat in the popover, with no plate of their own; a field keeps one edge that holds 3:1 against it. A pill dock that scrolls cuts its scrolled edge to the card corner, so that edge is 10 px where it was 16. Every glass surface casts one outer shadow now.

For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, 16 px corners on a 40 px Button.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

11.4.0 gives glass controls 6 px corners, surfaces 10 px and badges 4 px. Your toggle items and buttons become rounded squares.

Your chips ask for their shape, so they keep their meaning. The capsule's chip (`frontend/src/tiles/capsule.ts:57`, `chipAttrs("pill", …)`) keeps its 16 px corner, `--radius-pill`, the "16 corner, not a capsule" your `frontend/src/tiles/chip.ts:3-4` describes. The icon chips on the car, the sheet head and the tiles (`car.ts:118`, `sheet_head.ts:140`, `tile.ts:156`, `:191`) become rounded squares at the control corner, as icon buttons do. The slide's thumb draws its own circle (`slide.css:194`), so it stays round.

Your tiles keep 24 px: the plate sets `--radius-card: var(--radius-3xl)` (`frontend/src/tiles/css/plate.css:18`), which they read. Your confirm dialogs and the phone sheet go from 24 px to 10. Glass's DialogContent and SheetContent write their corner inline, as `--radius-ctx`, and an inline value wins over the rule in `frontend/src/tiles/css/sheet.css:18-20`; that rule has drawn nothing since 11.2.0, and the 24 you see today is glass's own inline value, which becomes `var(--radius-surface)` in 11.4.0. To keep both at 24, replace the rule with `.sheet { --radius-surface: var(--radius-3xl); }`. Both plates carry `.sheet` (`sheet.ts:415`), and the inline corner reads `--radius-surface` on the plate itself, so the line reaches the dialog and the phone sheet and nothing else. Popovers and menus go from 16 to 10 and hints from 12 to 10.

Your scale copy (`frontend/src/styles/scale.css:125-129`) sets `--radius-strip: 12px`, which keeps a vertical strip at 12 px where glass now draws 6; drop it, or regenerate the copy, to follow. Your scale drift check will show the new values.

Every glass surface casts one outer shadow now, and controls in a Popover or a GlassDock sit flat in it. For rounder controls, `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner: a full pill on the small ones, 16 px corners on a 40 px button or toggle.

Thanks,
Mike

### slides

Hi slides,

Nothing changes until the decks move past glass 3.13.0. When they do, controls will have 6 px corners and surfaces 10 px, and your deck's own radius and tier shadow lines (`src/styles/deck.css:89-92`, `:190-192`) will stand as you wrote them. `--radius-control: var(--radius-pill);` at the root gives every control a 16 px corner, a full pill on the small ones.

Thanks,
Mike

### the invitation

Hi,

In 11.4.0 the admin's glass buttons, tabs and one-line inputs get 6 px corners where they had round ends or 16 px corners, and its badges get 4 px. Your theme sets the card corner to 1.75rem and the field corner to 1.125rem (`admin/style.css:120`, `:122`), so cards, popovers, menus, the Select's list and toasts stay at 28 px, and textareas at 18.

Two corners follow your `--radius: 0.875rem` (`admin/style.css:119`), since glass's surface corner now reads `--radius`: hints go from 12 px to 14, and dialogs and sheets from 24 px to 14. The `--radius-dialog` line (`admin/style.css:121`) doesn't reach the Dialog, in 11.3 or now; the Dialog drew 24 px before from glass's own value. If you want dialogs and sheets at 28 like the cards, replace the card and dialog lines with `--radius-surface: 1.75rem;`, which every surface reads; a one-line hint, about 37 px tall, then has round ends, since 28 is more than half its height. If you'd rather the buttons and inputs match the textareas, add `--radius-control: 1.125rem;` beside them. `--radius-control: var(--radius-pill);` gives them 16 px instead, a full pill only on the small ones.

Every glass surface casts one outer shadow now.

Thanks,
Mike

### the wedding tracker

Hi,

I read the tracker from its live stylesheet, since its folder is closed to me. It carries glass from the 11.1 line, and its own `:root` sets `--radius-card: var(--radius-3xl)` beside the `--hq-` colours. On that glass, cards, popovers, menus, the Select's list, toasts and dialogs all read that line, so they are 24 px; sheets are 24 from glass's own value, and hints 12.

When it moves to 11.4.0, glass's controls (buttons, tabs, toggles, fields, Select triggers) get 6 px corners where they had round ends, and badges 4 px. The surfaces split. Cards, room cards, popovers, menus, the Select's list and toasts still read `--radius-card`, so your line keeps them at 24. Dialogs and sheets now read the surface corner, `--radius-surface`, which is 10 px, so they go from 24 to 10, and hints go from 12 to 10. A dialog would then be squarer than the cards and popovers around it, 10 against their 24.

To keep them together, put `--radius-surface: var(--radius-3xl);` at the root: every surface reads it, so dialogs and sheets take 24 with the rest, and your `--radius-card` line can go. Hints read it too: a one-line hint, about 37 px tall, then has round ends, since 24 is more than half its height, where it had 12 px corners. To take glass's new corners everywhere instead, drop the `--radius-card` line and every surface, cards included, is 10. For rounder controls, `--radius-control: var(--radius-pill);` gives every control a 16 px corner, a full pill only on the small ones.

Two more things you'll see coming from 11.1. Every glass surface casts one outer shadow, where a card drew several. And since 11.2.1 a Card no longer lifts when something inside it takes keyboard focus; if a card whose face is one button should lift, a rule such as `.my-card:has(.my-open:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }` brings it back.

Thanks,
Mike
