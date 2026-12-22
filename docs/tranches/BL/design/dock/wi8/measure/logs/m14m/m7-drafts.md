#### atlas

Hi,

Here's what the dock redesign changes in the docks atlas mounts and what I found on your own layouts. It's a minor release of its own and takes its number when it ships; 11.4.0, with the new corners for buttons, cards and hints, should come first.

- **Corners.** A dock now rests on the card's corner by default, open and folded, at any height: 16 px on today's tokens and 10 px once 11.4.0's corners are in. Your seven docks already ask for `shape="rounded"` (`PlateDock.vue:465`, `PlateControls.vue:158`, `PlateReadingDock.vue:69`, `StickyScene.vue:200`, `EntityDetail.vue:889`, `Dock.vue:624` and `:717`), so they take it as they are. Your recipes layer still sets each dock's corner from `--radius-dock` (`recipes/containers.css:45-47`), and that equals your `--radius-card` (both `--radius-surface`, `tokens/radius.css:28` and `:31`), so nothing you see changes. In my last test the dock held its corner in every frame of a fold and an open; I'll read your docks with the counter-scaled corner in `recipes/containers.css:46-58` taken out and tell you whether it can go.
- **Buttons follow the dock's corner.** A button's corner is the dock's less its padding, never under the 6 px control corner, so with your 10 px docks and 4 px padding the buttons are 6 px: the value your `--dock-control-radius` and `--dock-layer-tab-radius` set (`recipes/containers.css:49-50`, `MembraneTitleLozenge.vue:226`). Both can go when you take the release. Selects and segmented controls set in a dock take the same corner.
- **The current button** carries a thin edge at 3:1 beside its fill, the form 11.3.1 gave the selected segment, so the current page reads without relying on colour. It fades in and out with the fill over 120 ms. A hover, a button whose menu is open and a switch whose icon shows its own state get none; a word button that switches on and off can pass `active` to carry it. `--dock-active-shadow: none` on a dock takes it off. A segmented control set in a dock draws the same edge and no recess; the selected segments in your dials' popovers keep 11.3.1's edge as they are.
- **Hovers** fade in over 120 ms instead of 200; in my last test they settled in 117 to 127 ms, and the current button's edge faded in and out over 117 to 123 ms on a tab and on a select trigger.
- **How long a dock waits.** A dock a hover opened, like PlateDock outside a panel, folds 2.4 s after the pointer and focus leave it. A dock opened by a press, mounted open, or opened by your own `expand()` (`PlateDock.vue:141`, `useDockCollapse.ts:110`) keeps 6 s, and 3 s for the controls preset. In my last test those were 2.41 s, 6.0 s and 3.0 s, in both browsers I test.
- **Your figure headers as production has them.** In my last test nothing beside the dock moved in any frame at 1440 and at 390, light and dark, opened by hover or by a press and closed by a press outside, a pick or Escape, in both browsers I test. `data-morphing` stays the signal to key on through 12.0.0. A dock that sits beside other things in its row now opens over the row and moves nothing beside it, which is what your header's lift does today, and on my copy of your header with the lift taken out nothing beside the dock moved either. The dock's own glass no longer jumps in the first frame of an open or a fold: in my last test no frame stepped more than twice the frames beside it, at 1440 and 390, by a hover and by a press, light and dark, in both browsers I test. One thing is left there: at phone width each open raises one ResizeObserver loop warning in the console, in both browsers I test. I'll settle that before I ask you to drop your lift.
- **Your rail as it folds and as its rows change.** The section that leaves holds its place across the rail as it folds, so the 36 px step you reported should be gone. The dock carries its own glass through a fold and through a change of its buttons, the resize morph your `useRailResize.ts` header waits for. In my last test, with your width ride (`Dock.css:81-100`) and inset ride (`:44-49`) taken out, the section rail opened and folded moving at most 2.4 px across in any frame and rested on the rail's box, in both browsers I test; with them in, the glass trails your width mid-fold. On the home rail at 900 and 1024 px (`:101-117`), and on the open rail taking and losing a row (`useRailResize` with `:207-247`), the glass moved the same with your code in or out. So please delete all four in one commit with the bump, with your `Dock.home.browser.spec.ts` "rail morph" cases as the check. Reading `--dock-expand-t` for paint stays fine; the size, scale, place and margin of the dock's own box and regions should be the dock's alone.
- **Shadows.** Every dock keeps its one shadow. A dock that sits in the page is flattened by `--shadow-dock-override: 0 0 0 transparent` on it, as your sheet dock does (`EntityDetail.vue:1675`); `none` would drop the dock's rims too. Your sentinel can set or clear it on a stuck dock. Once 11.4.0 is in, `data-glass="opaque"` on `<html>` will turn the dock solid with every other surface.
- **The ends.** In a horizontal dock the padding at each end follows the padding at the sides: 8 px where the ends had 12. The cockpit preset your figure docks use goes from 6 px at each end to its 4 px sides. Wherever you set the inline padding yourself, your value stays.
- **On a touch tablet.** A dock with nothing in `#collapsed` rests open on a device that can't hover. Your section rail is that kind of dock from 768 px; one `collapse()` once the rail binds rests it folded as today.
- **Button fills.** Hovered and current buttons are light steps of the dock's own text colour: 6.5 % on hover in light and 5 % in dark; the current button a little stronger in light and a hover's fill in dark, so every current word reads at AA's 4.5 to 1 on a warm dark page, pressed or not, where today's step left a few at 4.3 (in my last test 4.8 at rest and 4.6 pressed, the lowest, with the glass's blur). In dark its thin edge is what tells it from a hovered button. One case is still short: in dark on a warm page, a selected segment's edge stands 2.9 to 1 off a hovered neighbour, just under the 3 to 1 I hold it to, and I'm settling that before the release. A press adds 2 %, more under Reduce Motion, where a press doesn't shrink the button. If you set `--dock-control-hover-bg` or `--dock-control-active-bg`, please set them on the dock itself.
- **Icons.** An icon you haven't sized fills nine tenths of its button, about 40 px in your 2.75rem buttons. A size of your own stays, so PlateDock's More handle keeps its 18 px.
- **Your dials.** A dock trigger's word is drawn at full ink, so the colour in `PlateDial.vue:172-176` can go. Your own well and edge on the dials stay the way to draw them. `--scale-press-dock: 1` stays your opt-out from the press's squish.
- **Focus.** A figure dock you opened by keyboard, which then folded under a still pointer, opens again when the pointer moves inside it.
- **The controls preset** folds once it holds two or more controls. Folded it's a 52 px square, 16 px in from its corner.
- **Not in this release:** the paper option (your interim rule stays right) and the scroll fold (your own scroll rule stays). Your rail still keeps the reader's chapter in its middle; tell me if that's more motion than you want while reading.
- **Search.** The dock's search helper and its `#search` slot are deleted in the redesign. atlas calls neither.
- **The search bar and the control bar.** In glass, the order's "the search bar and control bar should be better" reaches the docks they're built from, through the changes above: the corners, a segmented control seated in a dock with its edge, the hover clock, the waits, and a dock that opens over its row. The Command field takes the 6 px control corner in 11.4.0. How the bar folds and what it holds stay yours; tell me if it needs a part glass doesn't have.
- **The theme toggle.** Your rail and phone bar now mount your own `DockThemePicker`, so glass's new toggle face doesn't reach them; nothing to change.

Thanks,
Mike

#### fourier

Hi,

Here's what the dock redesign, a minor release of its own, lets fourier delete, what to keep, and how the docks will look.

- The scroll fold comes in a later release, so please keep folding the app dock on scroll in your own code for now.
- The three lines that set `--dock-trigger-min-height: var(--dock-control-size)` can go: `AppDock.vue:820` (`:817` on `f62g`), `StageDock.vue:130` and `AnimationControls.vue:540`. A trigger in a dock is at least one button square, so your trigger-width check should pass at 390.
- The `keepOpen()` and `release()` calls around your menus can go, in `AppDock.vue`, `UserSlugBar.vue` and `AnimationControls.vue`, with the `keep-dock-open` on your three Popovers. A menu, popover, dialog or sheet opened from a dock button holds the dock on its own.
- `StageDock.vue` can give way to the controls preset: one `ControlsDock` with `corner="top-end"` and `within="parent"`, passing `expand-on="press"` through, with the folded icon in `#collapsed` and Edit contour in `#persistent-end`. Its `fold` prop, the counted hold and the collapse after an outside press (lines 45 to 76) go. `EditorControlsDock` never folds, so it's best left a `GlassDock`.
- The `ScrollProgressRim` you teleport into the app dock can sit in the dock's `#rim` slot and follow the glass's outline in every frame.
- Your Home button's `as="a"` with its `href` (`AppDock.vue:627`) keeps working, and a link no longer gets a button's `type`.
- **Corners.** A dock now rests on the card's corner by default. Your app dock asks for `shape="pill"` and keeps its round ends through 11.x; I plan to remove that option in 12.0.0. `AnimationControls.vue:395`'s `shape="card"` dock never folds (`:collapse="false"`, `:396`), so only its open corner changes. Buttons follow their dock's corner: circles in the app dock, rounded squares in the card dock.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your theme seat sets `aria-pressed` as an attribute rather than `active` (`DarkModeToggle.vue:36-46`), so it gets no edge, and neither does a button whose menu is open; in my last test both stayed bare in both browsers I test.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, or one your `expand()` calls open (`AppDock.vue:531`, `:578`), keeps 6 s.
- When the app dock's buttons change, its glass glides to its new width, and a fold or an open ends without a small step back. A row that just fits no longer scrolls, so your theme press moves the row 0 px at each width where it used to.
- On a phone the app dock's row keeps scrolling as today; the new carousel is for a row of buttons of one size with no divider in it.
- **The look.** In dark the glass is firmer (1.44 to 1 off a warm dark page instead of 1.01, the page still showing through) and blurs 11.2 px where light blurs 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark; the current one is a little stronger in light and takes a hover's fill in dark, so its words read at AA's 4.5 to 1, and its edge tells it from a hovered one. In the animation and editor docks an unsized icon fills nine tenths of its button; the stage dock's icons are half their button once it's the controls preset; the app dock keeps your 24 px.
- **The theme toggle.** Your theme seat is your own `DarkModeToggle.vue`, a `DockControl` that draws your morph, so glass's new toggle face doesn't reach it; nothing changes there.
- **Not in this release:** the overflow button you asked for (please keep your own measure), and a ceiling for menus over a live stage.

Thanks,
Mike

#### Home Assistant

*If the owner strikes `data-capsule`'s README line (question 26; C13-2), add a bullet: "**`data-capsule`.** The dock's README no longer documents this attribute, and your two unit tests read it (`tests/frontend/unit/r16/fix6_capsule.test.ts:64` and `r17/dock_seats.test.ts:187`). Each test already queries the capsule's element beside it (`.dock-capsule-plate` at `fix6_capsule.test.ts:69`, `.dock-capsule` at `dock_seats.test.ts:186`), so each is a one-line switch to that query." If he takes the mark's right-to-left branch out (question 26's B; C13-5), add: "**Right-to-left languages.** The current-page mark's right-to-left branch goes. Your dock takes its direction from each user's language, so please set `dir="ltr"` on `nav.shell-nav` in `shell_dock.ts`'s render, one line."*

Hi,

Several changes in the dock redesign touch the Home Assistant dock, a few of your lines can go, and one thing you asked for isn't in it. It ships as its own minor release and takes its number then.

- **Your dock's shape.** A dock now rests on the card's corner by default. Yours asks for `shape="pill"` (`shell_dock.ts:289`) and keeps its round ends through 11.x; I plan to remove that option in 12.0.0, and you'll hear before then. Its buttons stay circles in a round dock.
- **The current tab** carries a thin edge at 3:1 beside its fill, so it reads without relying on colour; a hover has none, and the edge and the fills fade over 120 ms. `--dock-active-shadow: none` on `.shell-dock` takes the edge off.
- **The selected fill around a short word.** The fill now takes the tab's exact width rather than whole pixels. In my last test, read by the boxes of the icon and the word, it sat within half a pixel on every tab (Rooms and Media included, where the last build left 1.1 and 0.6 px), also with the dock scaled, with the current tab held pressed and with the dock blooming in, in both browsers I test. Read on the ink, the rest is the space inside your icon's drawing and the word's spacing.
- **Icons and words.** Your worded tabs keep the 4 px between icon and word. A tab sizes its direct `svg` at one and a half times the word; your kit's unlayered icon base in `tiles/css/marks.css` still wins unless `.shell-dock .dock-tab-button > .glyph` takes `1.5em`.
- **The icon buttons.** Your rules in `tiles/css/tabs.css` read `--dock-icon-glyph`, nine tenths of the button in the redesign, so those icons grow from 20 px to about 36 in a 40 px button. `--dock-icon-glyph-ratio: 0.5` on `.shell-dock` keeps today's size.
- **The capsule** with your faces and gear parts from the dock as it opens and merges back as it folds, hidden while folded. It moves as two plates with nothing scaled, and each plate now draws its own shadow instead of one shadow around the whole dock: in my last test, inside a shadow root like yours, no pale strip showed beside the glass at any phone width. If you draw a shadow on `.glass-dock` yourself, please move it to `--shadow-dock-override` on the dock. On a tablet, a tap on a capsule button just after a long press opened the dock lands on that button, as it has since 11.2.1; the last build lost that, and in my last test it held again in both browsers I test. People holding the fold while its sheet is open keeps working.
- **Inside your shadow root**, focus on a capsule button goes to the folded face as the dock folds, and a press on a dock button inside the shadow root folds nothing.
- **On a phone** your row needs nothing: under 600 px the five page tabs stand whole (`shell_dock.ts:14-17`). If a row of tabs of one size ever scrolls, it shows whole tabs only, an odd number, the current one in the middle, flush at either end. In my last test, on a copy of your dock, the dock's box at 390 px matched 11.2.2's, and at 1000 px and wider it was its tabs and 8 px ends, 19 to 53 px narrower than 11.2.2's, which widens the current tab; `dock_fit.ts` should need no change.
- **Your worded row from 1104 to 1216 px** keeps scrolling as today, with the word at its edge cut. Your glyph dock below 1232 px stays the way out.
- **Tab height.** On a desktop, worded tabs grow to the button height, 40 px, where they measure 38 today.
- **Lines that can go:** `--dock-open-pitches` and `--dock-open-seat` in `tiles/css/tabs.css`, the trigger rule in `styles/scale.css`, and the `data-dock-glyph` attribute in `tiles/dock_parts.ts`.
- **Your `@source` list.** The redesign removes or renames some of the dock's dist chunks; I'll send the list from the release's own build against the one you pin.
- **Folding.** Your dock keeps a hold on glass's fold for as long as it's mounted and folds itself (`tiles/dock_fold.ts`), so glass's new waits don't reach it. Your `IDLE = 6000` (`dock_fold.ts:76-79`) copies glass's old single wait; glass now waits 2.4 s after a hover and 6 s otherwise, if you'd like the house to match. Folding only on scroll and idle isn't in this release.
- **Still to come:** an avatar stack for the faces, the overflow menu, and one base size in px in 12.0.0.

In dark the glass is firmer, so the dock stands off a busy page more and still shows it through, and it blurs 11.2 px against 16. In dark the current tab takes a hovered tab's fill, so its word reads at AA's 4.5 to 1, and its thin edge tells the two apart.

Thanks,
Mike

#### speedtest

Hi,

Not much changes for speedtest in the dock redesign, a minor release of its own, but a few things are worth a look in both themes.

- **From 11.0.1.** Moving also brings 11.0.2's to 11.3's docks. Yours never fold, so the main change is that in dark a hovered, pressed or selected button is drawn lighter than the glass.
- **Corners.** A dock now rests on the card's corner by default, the same at any height: 16 px today and 10 px once 11.4.0's corners are in. Your app dock asks for `shape="pill"` (`Dock.vue:259`), so it keeps its round ends and round buttons through 11.x; I plan to remove that option in 12.0.0.
- **The fills.** Hovered, current and pressed fills are steps of the dock's text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1), and the current button also carries a thin edge at 3:1; your settings button gets none while its menu is open. Hovers fade in over 120 ms. Inside a dock glass no longer reads `--dock-control-safe-inset`, so `design/tokens.css:996` and `SurveyResultDock.vue:244` can go.
- **Icons.** Back, Stop and Retake fill nine tenths of their button, nearly twice today's size. `--dock-icon-glyph-ratio: 0.5` on `.dock-signature .glass-dock` keeps today's sizes. A tab sizes its direct `svg` at one and a half times the word, so your `.dock-glyph` rule can go from the tabs.
- **The plate.** `design/register.css` sets the glass's veil itself, so yours keeps `--material-bg-dock`; I'll read whether the dark blur's drop to 11.2 px reaches it on your composition.
- **The theme toggle** in your settings panel gets a warm sun and a cool crescent; `--toggle-tone` on an ancestor sets one colour for both.

`--dock-scale` keeps working. `DockBackgroundToggle` is deleted, which you'd already dropped.

Thanks,
Mike

#### gregg

Hi,

A few deletions open up in gregg with the dock redesign, a minor release of its own, plus three things that didn't make it.

- **Reduce Motion.** Under Reduce Motion the dock's glass eases to its new width on the dock's own reduced clock while the two faces cross-fade in place, which is what your reduce branch in `dockFold.ts` does. A dock that sits beside other things in its row now opens over the row from the edge it rests against. On my copy of your figure dock under Reduce Motion, with your branch out, the figure's title stays put in every frame and the whole growth eases, at 1440 and 390, in both browsers I test (at phone width in Chrome the first eased frame still steps further than the frames beside it, which I'm smoothing). With your branch in, the title beside the dock moves about 14 px at desktop width and 4 px at 390, where 11.3.1 holds it still. Your comment at `dockFold.ts:32-37` says to delete the reduce branch once glass keeps the fade and the ease under reduce, which it now does, so please delete `onFlip`'s reduce half (`dockFold.ts:334-420`) in the commit that takes the release.
- **A dock in its row.** A dock that sits beside other things in its row now opens over the row and moves nothing beside it. Your figure dock opens over its neighbours rather than into the 6rem `Figure.vue` holds before it mounts. Once the Reduce Motion fix is in I'll read your figure with that space taken out and tell you whether it can go.
- **Corners.** Your docks all ask for `shape="pill"` (`PageDock.vue:540`, `Figure.vue:1297`, `HeroPlate.vue:1217`), so they keep their round ends and round buttons through 11.x, while a dock that asks for no shape now rests on the card's corner. I plan to remove the round option in 12.0.0, and I'll write before then.
- **The gliding mark stays**, painted in the dock's current fill, and the current button carries a thin edge at 3:1 beside it. Hovers fade in over 120 ms.
- **The fills.** You set `--dock-fg-on-aurora` on `.glass-dock`, so hovered, current and pressed fills follow your ink: 6.5 % on hover in light and 5 % in dark, and the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1, with its edge telling it from a hover. Your own current fill (`style.css:513-523`, 9 % in light and 24 % in dark) still wins over glass's while it's there, so that dark step doesn't reach your docks yet. Its comment says to delete it once the library's active fill steps off the plate in both schemes, which it now does, so it can go with the bump. Words in a dock stay at full ink whether or not their button is current; that's my answer to your note about the muted labels.
- **The touch reset.** Could you remove the `(hover: none)` rule in `style.css` that clears a hovered dock button's background? Under a finger a pressed button also counts as hovered, so while it stays gregg's buttons show no press on touch.
- **PageDock's row.** A `role="group"` child of the row is a frame whose buttons are the snap targets, so your `scroll-snap-align` rules can go, and `--dock-open-seat: max-content` no longer does anything.
- **Tabs** grow to the button height, 40 px on desktop and 44 on touch, and a worded tab with an icon is 4 px wider.
- **Icons.** An unsized icon fills nine tenths of its button, including the theme's sun and moon through `.page-dock__glyph`.
- **The ends.** With your 4 px block and 6 px inline padding, the ends rest at 6 px. Set the inline padding to 4 px if you want the ends to match the sides.
- **The folded face** is as wide as its words and never narrower than it is tall, so in `style.css:1097-1108` the `aspect-ratio` and `inline-size` lines can go.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened keeps 6 s.
- **Not built:** a compact density option (`--dock-padding-block: 0.25rem` on a dock gives it), trailing always-shown buttons that give way on a narrow screen, and a dock that doesn't fold on a press outside it.

Thanks,
Mike

#### value.js

Hi,

Nine notes for value.js on the dock redesign, a minor release of its own: colour, corners, the width jumps from your four-site study, folding, the crossfade in your top dock, the glass, the overflow menu, tooltips and bytes.

- **Colour.** Inside a dock, hovered, current and pressed fills follow your `--dock-fg-on-aurora`: 6.5 % on hover in light and 5 % in dark, the current one a little stronger in light and a hover's fill in dark so its words read at AA's 4.5 to 1, 2 % for a press and a stronger step under Reduce Motion. The current button also carries a thin edge at 3:1, which in dark is what tells it from a hovered one, and the fills and the edge fade over 120 ms. A `DockControl` outside any dock keeps today's fills.
- **Corners.** A dock now rests on the card's corner by default unless it asks for `shape="pill"`, and its buttons follow that corner as rounded squares; your view select (`DockViewSelect`) becomes a rounded rectangle on the same corner. Docks with the default padding get 8 px shorter along their row.
- **The width jumps.** When a dock's buttons change, its glass glides to the new width at all four sites. A dock that floats over the page changes nothing in the layout while it glides. Your top dock, centred alone in its band, keeps growing on both sides: in my last test a copy of it folded 78 px a side with nothing beside it moving. A dock that sits beside other things in a row opens over the row rather than push it.
- **Folding.** Your top dock mounts open on a desk (`Dock.vue:303`) and keeps 6 s after mount, as now; a dock a hover opened folds 2.4 s after the pointer leaves.
- **The crossfade in your top dock.** Inside a dock, `DockCrossfade` no longer reserves or measures. The `reserve="inline"` and `:key="kept"` in `ActionBarLayer.vue` can both go.
- **The glass in dark** is firmer, about 43 % card colour where 11.1.0's is 18 %, and blurs 11.2 px against 16. `--glass-level-dock: 0.1` beside the `--glass-level: 0.1` in your more-contrast block keeps your docks there.
- **The overflow menu** isn't in this release, so the priority measure in `ActionBarLayer.vue` stays.
- **Tooltips.** The tooltip work comes later, so fourier's workaround and keyframes' `useDockTip` stay.
- **First-load size.** In my last test our page of the dock parts you use and their menus loaded 113,023 bytes compressed: 8,726 more than on 11.1.0 and 3,640 fewer than on 11.3.0 and 11.3.1. A packed build of that test is ready (`glass-ui-dock14.tgz`) if you'd like to run it on daraksha's heaviest page, each route against its cap (125 KB, and 130 for Scripture) and the total against 490 KB; I'll send the release build's figure when it ships.

Thanks,
Mike

#### daraksha (through value.js)

*If the owner takes question 26's crossfade row (RU-424), add to the `DockOutlet` bullet: "Keep any `DockCrossfade` or `DockLayerGroup` in the dock itself rather than in an outlet: through `DockOutlet` it would swap its faces in one frame."*

Hi,

Could you pass these along to daraksha?

- **From 11.1.4.** Moving to the dock redesign also brings 11.2's and 11.3's docks, whose notes cover them; the redesign keeps the gliding mark, the progress rim and the folded face of always-shown buttons.
- **Corners.** A dock now rests on the card's corner by default, open and folded. daraksha's site dock asks for no shape, so it becomes a rounded square unless it asks for `shape="pill"`, which glass keeps through 11.x and plans to remove in 12.0.0. Its buttons follow the dock's corner.
- **The theme button, and question 6 of my earlier letter.** There's now a third route beside your own split and the corner dock: `#capsule`, a slot whose buttons part from the dock's end as it opens and merge back as it folds. A capsule is hidden while the dock is folded, where daraksha's theme button shows at rest. If that suits you, `#capsule` could replace your own button, the neck and `follow()` now; if not, your split stays yours until 12.0.0.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your `.pages` ring (`SiteDock.vue:520-530`) sets the same token, so it replaces glass's edge on the pages; keep it, or drop it for glass's 1 px edge. `HeadDock.vue:199` keeps the reader's dock bare. A dock a hover opened folds 2.4 s after the pointer leaves.
- **Width and frames.** When the site dock's buttons change, its glass glides (298 to 348 px today), and an insertion elsewhere on the page no longer restyles the dock.
- **The ends.** Your site dock's sides are 6 px, so on a desk its ends go from 12 to 6 px; `--dock-padding-inline: 0.75rem` on the desk dock keeps today's ends if the Portraits' wide control needs the room.
- **Glyphs.** Your icons sit in `.seat`, so `--site-glyph-fill` still sizes them. Until the controls dock moves to the preset, `.seat-glyph` reads `--dock-icon-glyph`, nine tenths of the button where 11.1.4's is half.
- The two `--glass-veil-dock: var(--glass-veil-base)` lines in `SiteDock.vue` and `ControlsSeat.vue` equal the default and can go. Adding `--glass-level: var(--glass-level-dock)` beside the neck's `--glass-veil-tier` keeps the neck reading with the two plates in dark.
- The controls dock can become the controls preset (`dockHold.ts` can go), and the reader's Focus, Verses and Page can be one `SegmentedTabs`.
- The `Teleport`s that put page buttons into the site dock (`NameDock.vue:93`, `ColourPage.vue:235`, `MotionPage.vue:154` and `:164`) can become `DockOutlet`. It names the dock by its `id` in `to` and the part in `region`, so the dock's parts need no ids of their own and appear when an outlet asks for them, and it gives its buttons the dock's context, which a `Teleport` doesn't carry.
- On daraksha's near-black ground the firmer glass stands 1.08 to 1 off the page (today's 1.02); in light 1.31 (today's 1.21). On the site dock, in dark, the current button takes a hovered button's fill, so its word reads at AA's 4.5 to 1, and its edge (your ring on the pages) tells the two apart; the reader's dock keeps its own fill (`HeadDock.vue:197`).
- **Size.** On my last test page the dock is 8,726 bytes over 11.1.0's and 3,640 under 11.3.0's. Before the release I'll build daraksha's heaviest page on it with the deletions it allows and read each route against its cap, or tell you if the site has to stay on 11.1.4 for now.

Thanks,
Mike

#### slides

Hi,

There's one visual change for slides in the dock redesign, a minor release of its own, and a few smaller ones. slides is on 10.1, so the move also brings 11.0's to 11.3's changes, which their notes cover.

In dark the dock's glass is firmer, about 43 % card colour where 11.1.0's is 18 %, and hides more of the slide while still showing it through; it blurs 11.2 px against 16. That includes the deck dock on a dark slide in a light deck. Light takes one more step of ink, which reaches the frosted plate `decks/parkway-lab/theme.css` gives a light deck dock.

The dock now rests on the card's corner rather than round ends, and its buttons follow that corner as rounded squares. Button fills are steps of the dock's own text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark), and the current button carries a thin edge as well, which in dark is what tells it from a hovered one; the settings button gets none while its menu is open. The theme toggle gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour for both. Icons are nine tenths of each button: about 32 px in your 2.25rem buttons on a desktop, and on a phone your 23 px rule in `DeckView.vue` still sets them.

Would you mind opening a deck in dark mode once the release is out? A quick look would settle it.

Thanks,
Mike

#### keyframes

Hi,

Here's what the dock redesign, a minor release of its own, changes for keyframes.

- `graspHeld` stays exposed through this release and goes in 12.0.0.
- **Play under the pointer.** In my last test Play moved 0 px as the transport opened and folded. Your transport sits alone in its row, so it keeps growing on both sides as today (97 px a side on my copy), and nothing beside it moves. ChromeDock, centred in its fixed bar, keeps growing on both sides too.
- **On a phone** the transport rests open, since it has nothing in `#collapsed`, so a tap on Play plays.
- The `keepOpen()` and `release()` calls around the scene and channel Selects can go, and MbabbMenu's hold can shrink to the moment between its menu closing and a dialog opening. The RibbonBar stays a `GlassDock` with `:collapse="false"`.
- **Corners.** A dock now rests on the card's corner by default, and its buttons follow it as rounded squares; the scene select becomes a rounded rectangle on the same corner. Your critical CSS sets `--radius-card: 1rem` outside any layer (`scripts/build/vite/critical-css.ts:47`), so your docks keep 16 px, and their buttons 8 px, until that line goes.
- **The look.** In dark the glass is firmer and blurs 11.2 px against 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; the current button carries a thin edge beside its fill, and in dark, where its fill is a hovered button's, the edge tells them apart. The docks are 8 px shorter along their row. The Apply CSS tab grows to 40 px on desktop and 44 on touch.
- **Folding.** ChromeDock, opened by a hover, folds 2.4 s after the pointer leaves; a dock opened by a press or by your `expand()` calls (`ChromeDock.vue:387`, `:403`, `:421`; `TransportDock.vue:311`) keeps 6 s.
- When ChromeDock's buttons change, its glass glides, and a fold or an open ends without a step back.
- **Focus.** A dock you opened by keyboard that folded under a still pointer opens again when the pointer moves inside it.
- ChromeDock's unsized icons and the scene list's icons grow to nearly twice today's size; TransportDock's Play and the RibbonBar's icons keep their size classes.
- The theme toggle in ChromeDock gets a warm sun and a cool crescent, at a step that reads against the dock's glass; nothing to change on your side.
- /cube's open dock at 390 still waits on the button that splits off, in 12.0.0. ChromeDock's row has dividers and a worded trigger, so on a phone it keeps scrolling as today. Please keep `useDockTip` until the tooltip work.

Thanks,
Mike

#### gaggle, the report and site line (`site-r-w6`)

Hi,

A few changes reach gaggle's report and site docks in the dock redesign, a minor release of its own, and a few of your lines can go or need a look. I'm writing about the line on glass 11.2.2; tell me if another line takes the release first.

- **Corners.** Your three docks ask for `shape="pill"` (`shell/Dock.vue:127`, `report/page/PageDock.vue:172`, `report/page/dock/DockMain.vue:124`), so they keep their round ends and round buttons through 11.x. I plan to remove that option in 12.0.0, and I'll write before then.
- **Your report docks' own fills.** `report/styles/dock.css:38-40` sets `--dock-control-active-bg: var(--plate-press)` on the dock itself, and `report/page/ViewBar.vue:82` sets `var(--paper)`, so those docks keep your current fills. Glass's fainter dark step for the current button, and its AA reading, don't reach them: keep your lines and check the current word's contrast in dark on your side, or delete them to take glass's step.
- **The crossfade in the report dock.** Inside a dock `DockCrossfade` no longer reserves or measures, so the `reserve="inline"` on your faces (`DockMain.vue:146`) can go.
- **Your capsule** (`DockMain.vue:169`) still parts from the dock as it opens and merges back as it folds. Each of its two plates now draws its own shadow instead of one shadow around the whole dock, and a second press just after the press that opened the dock no longer lands on a capsule button that hasn't appeared yet (none of 24 in my last test, in both browsers I test). A tap on a capsule button just after a long press opened the dock still lands on that button, as since 11.2.1.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; where you don't set your own, the current one is a little stronger in light and a hover's fill in dark, with a thin edge beside it that tells the two apart.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- **Folding.** Your site dock mounts open and keeps 6 s after mount, as do the docks your `expand()` calls open; a dock a hover opened folds 2.4 s after the pointer leaves. The hold `shell/Dock.vue` takes while a dock menu is open can go; the top-of-page and Find holds are yours and stay.
- **The theme.** Glass's toggle in the site dock (`shell/Dock.vue:222`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather. The report dock's theme is your own button wearing glass's class (`ThemeButton.vue:17`). The toggle's new colours apply only to glass's own toggle, so your Lucide sun and moon keep their ink, and the class still sizes them as it does today.
- In dark the glass is firmer and blurs 11.2 px. The report dock keeps its one shadow in its fixed seat.
- The dock's `#search` slot is gone; your search sits in `#capsule` and never used it.

Thanks,
Mike

#### gaggle, the dashboard line (`tranche-c`)

Hi,

If the dashboard line on glass 11.0.0 takes the dock redesign, a minor release of its own, here's what changes for it, and two lines can go.

- **From 11.0.0.** Moving also brings 11.1's to 11.3's docks, whose notes cover them.
- **Corners.** A dock now rests on the card's corner by default, and `--radius-dock` reaches only a dock that asks for `shape="pill"`. Your dashboard dock (`App.vue:101`) asks for no shape, so your `--radius-dock: 28px` (`App.vue:172`) no longer shapes it: set `--radius-card: 28px` on the dock to keep 28 px, or take the card corner. Its buttons follow the dock's corner across its padding, so at 28 px they rest at 20 px (in my last test, on a dock given 28 px that way, each button sat on that corner within half a pixel). `--dock-cap-cut: var(--radius-dock)` (`:175`) does nothing in the redesign, which no longer cuts a scrolled end, and can go.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms, and the current one carries a thin edge beside its fill. Your dock sets its own current fill (`App.vue:169`, `var(--dock-active)`), so glass's fainter dark step for it, and its AA reading, don't reach your dock: keep the line and check the current word's contrast in dark on your side, or delete it to take glass's step.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- The theme toggle (`App.vue:152`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather.
- In dark the glass is firmer and blurs 11.2 px.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, mounted open or opened by your own `expand()` keeps 6 s.

Thanks,
Mike

#### the invitation (through its desk)

Hi,

Here's what the dock redesign does for the invitation's dock. It ships as a minor release of its own.

- **Your shape.** Today Home comes first, then a divider and your reel of cards with `run="plain"`, with day and night and the song in `#capsule` and your own folded face (`SiteDock.vue:776-778` and `:842` on `gallery-paper-1219`). That is all four sections I asked for, and the folded dock shows your own card alone.
- **On a phone glass's row can be your carousel, at a cost I'm still deciding.** Glass's row holds buttons of one size with no divider inside it, so it can't take your divider. Home can sit in the row as one more card and the divider goes, or Home and the divider sit in the always-shown part and the folded dock then shows them beside your card. I'm deciding whether the folded dock should show a site's own folded face alone, which would keep both; until then your own reel keeps all four sections. With seven buttons of one size and without `run="plain"`, glass shows an odd number of whole cards with the current one in the middle, resting flush at either end. In my last test, with two capsule buttons and 44 px cards, three whole cards showed at 390 to 440 px, two at 360 and one at 320, none cut, and the open dock at least 8 px from the screen's sides.
- **Two things an earlier test showed wrong are fixed.** Each piece of glass now draws its own shadow, so no pale strip of page shows between the glass and the shadow: in my last test the page beyond the shadow matched the page itself at every width from 320 to 440 px, light and dark. And a dock that starts folded shows its current card once it opens, by a hover, a press or the keyboard.
- **Day and night after a long press.** On a phone, a tap on day and night just after a long press opened the dock lands on that button, as 11.2.1 fixed. The last build lost that; in my last test it held again, nine taps of nine, in both browsers I test.
- **Your shadow.** You draw `box-shadow: var(--dock-shade)` on `.glass-dock` (`styles.css:2868`). With the dock's shadow on its two plates, yours on the root is a second shadow around the whole pair, and in my last test it brought the pale strip back. Please move it to `--shadow-dock-override: var(--dock-shade)` on the dock with the bump; the plates read it.
- **Its corner.** A dock now rests on the card's corner by default. Yours asks for `shape="pill"` (`SiteDock.vue:778`), so it keeps its round ends and round buttons through 11.x; I plan to remove that option in 12.0.0, and I'll write before then.
- **Your seats** draw their own corner, fill and transition (`styles.css:2965-2973`) and your own current edge (`.home-seat::before`, `:3096-3104`), so glass's new current edge and its 120 ms hover clock don't reach them; both stay yours. Your card, sky and song glyphs are your own markup inside each button, so glass sizes none of them. Home and your linked cards pass `as="a"` with an `href` and stay links, with no button `type`.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves, and one that starts open or that your code opens keeps 6 s. Your own `IDLE` of 6 s (`SiteDock.vue:344-346`) copies glass's old single wait; your hold at mount and the song's links hold stay yours.
- **The capsule** still parts from the dock as it opens and merges as it folds, hidden while folded, as two plates with nothing scaled. A `border-radius` on `.glass-dock` doesn't reach the plates of a dock with a capsule: in my last test, with your 999px on the root, each plate rested on its shape's corner at 1440 and 390, in both browsers I test.
- **The theme toggle** no longer folds the open dock (from 11.2.2), so the turn's hold can go.
- **Under Reduce Motion** a press shows a stronger fill, and the row eases to its page over about 125 ms.
- **Size.** On my last test page the dock loads about 3.6 KB less than 11.3.0's, compressed. I'll send the figure on your own build against your cap before the release.

Thanks,
Mike

#### the wedding tracker (through its desk)

Hi,

Here's what the dock redesign changes for the tracker, and one thing it takes away that the tracker uses. It ships as a minor release of its own and takes its number then. Your live site keeps working as it is, since its glass is built in; this matters when you next rebuild on the new release.

- **The dock's search goes.** The redesign deletes `useDockSearch` and the `#search` slot. Your own sweep found the slot's height jumping in one frame, the dock staying open after `disarmSearch()`, and a helper that asks for a `dockState` no app can give. The matcher 11.3.0 sharpened for you stays, exported as `fuzzyMatch(pattern, text)`. A `DockTrigger` that opens a `CommandDialog` beside the dock, fed your 265 things and ranked by `Command`'s matcher or by `fuzzyMatch` with `ignore-filter`, takes the slot's place, and your `grid-template-rows: 0fr` wrapper and the forwarded `expand`, `keepOpen` and `release` can go with it.
- **Words cut at the row's edge.** With words on every button the row still scrolls below about 1100 px and cuts the last word at its edge; your icon buttons below 1120 px stay the way out.
- **Corners and fills.** The dock rests on the card's corner rather than round ends, its buttons follow that corner, and the current page carries a thin edge beside its fill.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves.
- There's no widened current tab any more, so nothing changes width when the current page changes.

Thanks,
Mike
