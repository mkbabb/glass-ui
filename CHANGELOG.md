# Changelog

## 12.0.2 — 2027-01-02

A patch on 12.0.1, from a site that moved nearly every page to 12: counts, words and focus on a dock's seats. No name changes.

- **A count on a seat with a word covers none of its letters.** With an icon, `data-count` lies over the icon's end corner, as
  it does on a seat of an icon alone. With a word alone it stands on the word's end, where it can lie on
  the accent of a last capital ("CAFÉ"). A longer number, or a larger one that a site sets, grows away from the word. A site
  that moved the count itself can drop that rule.
- **A word cut short in a seat keeps its tails and accents.** "Every year" in a dock's Select lost the foot of its "y". Words
  stand where they did and no seat is taller. At a small `--dock-scale`, a seat with an icon and a word was up to 5 px taller
  than its row; it is as high as the row now, and so is the dock.
- **The place that has focus is the Tab stop, however focus came to it.** Only the arrows, Home and End moved the stop; a
  script's `focus()` and a press do too.
- **A dock goes with a box in it that grows by itself.** A box whose height or width a site writes in every frame set the
  dock out anew each time, and the glass trailed it by up to 50 px and arrived 360 ms late. The glass goes with the box now, and
  a travel that was under way goes on to where the dock has got to. A word renamed beside such a box
  travels as it does alone.
- **A place pressed as the dock folds is pressed while it can be seen.** A dock that a mouse turned back in the middle of its
  fold went on closing for a moment, over the place under the press. It stands under the press now and then opens. Where
  another place joined the row in the moment the dock folded, the places jumped aside under the hand; they stay where they are.

## 12.0.1 — 2027-01-02

A patch on 12.0.0: the dock's row under a hand that is quicker than it. No name changes.

- **A place pressed just after more places join the row is the one that is pressed.** Places added while the row was on its
  way to a new choice stood still as the others travelled, and a press could not stop a row that went two ways: the place left
  the pointer, its neighbour was pressed or none, and the row could rest away from its chosen place. Places that join a row
  on its way travel with it. Where every place of a row that fits moves by the same length, as with a place put in before the
  first, the new one comes in with them too.
  Where places go different ways, as with one put in the middle, taken away or moved, the dock stands under the press and goes
  on once it is heard.
- **A mouse that presses the row on its way and lifts off the dock leaves it to go on to its chosen place.** The press gave
  the place under it focus, and the row went to that place when the button lifted.
- **A place pressed just after a press on the page is pressed.** The press on the page folds an open dock, and the pointer
  coming back opens it again. The dock then held the next click back, as it does for a pointer that stood on the folded face.
- **The chosen place's plate stays as the dock folds.** In Chrome and Edge, a place chosen and the dock folded while the plate
  was on its way took the plate out in one frame, where the row itself had not moved.
- **Half way between two places, an icon goes on across the lifted plate's edge.** It was drawn larger inside the plate than
  outside, so a part of it was missing at the edge. It is larger on its place and its own size between two; so are words.

## 12.0.0 — 2027-01-01

A major on 11.8.2: the look is 11.8.2's but for the dock. Every name it removes has a line in MIGRATION.md's 12.0.0 section with what to
write in its place, and there are no aliases.

### Since 12.0.0-rc.1

Nine sites were moved to rc.1 in copies. This is what they found, cured, with what the dock's row gained, and two names more
that leave. A site on 12.0.0-rc.2 has part of it: a Slider's knob, a Select's words and the row that moves with its plate came after.

- **A dock's Select whose field draws its own words sends the chosen word home to them.** With `SelectValue` kept for
  screen readers (`class="sr-only"`) the word landed up to 40 px beside the field's and 8 px below it, so it was seen twice as
  the list closed. The list opens over those words too.
- **A chosen dock seat's mark fades in 150 ms under Reduce Motion**, as the one it leaves does. It took 200.
- **Under Reduce Motion a Select's words stay in its field.** The word picked hung over the page where its row had been,
  after the list had faded, and then was in the field.
- **A row picked with the mouse leaves no focus ring on the menu's button.** A pick by key leaves the ring. It is the same
  for a Popover that hands focus back, and for a Select opened by key and picked from with the mouse.
- **A Slider's knob stays at its value when a text beside it changes.** In Chrome and Edge, a Slider in a grid whose
  column is as wide as its content, with a picture of a set shape (`aspect-ratio`) beside it, could draw its knob and
  its fill as if the track were as short as the longest word there: a limit at 80% was drawn at 6%. Dragged, with words
  beside it that say its value, the knob left the hand. The value was right. A `Deck`'s turn and the figure of a `depth`
  scene that trails the page had the same fault and have the same cure. A `.depth` scene is `position: relative` now, so
  what a site places absolutely in one is placed from the scene.
  11.7.0 to 11.8.1 have it too, and 11.8.2 has the cure.
- **A vertical Slider with only a `min-height` draws its knob on its track.** In Chrome and Edge it stood below the foot.
- **A Sheet with `detents` draws no line under its title at rest.** The line comes in as the body scrolls under the title,
  and the one over its footer leaves as the body reaches its end. A browser without scroll
  timelines draws neither.
- **Seats stay on the screen.** When an open dock's seats changed twice quickly, each set out from off the
  screen and travelled back. A row that fits could scroll by up to 20 px meanwhile.
- **A dock's row that scrolls goes to its new seat in one travel.** It jumped sideways as its seats changed, by up to
  250 px, and again as they landed when the chosen seat changed with them. Its seats travel from where they were, the
  chosen mark with its seat, and a side dock's do the same.
- **The last place of a row that scrolls is whole when it is chosen.** The row went to its end, then back by 25 px,
  which cut it. Another place chosen and the first again within a frame left the row at the other.
- **A place that is renamed in a row that scrolls moves the ones beside it there, not in one frame.** Renamed as the
  row travelled, it could leave the row up to 69 px off the chosen place.
- **A dock's row and its chosen plate move as one.** Press a place two along in a row that scrolls and both go on the
  dock's spring and land together, in about a quarter of a second. The row used to be there in 0.1s with the plate behind it. A
  finger, a wheel or a second choice on the way takes the row from where it is drawn, and a dock that folds lets it go on.
- **A place pressed while its row moves is the one pressed**, as the dock opens too. A press could land on the place beside it, or on none.
- **The plate is a circle all the way between two icons.** It stretched to a pill. Between words it goes from one's
  width to the other's.
- **A row longer than its dock rolls in as the dock opens**, from further along it, so you see that there is more. Not
  under Reduce Motion, nor where every place shows.
- **A lifted plate stays inside the dock**, 52px in a dock of 60, with no line round it and no stretch. It stood 6px past it with a
  bright line.
- **The chosen place's icon is a little larger and the others a little smaller**: 1.06 and 0.9 of their size, and one
  gives to 0.94 under a finger. `--dock-sign-chosen`, `--dock-sign-rest` and `--dock-sign-press` set them.
- **A row of icons right to left shows whole places.** It was cut at its edge.
- **A wheel against the end of a side dock moves nothing and changes nothing.** A place that joined afterwards could
  cut the chosen one.
- **Places put in another order travel there.** In a side dock, and between words of one length, they changed places in
  one frame.
- **A side dock that opens moves no place in one frame.** Where another was chosen while it was folded, it jumped by a
  place as it landed. It stays where it is now, with the chosen place whole. Places that leave as it opens move the rest
  by their own travel.
- **A wheel or a finger just before a dock's seats change throws no row.** It jumped by up to 236 px. Lifted, a finger
  that held the row lets it go to the chosen place at once.
- **A side dock whose rows hold words keeps one row's round corner.** It was drawn as an oval and cut the words.
- **A side dock with a pad of its own at its sides shows its last place.** It hid it though there was room.
- **A dock that mounts in a growing Dialog has its glass whole.** It was drawn short of its own box, and stayed so.
- **A side dock of tools folds to the seat its face shows, or to its first.** It folded to whichever tool was on.
- **A switch that is off looks available in a dock of buttons.** It was drawn at 70%. Only the pages beside the one
  you are on are quieter now.
- **A dock's focus rings take your colour.** `--focus-ring-color` on `.glass-dock` reaches every seat in it. They drew
  the dock's ink whatever it said, and still do where it is not set.
- **A folded dock is a circle though its open row is tall.** A row with seats taller than 40 px folded to a face as wide
  as that row and 40 px tall, an oval by the difference. It is as tall as the row now.
- **A menu from a dock fits a phone.** A long button's name made it wider than the window. The name ends in an ellipsis.
- **A quick second press on a dock's button chooses nothing in what has opened under it.** For half a second it is the
  button's, and closes it. On an enlarged card the second press does nothing, whether or not the card grew.
- **A `SegmentedTabs` that folds in a dock has no line round it**, and no fill, as the menus beside it. More contrast
  gives it a field's edge.
- **A menu, a Popover or a Select with a `reference` in its dock grows from that box.** It didn't grow.
- **`--dock-icon-glyph` is 28 px outside a dock**, from 36: `--dock-icon-glyph-ratio` is 0.7 on `:root`, as in a dock,
  and what a dock opens carries the dock's own. A `DarkModeToggle` with `size="dock"` outside a dock draws its icon that
  size.
- **A disabled primary Button reads in dark.** Its words were pale on honey.
- **`--overlay-inline-cap` sets how wide a Popover may be.** rc.1 held one to 21rem whatever you set.
- **One Escape closes a Sheet, a Dialog or a Popover with a `Command` standing in it.** The first used to close a list
  that stayed in view. An `escapeKeyDown` listener on the list can still keep the key.
- **`LabeledField` and `LabeledSwitch` take `controlAlign`.** With `"end"` a Switch or a Checkbox in a horizontal field
  stands at the line's end at every width. Without it, it does so under 36rem, as before.
- **A Sheet opens in jsdom**, which has no `IntersectionObserver`.
- **`supportsScrollTimeline` and `supportsViewTimeline` are in `/motion-core`** as well as the root.
- **A dragged Slider lays the page out half as often.** It measured its track at each value, which doubled the
  layouts of a drag.
- **A `PagerDots` your page caps asks no more room than the cap in WebKit.** In a grid or a box as wide as its content it
  asked for every dot, and a phone's page could scroll sideways.
- **A StatusDot with no hue, `idle` or `unknown`, takes the muted ink as it is.** Mixed with itself, a site's own
  `color-mix` there ended the page in WebKit build 2311.
- **`Constellation`'s `backgroundInteractive` is removed.** `pointerReactive`, on by default, does the same.
- **The classes and tokens that thinned a held plate are removed**: `.glass-grasp-carrier` and the `--glass-grasp-*`
  names. No part of glass used them.

### The dock

The dock is drawn again. MIGRATION.md's _The dock_ moves a site, and lists every name that left.

- **One layer of glass.** A dock's plate, its capsule's plate and the seam between them are one
  `.dock-glass`, cut to one outline drawn round every piece, so one blur serves the group. It is
  the card's colour at 80% in light and 78% in dark over a 10px blur, which `--dock-strength` sets,
  with one even line inside its edge, 14% of the ink in light and 16% in dark (`--glass-edge-dock`).
  It has no shadow, rim or highlight.
- **A dock of one line is a capsule** in every state, and `shape` is gone. One of more lines keeps one
  row's round end.
- **It opens and folds as one shape.** The glass travels from the outline it has to the outline it
  gets, on the browser's own animation clock; the dock's box takes its new size once. Turned round
  part way, it goes on from where it is drawn. The capsule parts from the dock through a neck and
  joins it the same way, and its icons fade where they stand.
- **The lens.** Press the chosen place, or press any place and slide: the mark grows a
  little inside the dock, shows what it covers 1.15 times larger, follows the hand and presses the place it lands on,
  once. It is on by default; `:lens="false"` turns it off. It needs `aria-current` on the seat of
  the page you are on.
- **The chosen seat** is a soft fill of the ink. Its word and icon take the full ink and a heavier
  stroke, and the places beside it stand at 70%. It no longer opens to its name. `--seat-tone`, on a
  seat or the dock, colours the chosen seat's icon alone.
- **A seat answers a press by its fill**, as the rest of glass does, and keeps its size. It shrank to
  96%. It carries `data-glass-press` while it is pressed.
- **What a dock opens grows from it, with nothing written.** A `Popover`, a `DropdownMenu` or a `Select`
  whose trigger stands in a dock opens from the glass that holds it and goes back into it.
  `:grow="false"` opens it beside its trigger. Outside a dock `grow` is still asked for.
- **What a dock opens holds it open** by itself: a menu, a select, a popover, a dialog or a sheet.
  `Popover`'s `keep-dock-open` is gone.
- **A dock a hover opened folds 2.4s after the pointer leaves it.** One a finger's tap opened folds
  after 6s (`--dock-linger`), where a tap used to pin it open. One a mouse's click opened stays
  open, as before, until a press outside, Escape or `collapse()`.
- **A press outside folds the dock even while `keepOpen()` holds it.** A hold now answers the wait
  after a leave, and nothing else.
- **A dock that focus opened and that folded by itself** under a resting pointer opens again when the
  pointer moves inside it.
- **A capsule takes no press while its dock opens**, after a press as after a hover, until the
  opening ends or the pointer moves 6px.
- **A side dock folds round the chosen place**, where that place stands, and opens from it; the other
  icons fade where they are, and the folded dock keeps its open length in your layout. It shows whole
  seats only. Opened by a key, it gives the focus to the chosen place. One with `#persistent` or
  `#persistent-end` folds to its own box.
- **A folded dock with nothing to show shows three dots.** It was an empty circle.
- **A dock with no `#collapsed` face stays open on a screen that can't hover**, since a tap could not open it.
  It folded there before. With a `#collapsed` face it still does.
- **A menu's trigger draws an arrow** in a dock's row, as a select's does: `DockTrigger` with
  `for="dropdown"`.
- **A count on a seat takes no width:** put it in an element with `data-count`. It lies inside
  the seat's corner, and the seat and its icon keep their sizes.
- **Places inside a wrapper with `display: contents` are the dock's.** They count in its fit, take its
  arrow keys and one Tab stop, and carry the mark and the lens. The wrapper was one place before.
- **A strip in a dock** has its mark and its words in the dock's ink, as the seats beside it do, and a
  dark toggle there takes the dock's hover step.
- **`ControlsDock`**, new: a corner dock for up to six controls. With two or more it folds, and
  `#collapsed` is its icon. **`DockOutlet`**, new: it puts a page's controls in a dock elsewhere in the
  tree, with the dock's context.
- **`data-route-chrome`**, new, on a bar two pages share: `routeTransition()` names the bar for the
  change and takes the name off after. A name held at rest shuts the page out of a frosted bar.
- **The lens has a stylesheet of its own**, `@mkbabb/glass-ui/styles/lens`, which a strip and a dock
  both load. A page that takes its CSS without the scripts adds it beside `styles/tabs` or `styles/dock`.

Known faults:

- A side dock with a `#persistent` or `#persistent-end` folds round that part, so its buttons travel
  with the glass and come back. In a 440px window, with a divider as well, its last icon is cut.
- A dock folded by your code as the lens lands, and opened again within about 0.1s, draws the lens
  beside its place for some 70ms.
- A drag of the lens works out styles in every frame: 3.5ms a frame on a dock.
- A side dock in a 440px box shows one place at a time, so the lens lifts from that place alone.
- A letter that crosses the lens's rim is cut there.
- On a dark page the dock's glass goes a shade darker as its panel opens, in the first moving frame,
  and comes back over the last 60px of the close.
- The dock's parting from its capsule, and the growing, have not been read in Safari on a phone.

### Stylesheets

- **`@mkbabb/glass-ui/styles` is the foundation alone**, 31,781 bytes gzipped, from 60,833 in 11.7.0. Each part's stylesheet arrives with the part's script, so a page loads the sheets of the parts it draws. A Button brings 2,884 bytes more. The sheets give the same look in any order, and your own CSS beats them wherever it loads.
- **What each entry loads now counts its stylesheet**, so these grew since 11.7.0, in gzipped bytes: the package root by 12,897, `/easing` 10,273, `/dock-trigger` 8,939, `/select` 6,765, `/toast` 6,057, `/slider` 5,660, `/sheet` 5,311, `/labeled-field` 5,211, `/tabs` 4,059, `/dialog` 3,531, `/menu` 3,429, `/command` 3,293, `/chip` 3,136, `/tooltip` 2,935, `/configurator` 2,049, `/expandable-container` 1,546, `/card` 1,322, `/dark-mode-toggle` 1,129, `/popover` 1,087 and `/alert` 1,069; the rest by under 1,000, or they shrank. Of `/select`, `/toast` and `/tooltip`, 2,742, 4,349 and 2,935 bytes are script: how every overlay stacks, holds and closes, in one file they share. Two sites that moved from 11.4.2 load 2% and 4% more script in all, gzipped: 1,472 KB to 1,507, and 758 to 787.
- **Your rules win over a part's stylesheet.** Every rule in it, and every component class of `styles`, is in `@layer components.glass`, so a rule of yours in `@layer components` or in no layer wins at any weight, before the part's sheet or after it. What a part sets with a utility class of its own, such as a Badge's weight, still beats `@layer components`, as it did: change it with a class on the part or a rule in no layer. The Slider's rules were outside every layer and are in it now, so a class you pass to a Slider takes effect.
- **Tailwind has nothing to scan in glass.** Each part's sheet carries its own utilities, compiled. Take out every `@source` line that points into the package.
- **Each part's sheet has an export**, `@mkbabb/glass-ui/styles/<part>`, for a shadow root or a sheet you build by hand.
- **`@mkbabb/glass-ui/styles.css` is gone.** So are the `dist/components/**/*.css` paths, the parts' sheets at the top of `dist/`, and two files under `dist/styles/glass/`; MIGRATION.md has each file's new one.
- **A class you pass to a part wins** over the part's own utility for the same property, wherever the two rules sit, under a variant (`sm:font-mono`) as well. A disabled or an invalid control still shows that it is, with the focus on it as well; write the state (`disabled:opacity-90`) to change it.
- **Your `@theme` reaches the parts by the names Tailwind and glass's faces and radii use** (`--font-sans`, `--font-weight-medium`, `--radius-control`). For a name that glass maps to a token, such as `--color-primary`, set the token. MIGRATION.md has the list.
- **Nineteen more entries need a CSS loader in plain Node**, `/button`, `/card`, `/dock` and `/menu` among them, because their scripts import their stylesheets. Bundlers need nothing. MIGRATION.md names them all and gives the loader.
- A disclosure's text keeps its own leading (1.4) on every page. A page whose Tailwind had not met the theme value inherited its parent's.
- With more contrast, an invalid control that is also chosen keeps its red edge. The chosen edge took it.
- In forced colours a selected DataTable card draws its edge in the system's highlight colour. The focus ring's rule came later and took it.

### Fonts

- **The brand faces are files, not inline data.** `styles/fonts` is 371 bytes gzipped, from 100,386, and a face downloads when text uses it. They swap in, so a first visit reads at once and ends in the brand face.
- **The stand-ins fit.** SF on Apple's systems and Arial are scaled from measured widths, at 16px for text and 48px for headings, to within 1% of the brand face. Segoe UI and Roboto have faces of their own as well.

### Package

- **`tw-animate-css` is no longer a peer.** Glass uses none of it.
- `@vueuse/core` is a required peer, `vue` is `^3.5.25`, and `typescript` is an optional peer at `>=6.0`. npm refuses an install beside TypeScript 5.
- **`@mkbabb/glass-ui/sidebar` is gone**; its helpers are in the demo, to copy.
- Installing from a git URL no longer builds `dist/`.

### Parts

- `cn` takes a border colour by any name (`border-border`, `border-(--edge)`), so the last one you give replaces the ones before it. It knew palette numbers only (`border-red-500`).
- `text-small` and `text-caption` take a weight class, and `text-micro` a `leading-*`, in whichever order the rules load.
- `TableHead` carries `data-slot="table-head"`, and its alignment sits in the Table's stylesheet. `data-align` works as before.
- A ToastAction no longer answers to an ancestor with the class `destructive`. No toast has set one since tones came in.

### The focus ring, the Button and the Configurator

- **A focus ring is an outline everywhere.** The library's last two shadow rings, the demo's
  title and its skip link, now draw as every part has since 11.5.0: 2 px of the ring's
  colour, 2 px clear of the edge.
- **A Button's press writes no custom property and no style.** It is a step of tone (below), and
  `--glass-btn-press-t` is gone.
- **The Configurator's stage gives way to its controls.** In one column the controls keep three
  control rows, or 40% of a short Configurator, and scroll in it. The stage takes the rest. In a
  short Configurator the stage used to hold 288 px and push the controls out of it. The controls
  end over the feather's 16 px of room, so a Configurator as tall as its controls is 16 px taller.
- **`EasingCurve`'s marker sits on its stroke.** It is drawn at `progress`, read off the path the
  plot was given, so it cannot leave the line, for a path in absolute `M`, `L`, `H`, `V` and `C`. `progress` is `null` by default: no marker.
- **The constellation's warp rides a named spring**, `world`, in place of two numbers. It lands in
  about 0.45 s where it took 0.51, and still does not overshoot.
- **`HarmonicTerm`**, the type `makeHarmonicFigure` takes, is exported from `./fourier-field`.

### The press

- **A press is tone.** A Button, a menu's row, a Chip, a toggle's item, a Select's button, a table's
  header, an Accordion's header and a Toast's action lay one thin layer over their
  fill and under their words, and keep their size. In 11.7.0 a Button, a Card, a Checkbox, a Radio and
  a Switch shrank. The layer is glass's own, so a control whose background a site has set answers too.
  By pointer, finger or key it fades in and out, and it shows for at least 120 ms on a tap. Under Reduce Motion it
  is the same. In forced colours a press draws nothing; a
  Button shrank there.
- **Parts that showed nothing under a finger answer now**: a Select's button and its two scroll ends,
  a Toast's close, a Chip's remove button, a tab, a table's sort header and a row that can be chosen.
  A control you build from `chipVariants({ interactive: true })` presses as a Chip does.
- **A press lets go in WebKit when it turns into a drag.** A control whose words were part of a
  selection stayed pressed until the next press, since WebKit sends no release for a drag.
- **Removed:** `useLiquidPress` with its two types, `tap-squish`, `--scale-press`,
  `--scale-press-sm` and `--scale-press-dock`. `--scale-hover` is as it was.
- A page that imports `/button` alone loads 9,688 bytes gzipped, from 13,607 before the press moved
  out of script.
- **The light that followed the pointer is removed**: `vSpecular`, `createSpecularWriter`,
  `useSpecularTracking`, `.glass-specular-track`, the `--glass-specular-*` tokens and
  `--dock-control-specular-size`. Its strength has been 0 since 11.5.0, so nothing looks different.

### The press mark

- **`data-press` is `data-glass-press`.** Glass writes it on the part under a press, on your own markup
  too where it wears `data-engagement`, and a page that used `data-press` for a mark of its own had its
  rules land on every held Button. The value and the times are as they were.

### Collapsible and Accordion

- **One engine opens and closes them, and a Configurator's sections with them.** A press part-way
  turns the motion round from where it stands; it used to jump to the far end and start again.
  Nothing is measured.
- **`CollapsibleContent` holds its slot in a box of its own**, as an AccordionContent does, and its
  `class` lands there, with the scope of your `<style scoped>`. MIGRATION.md has the selectors
  that change.
- **A scoped rule for an AccordionContent's class applies again.** It has matched nothing since
  10.0.0.
- A region with `force-mount` stays closed once it has closed.
- The `--reka-*-content-height` and `-width` variables are no longer written.

### Words on glass

- **Coloured words hold on a menu's rows.** In dark, `--primary`, `--destructive`, `--info`, `--success`
  and `--warning` are lifted in their own hue on the row you are on, in a menu, a Select's list and a
  Command, whatever the list stands on. `--primary` and `--info` are lifted in a menu, a popover and a
  hint as well, where only the red was. On 11.7.0 `--primary` read 3.9:1 in a dark menu over a white
  page and 3.1:1 on the row you were on. Each reads 4.5:1 or more now. In light they are as they were, and
  `--success`, `--warning` and `--info` are for marks there: they read 3.4:1 on a card.
- **A Badge or a fill on a row takes its words with it.** Where a row moves one of the five colours it
  moves the matching `-foreground` too, on the same clock. A held row took the red to the colour of the
  row's words and left the words on a red Badge behind.
- **An Alert's and a Toast's glyph reads 3:1 in light.** The success, warning and info glyphs read 2.8
  to 2.9:1 on a toned Toast over a white page. Each is a step darker; the wash and the rim stay. A
  toned Toast's close mark is in its disc's own ink: it took the tone, at 1.4:1 for a dark success.
- **A quiet Button that is on keeps its words while it is held**, 4.5:1 in a dark popover over a white
  page. It read 4.2:1, and a red one 3.9:1.
- **An enlargeable figure's button** reads 3:1 over any picture, and so does the edge of a valid
  `.input-pill` in light. One in error keeps its solid fill in dark.
- **A field and a Select's button have no blur behind their solid fill.** It drew nothing you could see.

### Names that did nothing

- **`HandMark`** and `./handmark`, with its pen and the `--hm-ink` and `--hm-band` tokens.
  `TextMark` draws the underline and the highlight.
- **`MetricStack` and `MetricRow`**, from `./metric`. A stack of readings is its page's own grid.
- **`./fourier-math`**, and `dftFromPoints`, `partialSumAt`, `positionsAt` and `BasisComponent`
  from `./fourier-field`. `@mkbabb/fourier` has each.
- **`useLiquidReveal`** and its types, from `./motion`. `useElementMorph` plays the same motion.
- **`Slider`'s `loupe`** and **`EasingCurve`'s `travel`**.
- **`--focus-ring-shadow`, `--shadow-focus-ring`** and the `shadow-focus-ring` utility.
- **`--glass-btn-press-t`** and **`.glass-capsule-hover`**.
- **`--ease-cartoon-punch`**. `--spring-present` takes its place.
- **`--configurator-stage-min`**.
- **`WARP_RESPONSE`, `WARP_ZETA`**, `--constellation-warp-response` and
  `--constellation-warp-zeta`.
- **`DISSOLVE_DIALECTS`, `dissolveDialect`** and their types, from `./motion-core`.

### Scroll edges, the collapsing bar and the tab strip

- **A FadingScroll's two feathers stand still.** Each side that feathers now does so all the
  time, over room the port makes for it: the port pads itself by `--fade-scroll-width` (1rem)
  and reaches out of its place by as much. Content at rest at an end is whole and stands
  where it stood; content that has scrolled fades as it passes under. A port used to run an
  animation, or a scroll listener and a style write a frame where the browser has no scroll
  timelines. It runs nothing now, so every browser draws the same edge, and so does Reduce
  Motion. A strip that runs right to left feathers the ends it should: its first and last
  items were drawn faded at rest. A port with less padding than its feather is wide fades over
  that padding and no further, so the first and last rows are whole at the two ends whatever
  it has. A FadingScroll that is also a
  `card-scroll-host` keeps this feather.
- **`fadeStart` and `fadeEnd` keep their names and what a reader sees.** With one on, content
  fades at that end once it has scrolled past it. With one off, that end is a hard edge and
  the port takes no room there. A port that comes to rest with a whole row at an edge sets
  `--fade-start` or `--fade-end` to `0px` in place of switching the prop: the feather eases off,
  its room stays and nothing moves.
- **A FadingScroll's width, height and cap measure its content.** `max-h-80` is 80 of content
  with the feathers outside it. Where a port fills a plate from edge to edge, give it a margin
  of 0 on that side, and `box-sizing: border-box` if its size is 100% of the plate.
  `getBoundingClientRect()`, `clientWidth` and `clientHeight` take in the padding under the
  feathers, so script that brings an item to the port's edge leaves that room;
  `scrollIntoView()` does so by itself.
- **A Command's list and a Select's long list feather over their own inset**, 12 px in both,
  so the first and last rows are whole at rest. A Command's list with padding of its own
  feathers over that padding, up to 12 px.
- **A bar that collapses on scroll turns once.** `useScrollChrome` sets `data-collapsed` on
  the bar when the scroll changes direction or reaches the top, and `.scroll-chrome` plays
  the change on one curve: the bar's scale, and its line, which fades in. It used to follow the
  scroll and snap when the scroll stopped. The collapsed bar no longer dims or moves up, so its words keep
  their contrast. Under Reduce Motion the bar keeps its size and only the line fades, in
  120 ms.

### Scroll names that leave

- **`useFadingScroll`**, `UseFadingScrollOptions` and `UseFadingScrollControls`, from
  `./fading-scroll`.
- **The SegmentedTabs drag that `:lens="false"` brought back**, and the `motion` prop, which only
  chose whether that drag ran. The lens stays. With `:lens="false"` a strip is pressed and takes
  no drag.
- **`useSelectionIndicator`** and its types, from `./motion-core`. `useSelectionGroup` stays.
- **`useScrollChrome`'s `velocityGate`, `snapMidpoint`, `collapseRangePx`, `scrollStopMs` and
  `respectReducedMotion`**, its `collapseT`, and the properties `--chrome-collapse-t`,
  `--chrome-rise-px` and `--chrome-fade-depth`.
- **`[data-scroll-reveal]`, `.scroll-cascade` and their variants**, with
  `--scroll-reveal-range-end`, `--scroll-cascade-rise`, `--scroll-cascade-range-end`,
  `--scroll-cascade-column-stagger` and `--ease-scroll-spring`. `v-latch` shows a unit as it
  arrives. `--scroll-reveal-rise` stays, as the latch's rise.

### Corners and the Chip

- **A theme sets three corners and is done.** `--radius-mark`, `--radius-control` and
  `--radius-surface` reach every mark, control and plate, a Dialog, a Badge and the toast's
  button among them. The corners themselves are 11.6.0's. A Dialog's and a Sheet's is worked out
  where they stand, so the roles you set round one reach it.
- **Nothing measures a control's box.** A Button, a ToggleGroupItem and a SegmentedTabs watched
  their own size to say `data-shape="bar"`, which has drawn nothing since 11.5.0.
- **`rounded` is 4 px, `rounded-lg` 8 px and `rounded-xs` 2 px**, as Tailwind has them. Glass
  drew 10, 10 and 4. `--shadow-sm` to `--shadow-2xl` are Tailwind's too, where glass cleared them.
  Glass declares none of these sizes.
- **`Chip` says what it does with booleans**: `selectable`, `removable`, `action`. One Chip
  can now be both selected and removed, as two buttons side by side with one ring round the
  whole Chip when its label has focus. More contrast and forced colours mark it once too.
- **A removed Chip fades out before it tells you.** It fades and shrinks a little, then
  `@remove` fires, so a list that drops it drops nothing you can see. Under Reduce Motion it
  fades in place. A Chip your list keeps comes back.
- **An icon Chip with a remove button is wide enough for both**, and its glyph is the size it
  is on any other icon Chip. It was squeezed to nothing on a touch screen, and kept its file's
  own size elsewhere.
- **`Card`'s `corner="room"` is `pad="room"`.** The corner follows from the padding, and the
  look is the same.

### Options, tiles and strips

- **A strip that chooses a value is a radio group.** A `SegmentedTabs` with no panels is read out as
  a set of radio buttons, with each option's place in the set, and all four arrow keys move and
  choose. With `activation="manual"` they move, and Enter or Space chooses. It was a group
  of pressed buttons. A strip whose options each name their panel in `controls` is a tablist, as before, if it asks to be one.
- **A Card is never an option.** `selected` is removed, with the role, the tab stop and the fills it
  brought. A set where one is chosen is a ToggleGroup of tiles.
- **A Card keeps the `role` and `tabindex` you give it.** Glass dropped both.
- **A chosen ToggleGroup item inside a Tooltip or Popover trigger keeps its look.** The trigger's own
  state used to take it off.
- **The Chip's `shape="cell"` is removed.** A picture over a name is a ToggleGroup's tile.
- **A Chip's props are checked in a template.** They were typed as anything, so a page may see new
  errors.

### Strips, pagers, sliders and plates

- **SegmentedTabs' `responsive` reads the strip's own box and not the window.** With it, a strip is a Select while its box is narrower than its tabs on one line, so one in a narrow panel folds on a wide screen, and it is a strip again once the box is that wide. In a row the strip gives way first. The change is made before anything is drawn, the form that arrives fades in, and the keyboard's focus stays on the control. The two forms stand in one box of the strip's own size, so a fold moves nothing round it. A box sized by its content (`max-content`, a grid track of that size, a box of yours in a dock) never makes it fold, until the strip has a `max-inline-size`. The `breakpoint` option is gone, and `desktopOptions` goes with the strip and not with a window's width. `responsive` is still off unless you ask, and a strip without it pans as it did.
- **PagerDots draws the dots its seat holds**, windowed round the active one. A rail sized by its content (`max-content`) still draws them all, until it has a `max-inline-size`. A rail that ran out of room used to shrink every dot. In a dock's row it gives way before the row scrolls. It always keeps the room of one dot. `windowFit` is gone. Each dot's name carries the count: "Go to slide 3 of 20".
- **A Slider takes the same room on a touch screen as under a mouse.** Its 44px target lies round the band, as every other control's does, and ends at a neighbour's edge. A label that names a control no longer cuts its target, and `LabeledField` keeps a 44px line for a slider on touch. It used to be the slider's own box, so a slider was 44px tall on a phone and 12, 20 or 28 on a desk. `--slider-touch-target` is gone.
- **The rung classes paint and place nothing.** `glass-wash`, `glass-quiet`, `glass-resting`, `glass-floating`, `glass-overlay` and `glass-card` no longer set `position: relative` or a corner, so a `fixed`, `absolute` or `sticky` element of yours can wear one, with its own radius. `Surface` and glass's own parts have the position and the corner they had.
- **`text-sm` and `text-xs` are Tailwind's again**, 14px and 12px. Glass's theme cleared both, so the classes did nothing and the text kept its parent's size.
- **`--control-pill-h` is `--control-h-md`**, beside `--control-h-sm` and `--control-h-lg`. An element that wears `input-bar` is 40px tall, from 36.
- **The scroll latch takes a `foot`**: the height of a bar stuck at the foot of the page, as `inset` is the top bar's. A unit under that bar is out of view. It is 0 by default.

### Sheets

- **`side` takes `start` and `end`** in place of `left` and `right`, so in a right-to-left page a
  Sheet comes from the other edge. The default is `end`, the right edge of a left-to-right page. A
  Sheet opens, is dragged and closes as it did in 11.8.0.
- **An overlay opened inside a web component keeps its look in a native popover or dialog.** Where
  the box is part of another component, or is the component itself, the overlay is drawn with the
  button that opened it, in the shadow tree where glass's stylesheet is. It lost its plate, or could
  not be seen.
- **An overlay that is open from the first render is shown** when the box it is drawn in arrives
  after it. It stayed out of sight.
- `sheetSlideTransform`, `useSheetDetents` and the six drag helpers are removed from `/sheet`.

### Corner and Chip names that leave

- `--radius`, `--radius-button`, `--radius-tab`, `--radius-badge`, `--radius-dialog`,
  `--radius-bar`, `--radius-strip` and `--radius-panel`, with their `rounded-*` classes.
- `data-shape="bar"` on `Button`, `ToggleGroupItem` and `SegmentedTabs`.
- `Chip`'s `mode`, its `shape="pill"`, `data-mode` on a Chip, and the types `ChipMode` and
  `CardCorner`.

MIGRATION.md has the line to write for each.

### Stops on a Slider

- **`stops` stays off by default.** 11.6.0's notes said 12.0.0 would make `"auto"` the default, and that
  is withdrawn: a Slider with a `step` looks as it did. Ask for the dots with `stops="auto"`.

### Overlays

Each menu, listbox, popover, hint, Dialog, Sheet and enlarged ExpandableContainer now reads
one contract for where it stands, how far it sits from its trigger, what closes it and which
box holds it.

- **A modal Dialog or Sheet stands over everything on the page.** It is drawn in the
  browser's top layer, so a page's own bar at any `z-index`, and a box round it that clips,
  scales or stacks, no longer covers or crops it, in the page or inside shadow roots. A page
  layer that stood over a Dialog by a high `z-index` is under it now; made a native
  `popover="manual"`, with the browser's own popover box undone as `MIGRATION.md` shows, it
  is back on top. Safari before 17 and Firefox before 125 have no
  popover, and there a modal keeps its `z-index`.
- **What opens inside a box opens in that box.** A menu, list, popover, hint, Dialog or Sheet
  opened from inside a native modal `<dialog>`, or an element shown full screen, is drawn
  inside it, where it was dead or out of sight. A menu, list, popover or hint opened from
  inside a Dialog, a Sheet, an enlarged ExpandableContainer or a native popover is drawn
  inside that, one step above its host. In a native popover or dialog, or an element shown
  full screen, it stands in a layer of its own the size of the screen, so a box that clips
  its content, or is frosted or transformed, neither crops nor moves it. A Dialog or Sheet
  opened from one of those, modal or not, is raised over it. With the whole page shown full screen, overlays go where they
  always do. An ExpandableContainer enlarged inside a Dialog fills the Dialog's
  layer. Everything else still goes to `body`, or to `ConfigProvider`'s `teleportTo`, which an
  ExpandableContainer now follows too.
- **One Escape, one overlay.** Dialog, Sheet, CommandDialog and an enlarged
  ExpandableContainer mark the Escape that closes them, as menus, lists, popovers and hints
  already did. A shortcut made with `registerShortcut`, or a `window` listener that returns on
  `defaultPrevented`, no longer runs on the key that closed a Dialog. A `document` listener
  still hears the key before the overlay does, as it did, and keeps it by marking or stopping it: a panel
  inside a Dialog closes first. A `locked` Dialog keeps the key. A `:modal="false"` Dialog or
  Sheet that prevents its `escapeKeyDown` keeps a key pressed inside it, and passes one
  pressed beside it to the overlay under it, then to the page.
- **An enlarged ExpandableContainer registers no shortcut.** Its "Exit fullscreen" line leaves
  a list you draw from `useRegisteredShortcuts()`; Escape still closes it.
- **The gap from a trigger is one token.** `--overlay-side-offset`, 4 px, spaces a menu, a
  list, a popover and a submenu from what opened them, and `--overlay-side-offset-hint`,
  8 px, a hint. A `sideOffset` on one overlay still wins. A submenu moves from 0 to 4 px off
  its row; the others stand where they did.
- **Every Dialog fits the screen, and a tall one scrolls**, its title, close button and footer
  with it. Its height stops 12 px short of the
  top and the bottom (8 px on a phone), or clear of the notch and the home bar where they
  are larger. It had no limit, and a tall one ran off the screen. A mark hung outside the plate
  is cropped by it now; `overflow: visible` on a `DialogContent` that fits the screen shows it.
  `DialogContent`'s `scroll` is removed.
- **A Popover is as wide as its content**, up to 21rem. It was 21rem whatever it held.
- **A toast stands over a Dialog that opened after it**, and stays live.
- **A press beside an overlay.** A press on a GlassDock leaves a `:modal="false"` Dialog or
  Sheet open. A press in a native popover or dialog of your own that stands over a modal
  leaves the modal open, and so does one in a popover or dialog raised after a
  `:modal="false"` one opened. A press in the box a live Sheet was opened from (a Dialog, an
  enlarged ExpandableContainer, a native popover) is beside it and closes it, as in 11. In
  Safari it closed on none of those but the popover, since a clicked button takes no focus
  there and the box round it was taken for the trigger. It closes there too now, and Escape
  gives the focus back to the button.
- **An open menu, list, popover or hint closes when the focus leaves for another document:** a
  press in a frame on your page and, in a page that is itself framed, a press outside the
  frame. A framed page can't tell that press from the reader switching to another window or
  application, so that closes it too. `pointerDownOutside` and `interactOutside` fire first,
  aimed at the frame or at the page's root, and preventing either keeps the overlay open.
- **`--overlay-max-block`** is `24rem`; it was `min(24rem, 60dvh)`. A hint on a short screen
  now grows to the room it has. A Command's list keeps the 60 % limit.
- **`--z-toggle`** is `var(--z-max)`, 9999; it was 999.
- **The entrance attribute is `data-glass-reveal`**, `menu`, `tooltip` or `overlay`; it was
  `data-reveal`. A page's own `[data-reveal]` rule no longer reaches glass's overlays.
- **Removed:** `--z-fullscreen` and `--z-index-fullscreen` (the `z-fullscreen` utility),
  `useSpringMount` with its types `SpringPreset`, `UseSpringMountOptions` and
  `SpringMountRef`, and the `vReveal` directive.

## 11.8.2 — 2027-01-01

Two cures on 11.8.1. Nothing is removed or renamed.

- **A Slider's knob stays at its value when a text beside it changes.** In Chrome and Edge, a Slider in a grid whose
  column is as wide as its content, with a picture of a set shape (`aspect-ratio`) beside it, could draw its knob and
  its fill as if the track were as short as the longest word there: a limit at 80% was drawn at 6%. Dragged, with words
  beside it that say its value, the knob left the hand. The value was right. A `Deck`'s turn and the figure of a `depth`
  scene that trails the page had the same fault and have the same cure. A `.depth` scene is `position: relative` now, so
  what a site places absolutely in one is placed from the scene.
  11.7.0 to 11.8.1 all have it; Safari doesn't.
- **A vertical Slider with only a `min-height` draws its knob on its track.** In Chrome and Edge it stood below the foot.

## 11.8.1 — 2027-01-01

One cure on 11.8.0. Nothing is removed or renamed.

- **A second press on a popover's button closes it in Safari.** With a mouse, Safari gives a pressed button no focus: it
  goes to the nearest thing above the button that takes some, a page's `main` with a `tabindex` for one. A `Popover` with
  something focusable in it took that for a press outside, closed, and the click opened it again. The focus a press on
  the button moves is now the button's own, as the press is. A handler of your own on `interact-outside` that kept such a
  panel open can go.

## 11.8.0 — 2027-01-01

A minor on 11.7.0. Nothing is removed or renamed.

- **A bigger move takes longer.** What grows from what was pressed landed in 267 ms however far it went. Its time now
  follows the edge that goes farthest: 227 ms up to 395px, 241 at 500, 267 at 756, 303 at 1250 and 334 from 1846px on,
  and the way back follows the same rule. A plate that rests away from what was pressed is home in
  seven tenths of that, as it was in seven tenths of 267. It holds for `grow` and `origin` on a `Popover`, a `DropdownMenu`, a `Select`, a
  `Dialog`, a Sheet in it and an `ExpandableContainer`. What fades on the way keeps time with it, and a press in flight
  still turns the plate round from where it is, at the speed it has. Reduce Motion is a fade of 150 ms, as before, and a
  dock's own fold is as it was. `playSpring` takes a `pace`, how many times its spring's own time it takes.
- **A Sheet with `detents` can grow from what was pressed.** Give its `Dialog` an `origin`, or `grow`, as for a Sheet
  without stops. It opens out of that box to the stop it opens at and goes back into it from any stop, by its close,
  Escape, a press outside or `open` set to false, and it emits `settle`. At rest the stops, the drag, the keyboard and
  the scrim are as they were, and a finger can take it while it's still growing. A drag down past the last stop still
  leaves by the foot, at the finger's speed. If the origin is gone at the close, the sheet slides to its edge. In 11.7
  `origin` and `grow` did nothing on a Sheet with `detents`: if you set either and want the slide, take it off.
- **A Sheet held still and let go stays.** A finger that moved fast, stopped and then lifted still threw a Sheet with
  `detents` at its last speed, in some browsers right off the screen. After 80 ms without a move it goes to the nearest stop.
- **Words don't jump when a panel is turned round in flight.** Pressed again on its way, a growing panel's fades
  stepped by up to a fifth of their strength in one frame. They go on from where they are.
- **A range rings one thing.** Reached with Tab, a range drew a ring round the handle and a second round the whole track,
  and on a site whose track has square corners the second was a box. Only the handle is ringed now, at
  rest, in the expanded view and under forced colours. A Slider with one value rings its track as before. So does a
  range with `:knob="false"`, which draws no handle, and it still rings the end the keys move. A rule of yours that
  took the track's outline off a range can go.
- **A Slider has room over its track for a distribution: the `plot` slot is new.** What you put in it stands over the
  band, and its left and right edges are the centres of the knobs at the track's two ends, so a bar at 50% is over a
  knob at 50%. Set its height with `--slider-plot-height`, 2.5rem unless you do. It gets the Slider's `values`, on every
  frame of a drag, so you can dim the bars outside them. Draw the least value at the left: it turns with the track under
  `inverted` and right to left. A press on it does nothing and a screen reader skips it. It stays where it is while the
  Slider is in use, clear of the grown track, and `valueText`'s readout stands above it. It's a horizontal Slider's:
  `orientation="vertical"` and `variant="spectrum"` draw none.
- **`collisionPadding` is a prop of `PopoverContent`, `DropdownMenuContent` and `SelectContent`**, as it was of
  `TooltipContent`: how far the panel keeps from the window's edges, in px, one number or one per side. The default is
  the 16 it was. A popover and a menu took it before, untyped; a Select dropped it. A popover or a menu with `grow`
  lies over its trigger and keeps the trigger's own distance, up to 16px. A Select with `grow` lays its chosen row over
  the value and keeps 16px, and none of the placement props moves it.

## 11.7.0 — 2026-12-31

A small minor on 11.6.1. Nothing is removed or renamed.

- **A `Popover` or a `DropdownMenu` can grow from a box you name: `origin` is new.** Give it an element, a rect, or a
  function that returns either, as a `Dialog` takes one. The plate grows out of that box and goes back into it, with
  `grow` or without, and still opens where its trigger or its `reference` places it, so a panel placed by a whole tray
  can grow from one button in the tray. An element the plate covers is kept away while it's out; one it rests beside
  stays in its place, and the plate rises over it and leaves it there. An `origin` that's out of view when the plate
  closes leaves it to fade where it stands. Make the button the `PopoverTrigger` and give the tray as the content's
  `reference`, and a second press on the button closes the panel, in flight or at rest. `:origin="null"` fades it in place. A hover preview doesn't grow.
  `/popover` and `/menu` are each 3.8 KB larger gzipped for it: the code a `Dialog`, a Sheet and a `Select` already load.
- **`grow` opens and closes in a test that has no Web Animations.** In a DOM without `getAnimations()` (jsdom,
  happy-dom) a `Popover`, a `DropdownMenu` or a `Select` with `grow` threw as it closed or stayed on the page, and threw
  as it opened where `matchMedia` was missing too. They now open and close there at once, with no motion.
- **A `Select` in an embedded figure uses the height there is.** With its button near the figure's top and low in the
  reader's window, a long list had a couple of rows, 90px in one case. Where neither side of the button has 160px for a
  list that needs it, the list now lies over the button and takes the height of the figure that's in the window, less 16px at
  each end, 228px in that case. Where a side has the room it opens there, as before.
- **A dock keeps its shape while its row scrolls.** Its ends turned squarer, 28px to 20 on a capsule, wherever the
  row had more to show. To have that back, set `--dock-cap-cut: var(--radius-card)` on the dock. A rule of your own
  that set it to `--dock-cap-rest` can go.
- **A chosen icon in a dock has one mark.** The button blurred the page a second time behind its whole box, 40px
  round a fill of 32, and the blur showed as a ring. The dock's own glass is the one blur now. A rule of your
  own that took `backdrop-filter` off it can go.

## 11.6.1 — 2026-12-31

A patch on 11.6.0: a list that opened under its Dialog, two things 11.5.0 broke in a site's own page, and a dark
dock that reads over a pale one.
Nothing is removed or renamed.

- **What you open in a Dialog stands over the Dialog.** A `Select`, a `Popover`, a hover card, a `DropdownMenu`
  with its submenu or a `ContextMenu` opened inside a `Dialog`, a Sheet or an enlarged `ExpandableContainer` was
  drawn under it, and with `grow` a Select's field went out of sight too. Each now stands one step above a surface
  on glass's own z-index, and on touch a tap beside it closes it without pressing the control underneath. A
  Dialog opened from a menu or a popover in a Dialog still covers both, with `modal={false}` too, what the page
  opened stays under the Dialog, and a hint and a toast stay above everything. A Dialog that opens over a
  `modal={false}` one now dims it. A `z-*` class of your own on content without `grow`, and a `--z-popover` you raised above
  `--z-modal`, still win, except while another Dialog covers the one they are in. You can take that raise out once
  you're on this version.
- **An icon Button keeps its size in a full row.** On touch it was squeezed, from 44px to 33 in one case.
  It keeps its whole size, 55px at `lg` on touch, where 11.4 let it give way as far as 44. A row of
  many no longer shrinks to fit: eight at `md`, 8px apart, need 456px on touch, and in 358 they ran 50px
  over in 11.4 and run 98 over now. Add `flex-wrap` to such a row, or `shrink` to the Buttons.
  A width or a `flex` of yours still sets it.
- **A Switch or a Checkbox stays on its name's line.** In a LabeledField with `layout="horizontal"` under
  36rem it stood under its name, and a `grid-template-columns` of your own that had kept it on one line
  did nothing from 11.5.0. The name now takes the line and wraps beside the mark, which stands at
  the line's end, level with the middle of the name. From 36rem up it starts where the other fields'
  controls do, as before. No room is kept for a longer name, and an error has a line under both. A
  control that holds more than the one mark, an Input or a line of text under a Switch or a column of
  Checkboxes, is laid out as it was.
- **A dark dock's words hold over a pale page.** Its glass let a white card light it, and the words on it read
  1.3:1. The glass now stands at the strength a menu's does, and every word and icon reads 5:1 or better over white,
  grey, brick, black and a photograph, open, folded, and while a Slider in it is held or let go. The glass keeps one
  colour through that; over a white page it used to flash. A picture behind it shows as colour and soft light. The
  places that aren't chosen are a little quieter in dark. Light is as it was. For the thinner glass, set
  `--dock-plate-expanded-tier: var(--glass-veil-dock)` and `--dock-plate-collapsed-tier: var(--glass-veil-wash)` on
  the dock; if you set `--glass-blur-resting` on a dark dock, set `--dock-surface-blur` instead.

## 11.6.0 — 2026-12-31

A minor on 11.5.0. What you press can grow into what it opens, a Slider can draw its stops, a Chip can
stand for a group, and a page can lie on ruled paper, each when you ask. No export, prop or token is removed or renamed, and it needs no newer
dependency.

These look or move differently without you doing anything, and each has its own entry below:

- in a dock, the words you haven't chosen are a little quieter;
- the scroll line eases each notch of a wheel;
- a `Dialog`, the Sheet in one, or an `ExpandableContainer` with an `origin` opens as the thing that was pressed and goes back
  into it;
- a Constellation is laid evenly, in warm inks, and leans to the pointer. It no longer draws a dot
  under the pointer, rings on a tap or a jump on a flick, and a `seed` gives a different field.

### Stops, and a Chip for a group
Both are off until you ask.
- **A Slider draws its stops: `stops` is new.** Each value the Slider can rest on is a dot, on a band
  8px thicker, as long as its stops need: 28px by 108 for five at the medium size, 28 by 248 for twelve.
  A dot turns from the text's ink to the page's colour as the fill reaches it, and a drag travels from
  stop to stop. `stops="auto"` does it where `step` cuts the range into 16 stops or fewer, `stops`
  whatever the count, and `stops="fill"` spreads the stops over the row. In a row too narrow for the dots
  the Slider draws none and still snaps. `marks` draws nothing beside them, and a spectrum takes no stops.
- **A stop can carry a mark or a word.** The `stop` slot (`value`, `index`, `passed`, `current`) puts a
  mark of up to 12, 16 or 20px in the dot's seat, and `currentColor` in it turns as a dot does. The `word`
  slot (`value`, `index`, `current`) sets a word under the stop of a horizontal Slider. Give `valueText`
  the same words: they are what a screen reader hears. The stops stand 72px apart then, or as far as the
  words need, and where the row or a pitch of your own is too narrow for that, words are left out so that
  no two meet; the value is then said over the Slider while it is held. The word left out can be the
  value's own, so in a row that narrow print the value beside the Slider.
- **A tap on any dot takes it.** A thumb's 44px touch target lies over the dots beside it, so with stops a
  tap goes to the band where the finger is. A slide that starts there still takes the thumb by where it was
  touched.
- **`--slider-stop-pitch`** sets how far apart the stops stand, and **`--slider-stop-passed`** a passed
  dot's colour, for a pale fill. A Slider with stops sets its own length and never outgrows its row, over
  any width class on it; put a narrower cap on the element round it.
- **A Chip can stand for a group: `sign` is new.** A selectable Chip with `sign` leads with a plus for
  none of its group, a minus for some and a tick for all, in one seat, so its word and its width never
  move. Its `modelValue` takes `"indeterminate"` for some, which it says as `aria-pressed="mixed"`, and a
  press on it emits `true`.

### Slider

- **A quick drag holds.** A press on the track followed at once by a move showed the new value and then
  fell back toward the old one: from 20, a press at 80 and 3px more gave 20. The drag now carries on
  from the press.
- **A finger keeps its grab while a mouse rests on the Slider.** `release` came right after `grab`, so
  a value your page wrote during the slide moved the thumb under the finger. `release` now comes when
  the finger lifts.

### Growing

These change how a page looks without you doing anything:

- a `Dialog` with an `origin` opens as the thing that was pressed, at its own text size, and goes back into it when it
  closes. It scaled out of it and faded where it stood. It opens from its title down. What was
  pressed is out of sight while the Dialog is open, and its place is kept. With `:origin="null"` the Dialog fades in
  place, where it swelled from 95%;
- a `SheetContent` in a Dialog with an `origin` does the same, where it slid from its edge. If what was pressed is gone
  at the close, it slides to its edge. One with `detents` keeps its own opening;
- an `ExpandableContainer` with an `origin` comes up on a plate with the card's own ground and corner and grows to the
  window; the content moves into it once the card is covered, 50ms in, and is never scaled. The place it left is kept, so
  a site that held it open itself can stop. A panel with a ground of its own, or set in from the window, still stands on
  the scrim. `data-state` turns to `expanded` those 50ms after `open` does. The scrim is an element of its own there
  (`.expandable-container__scrim`), so a `background-color` you set on the container doesn't reach it.

Added, all off until you ask:

- **`grow` on `Popover` and `DropdownMenu`.** The plate opens from the glass that holds its trigger, laid over it corner on
  corner, and goes back into it when it closes. A dock whose one seat is the trigger becomes the panel; a trigger among
  other seats, or outside a dock, grows from its own box. A round seat stays round while the plate is small. Nothing in
  the plate is scaled, a press on the button's place in flight turns it round from where it is, and Reduce Motion
  crossfades it in place. A menu keeps a line as high as its button, with the button's name and a close where its glyph
  stood, so a second press closes it and never picks a command. `side` says which way it grows and `align` which corner
  it shares; the two offsets aren't read. A theme turned while it is open turns its glass in the same frame as its words.
- **`grow` on `Select`.** The list lies over its field with the chosen option where the value stood, and the option you
  press comes home to the field. The four placement props aren't read. The phone's sheet doesn't grow.
- **`grow` on `Dialog`.** It, or the Sheet in it, grows from its trigger and goes back into it.
- `origin` also takes a function that returns an element or a rect, for a row your page draws again while its record is
  open.
- `settle` on `DialogContent` and `SheetContent`, `"open"` or `"closed"`, when a surface that grows has landed or is back.
- A surface that grows and changes its size while it's open travels to the new size.
- `playSpring` can move `clip-path`, and takes a `tolerance`.

A page that has a Popover, a menu, a Select, a Dialog, a Sheet or an ExpandableContainer loads 7.5 to 12 KB
more of script, gzipped, whether it asks for `grow` or not.

### GlassDock

- **The chosen word is never the faintest in its row.** Its fill brings its ground nearer to its ink,
  and the words beside it were in the dock's full ink: on a dark dock over blue it read 2.8:1 and they
  read 4.1:1. The words now stand at the weight a dock's icons have, 80% of the ink, and the chosen
  one takes the full ink: 3.4:1 and 3.2:1 there, 11.7:1 and 11.2:1 over a dark page. An icon with
  `aria-current` takes the full ink too, in a row and in a side dock. It holds in light as well.

### SegmentedTabs

- **The chosen word keeps its ink as the lens lands.** It dropped to the quiet ink in the frame the lens
  went and took about 0.2 seconds to come back, under Reduce Motion too.
- **The lens leaves with its row.** In a strip that loses its value while the lens is up, the lens
  fades out; it went in one frame. In a strip that is unmounted then, it stays as it is drawn and goes
  with whatever fades the strip.

### Sheet

- **A sheet set in from its edge has one blur, in its own shape.** A glass Sheet that you set clear of
  the window's edge drew a second, square blur beside it: with detents it reached the edge, and its two
  outer corners were square. The frost behind the sheet now takes the sheet's box and its corners,
  those you give it by a class too, on a sheet flush with its edge as well. A flush sheet with
  glass's own corners looks as it did.

### ScrollProgressRim

- **A notch of a wheel glides.** The line drew each notch whole in one frame. It now eases there in
  about 130 ms, and quick notches add up. A trackpad, a finger and a smooth scroll are drawn in their
  own frames as before, and under Reduce Motion a notch is too.

### Grounds

- **New: `GridPaper`, from `@mkbabb/glass-ui/grounds`.** Ruled paper behind a page: a 1px line each
  1.5rem and a stronger one each fifth. It is ruled in once, turns a square when its `offset` changes,
  the way it went, and its lines bow a little toward the pointer. At rest it runs no script. Its
  paper is a warm cream in light and a brown-black in dark; `--ground-paper` sets your own.
  `.paper-grid` paints as it did.
- **Leave the paper out for one theme** with `display: none` on `GridPaper`. It runs nothing while it is
  out, and is ruled in again when it comes back.
- **New: `v-ground-clear`.** Put it on bare words and a Constellation's nodes and links stay 24px
  out of them, and GridPaper's stronger lines pass behind them as faint as the rest. Mark each quiet
  word that stands on a ground with no plate: a link or a stronger line under one you did not mark
  can leave it under 4.5:1. A marked word is followed as it moves: in an entrance, or when something
  opens above it.
- **New: `useGrounds()`.** Its `paused` holds every Aurora, Constellation and GridPaper on the page.
  Bind a button to it: WCAG 2.2.2 asks for one wherever something moves by itself.
- **New: `--ground-ink` and `--ground-paper`.** The hue of a ground and the paper it lies on. Glass
  works out how strong each line and node may be from the page's own `--foreground` and
  `--muted-foreground`, so the page's ink keeps 4.5:1 over all of them in any theme, and quiet words
  over a fine line.

### Constellation

- **New: `nodes`, `aspect` and `fit`.** The live field takes your own places, as `StillConstellation`
  does. It keeps the ones that stand `spacing` apart, in the order you give them, moves none and adds
  none. `fit="fill"`, new on both, stretches them to the field's own shape. A place in open country
  is linked farther, so few stand alone.
- **New: `spacing`, and a default of 96px.** With no `count` a field is as dense on a phone as on a
  wide screen, up to about 256 nodes, and a larger window shows more of the same field. With a `count` it
  has that many.
- **New: `degree`, three links a node at the most.** Links no longer cross.
- **Depth.** Nodes come in three sizes, `--constellation-node-size` (4px) for the middle one. A
  near one is stronger, strays farther and leans farther. A node's size no longer follows the width.
- **It arrives.** Nodes come in across the page, then their links, in about a second. It asks for 30
  draws a second once nobody has touched the page for two seconds, and a pause eases it to a stop.
- **`pointerReactive` reads the page's pointer**, so a field behind content answers without
  `backgroundInteractive`, which now does the same thing.
- **Its strength comes from the page.** `--constellation-node`, `-node-dim` and `-line` are
  `--ground-ink`, and `--constellation-alpha` is `1`: set it lower to dim the field.
  `--constellation-edge-alpha`, `-edge-focus-alpha` and `-edge-floor` are read by `readPalette` alone.
- **`StillConstellation` takes `spacing`.** It then thins your places, draws dots of three sizes as
  filled circles in the box's own px, and takes the same inks.
- **A Constellation's nodes are laid evenly, and stay so.** They were dropped at random and drifted
  off, so some stood on each other and others alone. Each has a home now, no two nearer than one
  spacing, and turns slowly round it. A `seed` gives a different field than it did. `seedField`
  returns what it did.
- **A Constellation leans to the pointer and lets go.** Nodes near it move toward it by 6px at the
  most, at once, and go home when a mouse stops for 0.6 seconds or leaves. Held still, the pointer
  used to gather a third of the field. Up to three lines join it to the nearest nodes, where every
  node in reach had one; none crosses a marked word, lies along a link or runs past another node. The
  dot under the pointer, the rings on a tap and the jump on a flick are gone. `backgroundInteractive`
  leans the same way, where it was a slow pull. Under Reduce Motion the field is still, as before.
- **A Constellation moves by the clock.** On a 120Hz screen it ran twice as fast as at 60.
- **With no `link` given, a Constellation's links reach one and a half spacings.** The default was
  132px on a field 1280px wide and shrank with the width, so on a phone 26 of 64 nodes had no link.
  Set `:link="132"` to keep it.
- **A Constellation hears `data-theme`.** Its colours were read again only when the page's `class`
  changed.
- **A Constellation behind the page answers a finger.** `backgroundInteractive` and `useRoutePointer`
  hear a tap, a lift and a touch the browser takes for a scroll; they heard movement alone.
  `backgroundInteractive` can be turned on and off while the field runs.
- **A Constellation asks less of the page.** A frame reads no style and no layout, and links of one
  strength share a stroke, where each had its own. `--constellation-k-floor` is read with the colours,
  where it was read in every frame.
- **A Constellation is warm.** Its nodes and links were near-greys and are a warm brown in light and a
  warm cream in dark. On glass's page `--foreground` reads 5.78:1 over a near node in light and 4.97:1
  in dark, 4.83 and 4.60 under a hand, where it was 4 and 1.6 over a node. `--muted-foreground` over a
  link reads 3.71:1 in light and 4.54:1 in dark, 2.74 and 3.35 under a hand: mark quiet words that
  stand on a field with `v-ground-clear`.
- **A node or line colour of your own is a hue now.** The field draws it at the opacity the page's
  words allow, so it is paler than it was: `#cc0000` nodes are drawn at 0.25, 0.40 and 0.54 on glass's
  light page. `--constellation-node-dim` is no longer drawn.
- **A `StillConstellation` that sets no colour draws warm dots**, since it takes
  `--constellation-node`. One that sets the token keeps its own, at full strength, unless it is given a
  `spacing`.

### Aurora

- **New: `pointerReactive`.** The field reads the page's pointer itself. It is off unless you ask.

## 11.5.0 — 2026-12-31

A minor on 11.4.2, with everything that patch has. Nothing is removed or renamed. It needs no newer dependency than 11.4.0 did.
MIGRATION.md's 11.5.0 section has each token that moved, with the line that keeps 11.4's.

These defaults change how a page looks or answers without you doing anything, and each has its own
entry below:

- corners are round again: a Button, a Chip, a toggle, a tab and a Badge are capsules on one row, a
  field is 16px, a card and a menu 20, a Dialog and a Sheet 28. Five lines at your root keep 11.4's
  (Corners, below), except on a square Avatar of 24 or 32px, a Skeleton in a Card and a `pill` Chip over
  32px tall. `--radius-bar` no longer reaches a Button, a ToggleGroup item or a SegmentedTabs strip;
- light glass is the theme's own card, warm paper where it was a grey wash, and a primary Button
  stands further off the page than a secondary one, light and dark;
- a chosen toggle or tab is one flat tint with a heavier word and no outline, and an item that is off
  has no fill or frame;
- on a SegmentedTabs strip a press on the selected tab, or a slide along the row, lifts its mark as a
  lens that magnifies the words under it and follows; `:lens="false"` keeps 11.4's drag;
- a Select trigger and an Input share one field fill, and a highlighted menu row
  is a warm amber tint;
- menus, popovers and hints are denser in dark;
- titles, headings and group labels are regular weight, a Metric speaks in one voice, and captions
  are 14px or more;
- a plate's padding is the same at every width, menu rows are 32px under a mouse, and a Select
  trigger is as wide as its value;
- on touch a control's 44px target is an area round it, and no longer its size;
- a mounted surface fades in with one short rise, a `lateral` route crossing always comes in from a
  side, and a thrown body lands at its rest;
- a good, waiting or active StatusDot is quiet, a held NumberField grows by 6% on its height, and
  EasingPicker draws one curve;
- the words of a quiet Button and of a ToggleGroup item that is off are darker in light;
- `DarkModeToggle` draws a gold star in light and a gold crescent in dark, where it drew a black sun;
- the theme turns in one 200 ms crossfade of the whole page, 150 ms under Reduce Motion, and
  `isDark` turns with it, a frame after you write it;
- a chosen Chip in light is a deeper cream, a Chip answers a pointer and a press, and a Card has a warm
  colour in dark;
- in a right-to-left page glass's parts read right to left;
- no part paints a sheen, a lit edge or a glow, and nothing casts a soft shadow;
- under forced colours a selected part keeps its size.

### Glass and colour

- **Light glass is warm.** A plate in light is the theme's own `--card`, painted at the rung's
  alpha, where it was a dark ink at 6 to 22%. Over paper a card, a menu or a dock now reads as
  paper instead of a grey pane. `--glass-veil-ink` goes from `oklch(0.28 0.035 70)` to
  `var(--card)`, and `--glass-veil-base` from `0.14` to `0.972`. The rungs go from `.06`, `.10`,
  `.14`, `.18`, `.22` (wash, quiet, resting, floating, overlay) to `.892`, `.932`, `.972`, `.892`,
  `.932`. The dock goes from `.10` to `.892`, the crown from `.18` to `.892`, the chassis rung
  (`--glass-veil-chassis`) from `.06` to `.892`, a Sheet from `.22` to `.932`, and a Dialog from
  `.18` to solid. Blur radii are unchanged, and so are the dark rungs.
- **A base of your own.** A page that sets only a thin `--glass-veil-base` keeps the five rungs it
  had. One that raises it to `1` for solid glass has solid menus, popovers, hints and docks too, as
  before. The rungs are worked out at the page's root, so on one element set the rung it reads
  (`--glass-veil-resting` on a Card, say) and not the base.
- **A `.dark` section inside a light page is the dark page's glass**, and so is a `.dark` box in a
  shadow root. Both took the light page's alphas with the dark ink (`.14` on a Card, where a dark
  page has `.18`). They work the rungs out again on that element, so a rung you set at `:root` or
  on the shadow host (`--glass-veil-dock: .5`, say) no longer reaches them. Set it on the section
  too, `:root, .dark { --glass-veil-dock: .5 }`. A `--glass-veil-base` set only at the root never
  reached one, since `.dark` has its own.
- **Glass's own words on a light plate read 4.5:1 or more over any ground**: the page's ink, its
  quieter inks and the error red. A control's edge reads 3:1. On 11.4.0 the muted words fell as low
  as 1.3:1 over a saturated field. An accent of your own is yours to check.
- **The light card is one point lighter.** `--card` and `--popover` go from `hsl(30 85% 96%)` to
  `hsl(30 85% 97%)`.
- **A Select trigger and an Input are one field.** The trigger's fill goes from
  `var(--glass-plate-quiet)` to `var(--input-on-glass)`, read at the control, so an
  `--input-on-glass` you set on a panel reaches both. The trigger draws the Input's edge.
  `--control-surface-bg` still replaces it on the trigger, on any element round it; a ToggleGroup item
  has no fill while it is off and no longer reads one from around it. Glass no longer gives it a value at the root, so a rule
  of yours that reads it needs a fallback, `var(--control-surface-bg, var(--input-on-glass))`. The
  hover, `--control-surface-bg-hover`, is now the
  page's ink at 8%.
- **A control's edge is a little stronger.** `--ink-perimeter` goes from `0.48` to `0.55`.
- **Menus, popovers, hints and a Select's list are denser in dark**: the floating and overlay
  rungs, `.22` and `.26`, become `.77`, so glass's own words read over any ground. The error red is
  lighter there, `oklch(0.8 0.12 27.5)` where the page has `oklch(0.702 0.184 27.5)`, and
  `oklch(0.87 0.08 27.5)` on a highlighted row. A red of your own keeps its hue and is lifted to
  the same lightness. `--primary` is not lifted: glass's violet reads 3.8:1 in a dark popover over
  pure white, and 4.7:1 and up over black, tan and three saturated grounds.
- **A highlighted menu row is a warm amber tint at 12%**, in both themes. It was a grey bar in
  light and could hardly be seen in dark. A press under Reduce Motion takes 24%. The row's quieter
  words, a shortcut or an option's description, ease from `--muted-foreground` to
  `--muted-foreground-strong` while the row is highlighted, and to the row's own ink while it is
  pressed that way, so they read 4.5:1 there too. The list a phone raises from the foot of the
  screen goes from `.26` to `.77` in dark.
- **A Card has a colour in dark.** It paints the theme's `--card` at 97%, 1.4:1 off the page, where it
  drew the page's own colour inside a line. Menus, popovers and dialogs are as they were. To keep the
  old one, set `--glass-veil: var(--glass-plate-resting)` on `.dark .card`.
- **A dark card holds its words over a bright field.** Where a page sets `--glass-backdrop-luma`,
  the dark plate now stays at OKLab lightness 0.40 or under. It used to add 8% of ink and stop.
- **A primary Button stands off the page at least as far as a secondary one**, in both themes. In
  light it is a honey plate, further from the page than the secondary's cream. In dark it is a
  honey with words in the page's colour, 9.3:1 off the page. A fill of your own in `--glass-capsule-fill`, on the Button or
  on anything round it, still replaces it, and `--glass-capsule-warm` sets the warm it takes. A primary
  destructive Button takes 32% of the red in light and a secondary one 18%, where both took 18%.
- **Hovers on glass Buttons step 17% toward the warm tint in light and 8% in dark**, a dark primary
  22% toward a lighter honey, and a red one 12% or 8% toward the page's ink; under Reduce Motion a press takes twice that. A Button that is on or open stands
  one step deeper, and a pointer steps it again from there. `--button-hover-veil` still adds to a light plate's alpha on hover, and its
  default goes from `calc(var(--glass-veil-resting) * 1.1)` to `0`.
- **A pressed ToggleGroupItem keeps its fill in `background-color`**, so one of yours replaces it as
  before. The fill is 20% of the warm tint over whatever the item stands on, 24% hovered and 28%
  pressed; in dark 13% and 14%.
- **The two tier colours can be read as words in light.** `--tier-featured` goes from
  `oklch(0.841 0.173 84.2)` to `oklch(0.500 0.103 84.2)`, and `--tier-saved` from
  `oklch(0.676 0.176 252.3)` to `oklch(0.500 0.150 252.3)`.
- **The Configurator's corners are round in every browser.** `--corner-shape-panel` goes from
  `superellipse(2)` to `round`. Safari 27.3 began to draw that shape, and at one radius it is squarer
  than a round corner. Set the token to have it back.
- **No part paints light.** Each of these is a flat fill and one even hairline where no border draws the
  edge. Gone are the white line along the top of a plate and the dark one along
  its foot; the disc of light on a Button or a dock control that is on or open, which is one step
  deeper now; the shade along the top of a tab track, `.track-well` and `.glass-well`; the glow beside
  a focus ring on a Card, a Checkbox, a Radio and a Switch; the glow round a dock; the 120px ramp
  along a glass Sheet's edge; the fade of the frost round a modal Dialog, which is cut to the plate
  now; the shade inside a text field, whose edge deepens under a pointer in its place; the
  halo round a metal ink, and the emboss on `.text-engraved`. `.divider-h` is one
  even line.
- **One edge tells a plate from its ground.** A plate in the page, a Card among them, has a line of 12% of
  the ink in light and 14% in dark, from 4 (a Card 8, or 16 with its shadow); a menu, a Select's list, a
  popover, a toast, a dialog and a sheet 20% and 16%, from 5 (the list 16), since one opens over a card of its
  own colour. A folded dock stops at 14% and 16%. `--glass-edge-plate` is new and `--glass-edge-floating` was
  there: set the two.
- **Nothing casts a soft shadow.** `--shadow-sm` to `--shadow-2xl`, `--shadow-soft`,
  `--shadow-elevated`, `--shadow-dock`, `--shadow-dock-collapsed`, `--glass-shadow-capsule` and the
  `--glass-under-shadow-*` are `0 0 #0000`. Every part still reads them, so one you set still draws.
  Write a cleared one as `0 0 #0000` and never `none`, which voids a list. `--shadow-modal` keeps its
  offset stamp and loses its 64px layer. The dock's halo is gone, so a copy of it in your page (a
  stand-in drawn while pages change, say) goes in the same release.
- **`--control-tint` is new**: one deep warm tone of `--glass-capsule-warm`, a warm ivory in dark. A secondary
  Button, a field, a tab's track and the mark of a chosen toggle or tab are shares of it, so one line retints them.
- **`<Card :shadow="false">` changes nothing now**: no Card has a rim or a shadow, and each keeps its edge.
- **A Button stands by its fill.** A `secondary` is a warm tint, `--control-tint`, at 14% on a plate
  of `--card`, so its word reads over a map or a coloured band in light and in dark, inside the plate's
  one even line, which tells it on a ground of its own lightness; a `primary` in dark is a honey with words in the page's colour; a `destructive` keeps its red fill,
  loses its frame, and in dark stands on `--card` too, its words nearer the ink. `--glass-capsule-fill` still sets a fill of your own.
- **`.scroll-chrome` shows a line, not a shadow**, as content scrolls under it. `--chrome-shadow-lift` is
  that line's strength, 12% in light and 14% in dark, from 18%.
- **`--glass-hairline` is new**: the edge of a glass plate that has no border. `--glass-rim-top` and
  `--glass-rim-bottom` are clear and still read, so a rim of your own still draws.
  `.glass-specular-track` draws nothing until you set `--glass-specular-intensity-hover`.
- **Other plates that stand on the page are warm paper in light too**: a Table's container, a Metric
  cell, an Avatar with no photo, an empty slot and the search bar. Each keeps its edge.
- **Fills that borrowed a plate's colour are drawn in ink in light**, at about the weight they had:
  the dock's hover, active and press fills (12%, 16% and 18%), the
  configurator's chosen preset (12%), a Sheet's seams (8%) and the focus veil's dim (10%). The
  dock's chosen layer, `--dock-layer-switcher-active`, goes from `var(--glass-plate-floating)` to
  the page's ink at 16%. A MusicStaff's folio is its cream paper.
- **A checked Checkbox, Radio or Switch is one flat colour.** `--control-checked-bg` goes from
  `--primary` at 88% over the floating plate to `--primary` at 90%, in both themes.
- **A chosen Chip in light is darker than one that is not.** Light added over its fill turned it white.
  The fill is the Chip's tone at 32% over the card, with nothing over it, and a Chip with no tone takes
  a warm brown in place of the theme's `--primary`: a deeper cream. Its word is the page's ink for every
  tone, as it was in dark, where a plain colour's had been worked out in script for the fill at rest. `--accent-ink` still
  holds that one. A tone near black in
  light, or near white in dark, is brought in a little so that word reads. In dark the rest is as it was.
- **Two colours of yours that are each a `color-mix()` can end the page in one test browser.** The
  WebKit that Playwright 1.61.0 and 1.61.1 install (build 2311) stops the page when it draws a mix
  whose two arms each hold a mix. Glass now makes one such mix from your colours. A light plate
  mixes `--glass-veil-ink`, which is your `--card`, with `--card`, so a page whose light `--card` is
  a `color-mix()` stops there. The
  later build we read (2370, Playwright 1.64.1) draws them all, as Chromium does. Move Playwright past
  1.61, or write one of the two as a plain colour: in light, a plain `--glass-veil-ink` is enough.
  No CSS of ours avoids it, since a registered colour that holds a mix stops that build too.

New:

- **`--toggle-tint`** on a ToggleGroupItem or its group colours an item while it is on: the fill
  and the words, and the rim under more contrast. The words keep the colour's hue and read 4.5:1 or more for any colour,
  hovered too, on the page and inside a Popover. Unset, a pressed item takes the warm tint,
  `--control-tint`, under words in the page's ink.
- **`--glass-bound`** (`0.892` in light, `0.77` in dark) is the least alpha at which glass's own
  words on a plate read over any ground. It rises with a base you set above it. Set
  `--glass-veil-tier: var(--glass-bound)` on glass of your own that carries text over a picture or
  a chart, and check any accent you write in.
- **`glassPowerSyncScript()` and `confirmGlassPower()`**, from `./dark`, paint glass as solid cards
  in a browser that has neither WebGL nor WebGPU, where each blur is drawn by the CPU. They do
  nothing until you add them. `GLASS_POWER_ATTRIBUTE` names the mark, `data-glass-power`. The mark
  does not reach a shadow root. Set `--glass-level: 0` on the host for solid cards in there. Set on
  the page it stops at the host in WebKit 2370, unless the shadow sheet has
  `@layer properties { :host { --glass-level: inherit } }` after glass's CSS.

### Corners

Three numbers set every corner outside a dock. 11.4 squared them, to 6, 10 and 4 px; that order was
about large shapes drawn as full ellipses, and it was read too widely.

- **A control is a capsule, a plate's corner is 20px and the corner inside a plate is 8px.**
  `--radius-control` goes from `var(--radius-md)`, 6px, to `var(--radius-stadium)`; `--radius-surface`
  from `var(--radius)`, 10px, to `1.25rem`; `--radius-mark` from `var(--radius-sm)`, 4px, to `0.5rem`.
  `--radius`, `--radius-sm`, `--radius-md` and `--radius-xl` keep 10, 4, 6 and 12px. For 11.4's
  corners, set `--radius-control: 6px; --radius-surface: 10px; --radius-mark: 4px; --radius-dialog:
  10px; --radius-badge: 4px` at your root. Three things differ under them: a square Avatar of 24 or
  32px draws 6 or 8, a Skeleton in a Card 4, and a `pill` Chip over 32px tall half its height. A site
  that sets the three roles itself keeps its own.
- **`--radius-button` stops at 22px**, half of a touch row, since a box of your own that reads it can
  grow. `--radius-control` and `--radius-tab` have no bound: they are for a box of one row.
- **A NumberField's step buttons are signs in the field**, a plus and a minus in the full ink with no
  fill at rest. Under a pointer each shows a circle 4px inside the field's line; a filled square lay over
  each end of the line before. On touch the target is still the field's height.
- **A control keeps the corner of its one row.** A Button, a ToggleGroup item and a Chip never round
  past half of one row of their size: 20px on a 40px Button. One row is a capsule, an icon Button a
  circle, and a label of three lines stands in a rounded rectangle with the same 20px. A Button wider
  than 20rem on one row is a capsule too. `data-shape="bar"` is still written on a control past its
  rung and chooses no corner now, and no part of glass reads `--radius-bar`, which keeps its value for
  your own bars. A Chip with `shape="pill"` is a capsule on a 44px touch target too, where it stopped
  at 16px.
- **`--chip-size` is new: one row of a Chip, as `--button-size` is one row of a Button.** Set it and the
  Chip is that tall and still a capsule. Unset, nothing changes.
- **A Button or a ToggleGroup item whose words wrap keeps a space above its first line and below its
  last**, 15% of its size: 6px on a 40px Button, where the first line touched the edge. On one row its
  height is as it was, with a word, an Avatar, an icon or a picture in it. Anything else you put
  there, a swatch drawn as a `span` say, grows the control once it is taller than 70% of the size less
  its border: 26px on a 40px Button. Give such a part `margin-block: -6px`, or the control `py-0`. A
  control with a block pad or a `flex-col` among its classes keeps the pad and the gaps you set. A
  column or a pad written in your CSS isn't seen: give its picture `margin-block: 0`.
- **What you type in or open is a rounded rectangle, 16px at every height**: an Input, a Textarea, a
  Select trigger, an Accordion's and a Collapsible's heading, a ToggleGroup tile, a Chip with
  `shape="cell"` and `.glass-well`. The vertical SegmentedTabs strip, `--radius-strip`, goes to 16px
  from a bound of 12. A Badge is a capsule on one line and 16px past it: `--radius-badge` goes from
  `var(--radius-mark)` to `min(var(--radius-control), var(--radius-pill))`.
- **A plate's corner is its padding and 8px.** A hint and a small Card, padded by 8, round at 16; a
  Card, a menu, a Popover and a Toast, by 12, at 20; a Dialog, a Sheet and a room Card, by 20, at 28.
  So a box against the padding rounds at 8, on the same centre. A Card inside a Card, a menu, a Dialog
  or a Sheet is 16, wherever it stands; one that lies against the padding on every side takes the strict
  corner with `--radius-ctx: var(--radius-floor)`. `--radius-dialog` goes from
  `var(--radius-card)` to `calc(var(--radius-surface) + var(--radius-mark))`, and the Dialog and the
  Sheet read it: a `--radius-dialog` you set reached neither before. `--pad-plate` and `--pad-room` are
  the corner less the mark, where they were the corner less 4px: 12 and 20px, as they were.
- **A row is 8px in every floating list.** A Select's list pads its options by 12px, as a menu and a
  Command do, where it padded them by 4: the list is 16px taller, and its options round at 8. For the
  old inset, set `--overlay-viewport-inset: 4px` on the list.
- **A square Avatar rounds by a quarter of its side**, between 8 and 20px, so it is never a circle. A
  Skeleton takes 8px inside a Card and 20 alone. A Checkbox's box and a keycap keep 4px.
- **A Configurator's sections run flush in its frame**, with one line between two of them and no edge
  or corner of their own. A section's square card stood inside the round frame. A section
  heading's focus ring stands inside the heading. A preset's focus ring and its offset stamp are whole: the row that
  scrolls them cut both.
- **A chosen ToggleGroup item is one flat mark.** A warm tint, 20% in light and 13% in dark, and its
  word in the full ink, a stroke heavier in the same width. An icon's line goes to `--glyph-stroke-on`, 2.75
  from 2. Its 55% rim is drawn under
  `prefers-contrast: more` alone. An item or a tile that is off has no fill, no frame and no blur, and answers a
  pointer; over a picture or a coloured band give the group a plate, since its words stand on the ground itself. `--toggle-tint` and `--selection-tone` still colour the mark.
- **A SegmentedTabs' chosen tab is one flat mark**, as a ToggleGroup item's is, with its word a stroke
  heavier and an icon's line at `--glyph-stroke-on`. The track under it is the warm tint at 9%, where it was the ink at 8. Its 1px edge is drawn under `prefers-contrast: more` alone.
- **A Slider's knob is a warm white in both themes.** It was the page's colour, a black disc in dark.
  `--slider-thumb-bg` still sets it.
- **Two icons carry their place.** An Alert's sign is 24px, from 16, in a column to match; a dock's icon
  is 20px at least, from 16.
- **A field's fill follows your card**: `--input-on-glass` is 8% of `--control-tint` on `--card` in light and 7% in
  dark, where it was a colour of its own. A Select's trigger and the Command's field take it too.
- **Glass has no grain by default.** `--glass-grain-opacity` goes from 0.025 to 0; paper keeps its own.
- **A Command with no plate of its own no longer clips**, so its field's line and focus ring are whole.
  One that wears `glass-floating` or `glass-overlay`, and the one in a CommandDialog, clip as before. One
  that you plate with classes of your own, `border bg-card` say, no longer clips either, and its field covers
  the plate's line at both top corners: give it `glass-floating`, or a pad.
- **Two more focus rings are whole**: a selectable table's row, whose ring the scrolling box cut at both sides, and the
  Configurator's controls, whose ring the panel cut at its lower corners.
- **A focused field shows one line, not two.** An Input, a Textarea, a NumberField, a Select's trigger, a
  Command's field and `.input-bar` draw the 2px focus ring in place of their edge, where it stood 2px outside it.
  No size changes, and Buttons and other controls keep their ring. For the ring outside, set
  `--field-ring-offset: 2px`, at your root or on one field; an `outline-offset` of your own on a field still wins. A
  Select's trigger reads this name in place of a root `--focus-ring-offset`. Under forced colours the system's outline
  stays outside.

### A Button's words

Every Button's words read 4.5:1 or more at rest, focused, hovered, pressed and on, in both themes, over
the demo's own grounds, on a Card and on a glass pane. Three moved:

- **A quiet Button in light takes the firmer muted ink**, `--muted-foreground-strong`, where it took
  `--muted-foreground` and read as low as 3.6:1 on warm paper. A site that sets only the plain one sets
  the strong one too, to keep its own ink there.
- **A destructive Button in dark lifts its words with its plate.** Hovered they read 3.8:1 on a glass pane
  and pressed under Reduce Motion 4.0:1. They now step 60% of the way to the page's ink on hover and 85%
  on that press.
- **A quiet or text destructive Button in dark** is the red drawn 20% toward the page's ink, where the red
  itself read 4.4:1 on a glass pane. A quiet one that is on steps to 50%.

### Weight and type

- **Titles, headings and group labels are weight 400.** Size tells a title from its text. A form
  field's `Label`, a tab and a table's column head stay at 500.

  | what | 11.4.0 | now |
  | --- | --- | --- |
  | `--font-display-weight`, `--type-weight-display` | 600 | 400 |
  | `--type-weight-heading`, `--type-weight-title` | 700 | 400 |
  | `text-subheading`, a Card's title, a disclosure's trigger, a DataTable card's title, a menu's and a Select's group label, an Alert's title, a Toast's title | 600 | 400 |
  | `--configurator-section-weight` | 600 | 400 |
  | a primary Button | 600 | 500 |
  | a Badge, an Avatar's initials | 600 | 500 |

  The four tokens still set each weight, and `--font-display-weight: 600` brings the display
  weight back. A Toast's title takes the body size (it was the small one), and a Select's group
  label takes the muted ink a menu's has.
- **Metric has one voice.** The label is sentence case at 400 with no tracking (it was
  capitals at 550, tracked). The value is the text face at 400 with tabular figures (it was
  Fira Code at 650), and the unit and the delta share the face. The unit sits 0.3em after the
  value whatever its length: a value no longer holds a width of `3ch`, except while it loads.
- **Captions are 14px or more at every width.** `--type-caption-floor` is `0.875rem`, where it
  was `0.75rem` under a mouse above 768px. From about 1258px up nothing changes, since the
  fluid size is past 14px there. `--dropdown-text-secondary` (a DropdownMenu's label and shortcut, a
  Command's heading and shortcut, a Select's group label) has the same floor of its own. Set
  either variable lower if you want 11.4.0's sizes back.

### Sizes, padding and touch

| | in 11.4.0 | now |
| --- | --- | --- |
| padding of a Dialog, a Sheet and a room Card under 768px | 12px | 20px, as at every other width |
| padding of a Card and a small room Card under 768px | 8px | 12px, as at every other width |
| padding of a small Card under 768px | 4px | 8px, as at every other width |
| padding of a toast | 24px at the sides, 30.5px above and below | 12px on every side |
| a menu or Select row, mouse | 44px tall | 32px |
| a menu or Select row, touch | 44px tall | 44px |
| `--type-micro` on touch | 11px | 12px |
| `--type-display-1`, the least it paints | 25.9px | 32.9px, the title's size; from 860px wide it is as before |
| a pill SegmentedTabs' label | the caption size under 640px, the small size above | `--control-text`, as a Button's: 14px or more with a mouse, 16px on touch |
| a SegmentedTabs tab, mouse, window under 640px | as tall as its label needs | at least 44px both ways |
| a labelled Button on touch | 44px tall at every size | its own size: 45px at `sm`, 50px at `md`, 55px at `lg`, as an icon Button, an Input and a Select are |
| a Select trigger you set lower than 44px, on touch | 44px | the height you set, with a 44px target around it |
| a labelled Button with a `height` of yours under its size's (`h-8`), on touch | 44px | its own size, 45, 50 or 55px. A `height` alone doesn't take a Button under its size, on touch or with a mouse; `h-8 min-h-8` does |
| an icon Button you set narrower than 44px (`w-7`, `size-7`), on touch | 44px wide | the width you set, with a 44px target around it |
| a Timeline's marks on touch | 44px boxes, and a row that made room for them | the 24px marks they are with a mouse, each with a 44px target |
| a SortableList's grip and row on touch | a 44px grip in a 60px row | the grip a mouse gets, in a 44px row |
| a Select trigger outside a LabeledField | as wide as its container | as wide as its value |
| a horizontal LabeledField, 576px wide or less, in a wide window | side by side | stacked |
| a horizontal LabeledField wider than 576px in a narrow window | stacked | side by side |
| a `lg` Chip's label | Tailwind's `text-base`, 16px | `--type-body`, 16px on a phone and 18.6px at 1440 |

New:

- **`--ui-base-size`, the size glass is drawn at.** Every length glass writes in `rem` is now a
  multiple of it. Write it as one `px` or `rem` length. Unset, it is `1rem`, and nothing moves. A page whose root isn't 16px sets one
  line, `:root { --ui-base-size: 16px }`, or the same on `:host` in a shadow root, and glass
  keeps its size there. `14px` draws glass as a 14px root would, and `20px` as a 20px one. Three
  things don't follow it: the width a `@media` or `@container` rule asks about, which CSS reads
  from the root; the touch target, which never goes under 44px; and what glass states in `px`
  (hairlines, and the 4, 6 and 12px corners).
- **`--pad-plate-sm`, `--pad-plate` and `--pad-room`**, 8, 12 and 20px: the padding of each
  plate by its role. The two larger ones follow `--radius-surface` once your corner outgrows
  them, up to 32 and 52px.
- **`--spacing` is in glass's theme**, at Tailwind's own 0.25rem, so your spacing utilities
  follow the base size with glass: with a 14px root and a 16px base, your `p-4` goes from 14px
  to 16. Don't restate it to hold yours back. Glass's parts read the same step and would leave
  the base with you. Write out a length of your own that should stay on the root, `p-[1rem]`.

Changed:

- **A size token's text is an expression.** `getPropertyValue("--type-title")` was `2.058rem` and
  is now `calc(2.058*1rem)`. Code or a test that reads that text as a number finds none. Put the
  token on an element and read the property it lands in. In glass's own files the length is
  `calc(2.058*var(--ui-base-size,1rem))`, so a test that searches them for `2.058rem` wants that.
- **A plate's padding is the same at every width.** The `--space-*` rungs still step down under
  768px, and are the gaps alone. Content that you pull out to a plate's edge with a negative
  `--space-family` or `--space-body` margin takes `--pad-room` or `--pad-plate` instead, or it
  falls 8px or 4px short of the edge on a phone.
- **On touch a control's 44px target is an area around it, not its size.** Button, the Select
  trigger, a Timeline's marks, ExpandableContainer's toggle and a SortableList's grip keep the
  size their own tokens give them. The area is centred, at least 44px both ways, and adds
  nothing to a scroller's width or height. A scroller or an `overflow: hidden` box still cuts
  the part of it that hangs past, as `overflow: hidden` on the control itself does, and beside another control it stops at that control's edge, so
  a press on what a control paints is that control's. A neighbour that is hidden, clipped away or inert cuts nothing. Leave 44px from centre to centre where both should have it whole. `data-control-target` on an element of your own means what it
  did, a 44px box, and a Button drawn `as-child` keeps that box too.
- **A glass Button has one more child on the page**, an empty `<glass-hit>` after its content. A
  rule of yours that styles a Button's `:last-child` or `:only-child` finds it. So does
  `space-x-*` on a Button, which then leaves its space after the last word, with a mouse too.
  Use `gap-*` there.
- **A horizontal LabeledField stacks when the field is narrower than 36rem**, whatever the
  window. LabeledInput and LabeledSlider with `layout="horizontal"` do the same. LabeledSwitch did
  too, which was a fault: 11.6.1 keeps a Switch and a Checkbox on their name's line.
- **A Select trigger sizes to its content.** Add `class="w-full"` where it should fill. Inside a
  LabeledField it still does. A trigger with a width class of its own is as it was. An empty trigger
  is 50px wide, and one with only a `min-w-*` class shrinks to that width.

### Motion

- **`.liquid-enter` is a fade and a rise of 0.5rem.** It no longer starts 6 % wide, 5.5 %
  short and under a 4px blur. `--lq-stretch-x`, `--lq-stretch-y` and `--lq-enter-blur` rest at
  1, 1 and 0px, and a value of yours still paints. The native popover and dialog recipe and
  `--enter-overlay-blur` (6px) and `--enter-menu-blur` (2px) rest at 0px too, and the
  `metric-swap` transition and `dock-in` no longer scale. Under Reduce Motion `dock-in` fades for
  150 ms where it used to cut.
- **A `lateral` crossing comes in from a side.** `--route-direction: -1` comes from the inline
  start. `1`, `0` and an unset direction come from the inline end; 0 and unset used to swap in
  place. A right-to-left page mirrors both. With
  `routeTransition` the window's box no longer travels between two sizes, so a crossing between
  a short page and a tall one no longer arrives from a corner.
- **One page clock.** `--route-page-clock` (370 ms) is the crossing's length and
  `--route-page-exit-clock` (222 ms) is the leaving card's. A site that carries a part of its
  own across reads them, so everything ends together. `--route-lateral-clock` goes from 210 to
  370 ms and `--route-lateral-spring` to the entrance curve, and the arriving card keeps its
  own size (`--route-card-enter-scale` was 0.98).
- **A crossing you run yourself keeps the travelling box.** `routeTransition` tells the sheet
  where the old card stood, so its box can stand still. A site that names `gl-route-window` in
  its own CSS and starts the browser's view transition gets the new side and clock, and its box
  still travels from the old card's size and place to the new one's, now over 370 ms.
- **New: `page` on `routeTransition`.** `routeTransition({ nav: "lateral", page: true })` with
  no `source` slides the page itself. Without it such a crossing still cuts.
- **A second crossing keeps its slide.** `routeTransition` called again before the last
  crossing ends takes over its names, side and place. The first one's end used to clear the
  second's, so a quick next, next crossed with no slide.
- **A thrown body lands at its rest.** A sortable row, a tabs plate and a detented Sheet no
  longer pass where they land, however hard the throw. At 40 times its travel a second a body
  used to go 20 % past. One let go on its rest, or past it and still going, moves no further
  out: a Sheet at its top stop stays there, and a tabs plate turns back from the hand.
- **A Dialog and a Sheet leave without a long frame in Safari.** Each close read one duration
  from the stylesheet with an empty element put beside the surface, and Safari restyled everything there.
  On a page of about 3,000 elements in a shadow root the longest frame of a close was 184 to 195 ms, and
  is 41 to 53 ms with the element inside the surface. An observer of a surface's own children sees that
  element come and go.
- **A ScrollProgressRim draws your scroll in its frame however long the page's frames are.** It told a
  scroll from a jump by a wheel or touch in the last 100ms, so on a page with a 100ms frame it glided
  some steps of one scroll. It counts two frames instead. Each step is still drawn in one frame, so on
  such a page the ring moves in jumps of one size.

### Engagement

- **New: `data-engagement`.** A control says what it is to a hand: `pressed`, `chosen`,
  `disclosed`, `held`, `dragged`, `presented`, `field` or `ambient`. A part nobody presses
  carries nothing. A Constellation or a FourierField with `interactive` says `pressed` and
  `held`; without it, `ambient`.
- **New: `data-press`.** The part under a press carries it, by pointer, Space or Enter, for
  at least 120 ms. The nearest part that answers takes it, so a press in a field inside a
  selectable Card or an ExpandableContainer marks neither, and your own `<button>` or link
  inside one takes the press without a mark. A pager shows it on the dot's pip, as before; the
  pip now holds its press for those 120 ms and answers a key too. Nothing else in glass paints
  by it yet.
- **A NumberField whose step button is held carries `data-held`** and grows to 1.06 of its
  height after 120 ms, and back when the hand leaves. A step button with nothing left to step
  holds nothing. Under Reduce Motion it keeps its size. It
  moves with the page if the layout shifts under it.

### Parts

- **StatusDot is quiet.** `success`, `online`, `warning` and `active` paint 35 % of their hue
  over the muted ink. `error` keeps its hue. `--feedback-state-strength: 100%`, on the mark or
  a parent, paints them whole; `--feedback-mark-color` still sets your own.
- **EasingPicker draws the mode being edited alone.** The other mode's faint line is gone.
  Each preset has a drawing of its curve beside its name, and `:presets="false"` leaves the
  list out for a page with its own gallery.
- **A SegmentedTabs' mark lifts under a hand.** Press the selected tab, or press any tab and slide 6px:
  the mark rises 6px past the strip on every side, shows the words under it 1.15 times larger, follows
  the pointer or the finger, and lands on the nearest tab. In a strip that pans, the selected tab alone
  lifts it, and a slide from another tab pans the row. A finger that moves up or down the page scrolls
  the page. Under Reduce Motion the mark follows at its own size. `:lens="false"` keeps 11.4's drag.
- A dock whose places stand in a `display: contents` group counts all of them, so one too long for its
  room no longer marks itself as fitting (`data-run-fits`).
- In a long PagerDots rail that has less room than its dots need, the mark sits on its dot. It
  could stand a pixel or two off.
- A side dock is as wide folded as it is open. It narrowed by 6px as it folded, and every icon stepped
  3px aside.
- **A long Select in an embedded figure opens at its button.** Below 30rem a Select of more than seven
  options is a sheet at the foot of the window. In an iframe as tall as its figure that foot can be a
  screen below the reader, who saw none of the list. In a frame, of this site or another, the list now
  opens beside its trigger on the same firm plate, up to 20rem tall, with the chosen option in sight, and
  it scrolls inside itself. Any Select in a frame, long or short, at any width, opens above or below its
  trigger by the room on the reader's screen. On the page itself nothing changes. A rule of yours for
  `[data-slot="select-content"][data-form="sheet"]` doesn't match the list in a frame; it carries
  `data-form="framed"`.
- **A short Select shows every option on a phone.** Below 30rem a Select of seven options or fewer opens
  at its button. Where its words wrapped to two and three lines, and neither side of the button had room,
  the last options were cut off. That list now opens as the sheet at the foot of the screen, over its
  button if it needs the room, with the field's name at its top. A list that fits above or below its
  button opens there, as before.
- **A Chip answers the hand.** An interactive Chip deepens under a pointer and deepens again under a
  press, chosen or not, each eased in and out; it showed nothing. A ToggleGroup item takes a second
  step under a press.

### ToggleGroup

The tile and the held line change no page that doesn't ask for them, apart from the three fixes below. A
group with no `shape` changes by its fill (above) and by its words:

- **A ToggleGroup item that is off reads 4.5:1 or more** on its own plate. In light it was
  4.06:1. Its words read `--muted-foreground-strong` where they read `--muted-foreground`, so a
  site that sets only the plain one sets the strong one too to keep its own ink there.

New:

- **A ToggleGroup of tiles: `<ToggleGroup shape="cell">`.** An option can hold more than one
  row, such as a name over its settings or a picture over a name. The tile brings a column of
  text, its padding (8 by 12px, 4 by 8 at `size="sm"`), the field corner, one height to a
  row. The chosen tile is one flat tint, as a chosen item is, and nothing in it moves. The radio or toggle semantics, the roving tab stop and
  `v-model` are the group's own.

  | | an item in 11.4.0 | a tile |
  | --- | --- | --- |
  | corner | `--radius-control`, 6px | the field corner, 16px |
  | at rest | a plate with a faint edge | no plate, no edge |
  | hover | the plate a step firmer | a 5% ink fill |
  | chosen | a 20% ink fill and a 55% rim | the warm tint, 20% in light and 13% in dark |
  | chosen, under the pointer | a 24% ink fill | 24% and 14% |
  | invalid | a red edge | a red edge |
  | disabled | half opacity | words at full contrast, a dashed edge |
  | muted words inside | `--muted-foreground` | the firmer muted ink, so they hold 4.5:1 on the chosen fill, hovered or not |

- **`--selection-tone`** colours a chosen tile's fill. Set it on the group or on one item. A tile with
  no tone takes a `--toggle-tint` set there. Under more contrast and forced colours the tile also draws
  a 2px perimeter, in that colour made dark or light enough to read at 3:1.
- **Every arrow key moves among tiles.** Left and Right go in order; Up and Down go to the
  nearest tile in the next row, across headings and wrappers. A tile that is hidden is passed over.
- **A label held to one line: `<ToggleGroup shape="line">`.** A label wider than its row ends in
  an ellipsis. With no `shape` it wraps, as in 11.4.0.

Fixed:

- **A ToggleGroup's edge fades when the group turns invalid, and back.** It used to turn red in
  one frame. The colours are the same.
- **A Slider or a field standing among a ToggleGroup's items keeps its own keys.** Its arrow
  keys used to move the group's selection and take the focus.
- **After a keyed list of ToggleGroup items is reordered, the arrow keys, Home and End follow
  the new order**, also when the list sits in a component of yours or a TransitionGroup. They
  kept walking the old one.

### Dark mode

- **`DarkModeToggle` has a new face.** A gold eight-point star in light and a gold crescent in
  dark, flat shapes with no outline and no shadow, where it drew a black sun that spun half a
  turn. The star turns an eighth and draws its points into a disc as the night slides across and
  carves the crescent. The gold is glass's own, `oklch(0.55 0.11 82)` in light and
  `oklch(0.8 0.13 88)` in dark, and reads 3:1 or more on a page, a card and light glass. A dark
  dock lets a bright picture through, so in one the gold is paler, `oklch(0.93 0.082 88)`, and
  read 3.1:1 or more over the three pictures it was tried on, at rest and hovered. Over a picture
  brighter than those, check it. To draw both faces in one ink, in a dock too, set `--toggle-tone`
  on an ancestor, `--toggle-tone: var(--foreground)` say. The page crosses in 200 ms and the glyph comes to rest at 450 ms. A
  second press turns it round from where it is, and Enter held down turns it once. Under Reduce
  Motion nothing turns or slides: the
  two faces crossfade in place over 150 ms. A hover, a press or keyboard focus brings up a round
  fill behind the glyph, which grows from four fifths as it fades in, and a press dips the glyph to
  0.96. The button takes no fill when dark is on, and its 80 % rest opacity is gone. The name
  stays "Dark mode" with `aria-pressed`. Under forced colours the glyph takes the button's system
  ink. The props and the exports are as they were. If two Vue apps on one page each mount the
  toggle, give each its own `app.config.idPrefix`, so their masks do not share ids.
- **The theme turns in one crossfade.** Every change of the theme after the page's first
  frame crosses: a toggle, a write to `isDark`, the system scheme while the mode is `auto`,
  and another tab's stored change. A picture of the page as it was fades over the page as it
  is, in 200 ms on `--ease-standard` (150 ms under Reduce Motion), through a view transition of
  type `theme`, so the ground, the words and every glass surface change together. Only the old
  page is a picture; the page under it is live, so a hover holds, a press reaches the control
  under it, and a second press on the toggle turns the theme back from where it stands. The
  toggle's glyph moves on that live page, and turns back with it. `disableTransitions` still
  keeps the page's own transitions still while the picture fades.
- **A press as the turn starts.** For the frame or so in which the browser takes the picture
  (longer on a slow device, or while your own code in the same task runs), Chromium sends
  every press to `<html>`. Glass holds such a press and gives it on as the page goes live, a
  frame or so late, where the browser would have sent it: its `pointerdown` and `mousedown` to
  the element under it, inside an open shadow root too, with the focus a press moves (with the
  caret under the pointer in a text field, and a focus ring only where a press shows one); its
  `pointerup` and `mouseup` where it lifts; its `click` to the nearest element that holds both,
  so a press dragged off a control clicks neither it nor what it was dragged onto; and a right
  press with its `contextmenu`, so a page's own menu opens. So a menu or tab that opens on its
  down opens, and a field takes focus and typing. These events are dispatched by script, so
  `isTrusted` is false on them, and the browser's own action on a down does not run for them:
  a native `<select>` does not open its list, a native range input does not follow the
  pointer, and a drag does not select text. A control inside an iframe gets nothing, since a
  page cannot send a press into a frame. A click's action does run: a link, a checkbox, a
  button. Where a browser sends the press to its control itself, as WebKit did in every test,
  nothing is held.
- **Where the turn lands at once, or as a colour turn.** A write made inside a view
  transition of your own, as a site that wraps `toggleDark()` in `startViewTransition` does,
  lands in that transition at once, as before. If your transition has already taken its
  pictures, the page under them cuts to the new theme, as before. A view transition of yours
  that starts during a turn (a link pressed in its 200 ms, say) ends glass's: the rest of the
  fade cuts, and the theme last asked for lands. A write before the page's first frame lands
  at once. On a page that does not load glass's stylesheet, the theme lands at once, as before.
  Where the browser has no view transitions, or cannot say whether one is running
  (`:active-view-transition`), `<html>` and `<body>` turn their ground and text colour over the
  same clock instead; there `disableTransitions` does not hold the page still, since the
  page's colour is what turns, and a part that sets its own colour from a token changes at
  once.
- **`isDark` turns with the page.** The flag, the class on `<html>` and its `color-scheme`
  change together, the flag last, however the theme changed. So a watcher on `isDark` that
  reads a token, `installDarkModeSync`'s callback and a part such as `FourierField` read the
  new theme's colours. Where the theme turns in a view transition, this happens in the
  transition, a frame after a write to `isDark`, a call to `toggleDark()` or a change of the
  system scheme; in the colour turn, inside a view transition of your own and before the
  page's first frame, it happens at once. `onFlipSettled` still drains once per flip, a frame
  after the class lands, so after a view-transition turn it runs a frame later than it did.
- **On an iPhone the page turns up to its edges.** Safari's picture of the old page stops at the
  status bar and the toolbar, and the live page shows behind them. There the background
  of `<html>` and `<body>` turns on the same 200 ms, under one `<div data-glass-theme-ground>` that
  stands after `<body>` for the turn, so the ground behind the bars goes with the page. That sheet
  has the lowest `z-index` there is, so a picture or a canvas you draw behind the page, at `-1` or
  `-10` say, lies over it and crosses with the page. A page with a `background-image` on `<html>` or
  `<body>` gets no sheet. If that image is partly clear, the ground under it can start late: filmed on
  the iOS 26.5 simulator, the words had gone two thirds of the way or more before the ground moved,
  so for a frame or two they were hard to read. Draw such an image on an element at a negative
  `z-index` instead. Read a token, not `<body>`'s computed background, if you need the new theme's
  colour during the turn. What shows behind the bars other than the ground changes at once: your words
  and parts, as they did, and an image on `<body>`, behind the toolbar. If your page paints its ground on
  an element inside `<body>`, the ground behind the bars does too; put the colour on `<body>`, and
  on `<body>` alone.
- **Two things on an iPhone that do not cross.** A dock over a picture, or any other glass over one,
  loses its blur for the turn, so the picture shows sharp through it for about 200 ms, more in dark
  than in light, and the blur comes back as the turn ends. WebKit leaves the blur out of the picture
  it takes of the old page, in any view transition; over a plain ground there is nothing to see. And
  with a bar of yours flush at the top of the page, Safari paints its status bar in that bar's
  colour and follows late: it starts to change about 0.2 s after the page does and is done at about
  0.3 s, so for a moment the old colour stands over the new page.
- **Your own view-transition names and rules stay out of it.** During the turn no element keeps
  its `view-transition-name`, so a dock, a header or a hero you name crosses with the page and
  comes back to its name when the turn ends, and an animation you set on
  `::view-transition-old(root)` for your own transitions does not replace the fade. An
  `opacity` or a `display: none` you set there does not hide it either.

### Right to left

- **Parts take the page's direction where they are mounted.** RadioGroup, Select, the menus,
  Slider and Command wrote `dir="ltr"` on themselves unless you passed `dir`, so in a
  right-to-left page they read left to right. They now read the place they are in, and turn
  when it does. A `dir` you pass still wins, and an Accordion, which dropped it, takes it too.
- **A Slider turns in a right-to-left page, and what you lay over it does not.** A gradient, a mark or a
  pointer reading of your own that counts from the left has to turn with it, or the Slider takes
  `dir="ltr"`.

Fixed there:

- A Carousel snaps along the reading direction, commits the right slide, and its arrows point
  the way they go. A deck's snap, turn, swipe and arrow keys follow too.
- PagerDots' mark sits on its dot. It was drawn as a bar running off the rail.
- A Timeline fills from the right, with its marks on the right points.
- The arrow keys of PagerDots, a Timeline, a SortableList and a Sheet's grip go the way the
  part reads.
- A submenu's arrow points to the side it opens on.
- A table's column heads and its `right`-aligned columns follow the reading direction.
- The fade of a FadingScroll is at the end that hides something.
- The scroll progress bar and the rim grow from the right.
- A SegmentedTabs pill moves with its tab when the page changes direction while it is open.

### Forms, keys and screen readers

| | in 11.4.0 | now |
| --- | --- | --- |
| captions, menu labels, Command headings and shortcuts, mouse window from 768 to 1257px | 12.97px at 768, 13.51px at 1024 | 14px |
| a glass field in a disabled `<fieldset>` | looked as usual, and a RadioGroup and a Slider still worked | disabled, in its looks and in fact |
| the text of a sortable row and of a static Chip | could not be selected | can be |
| the caption and the column heads of a Table | `--muted-foreground`, 4.30:1 in light | `--muted-foreground-strong`, over 4.5:1; lighter in dark |
| the label of a Metric in the `cell` posture | `--muted-foreground` | `--muted-foreground-strong`, a shade darker in light and lighter in dark |

New:

- **`:unmount-on-hide="false"` makes closed content findable**, on a Collapsible, an Accordion,
  one AccordionItem or a ConfiguratorLayer. Without it a closed part is what it was in 11.4.0.
  With it:
  - Closed content stays in the page as `hidden="until-found"`. The browser's find, a link to an
    `id` inside it and a text fragment all open the part, through its own `v-model`. It opens at
    its full height and fades in, so the words stay where the browser scrolled to them. A press
    on the trigger still opens it with its travel. A link to a field inside opens the part and puts
    the focus on the field. A part your page holds closed stays shut, and its trigger takes the focus.
  - While closed it takes no space and no focus, and a screen reader does not read it. That
    includes `force-mount` content, which otherwise stays in view at its full height.
  - A form sends the fields in it and checks them. If the first field to fail is in a closed
    part, the part opens and the field takes focus. If your page holds the part shut, the field
    shows all the same, since the form can't go without it. `checkValidity()` moves no focus and
    opens nothing.
  - When it closes with focus inside, focus goes to its trigger, or to the Dialog, Sheet or
    Popover around it if it has none. Otherwise, as in 11.4.0, a modal Dialog or Sheet takes
    the focus, and anywhere else it is lost.
  - In an Accordion with one such item, the arrow keys, Home and End go from header to header.
    Otherwise, as in 11.4.0, they also stop at a RadioGroup or a nested Accordion in an open item.
  - What it holds is built with the page, not on the first opening, so leave it off where that is
    costly: a canvas, a long list, a panel repeated on every row.
  - A disabled part, which nothing can open, leaves the page all the same, and so does a
    Collapsible or an Accordion among the rows of a menu or a Command. A ConfiguratorLayer's body
    never leaves the page, so `false` is the only value it takes.
- **Shift+F10 opens a ContextMenu**, at the element that has focus, on a Mac as well as on
  Windows. The part sends the same `contextmenu` event a right press does, so a handler of
  yours on that event hears it too. A Mac with a PC keyboard also has the menu key.

Fixed:

- **A form's reset reaches every glass field**: Checkbox, Switch, RadioGroup, Select,
  NumberField, Slider, Input, Textarea and the Labeled fields. Each goes back to the value your
  page last gave it, and says so through `update:modelValue`. A Slider glides there. Before, the fields kept what the
  person had entered. A Textarea and an Input came out empty while the model still held the
  text. A reset you cancel changes nothing, and a value you write in your own reset handler
  stands. A value your page wrote in answer to the person counts as your page's. If picking
  another country empties the region, a reset brings the first country back and leaves the
  region empty. To bring both back, write both in your reset handler.
- **A disabled `<fieldset>` reaches every glass field.** A RadioGroup and a Slider inside one
  could still be focused and moved.
- **A blocked submit marks the field it failed on.** A required Checkbox, Switch, RadioGroup,
  Select or NumberField now takes the invalid edge and `aria-invalid`, and the first one that
  failed takes focus. Before, focus went to a hidden input. An Input and a Textarea, which had
  the edge already, take `aria-invalid` too. The mark goes as soon as the field is valid: when
  its value changes, when `required` or another rule goes, when the field or its `<fieldset>`
  is disabled, and when you take back a message you set with `setCustomValidity`.
- **Tab goes round a Dialog, Sheet, Popover or ExpandableContainer past what it can't reach.**
  A closed or `inert` part at either end is passed over, so Tab from the last control you
  can use goes to the first, and Shift+Tab goes back. With a closed ConfiguratorLayer at
  the end of a Dialog, Tab was lost there.
- **A Slider inside a `<fieldset>` is drawn.** In Chromium one nested inside a wrapper there
  painted nothing at all.
- **A spectrum Slider's thumb has its full 44px on touch**, where it had 40.
- **A mark you draw in a Slider thumb's `::after` stays where you put it**, with a mouse and on touch,
  whichever sheet loads first. The thumb's part of the target is that `::after`, and on touch it
  used to move your mark up and along with the value. A rule of yours there, a mark or a
  reach, is then the whole of that thumb's target; the band keeps its own.
- **A Slider's `aria-label` is on its thumbs only.** It was on the wrapper too, where a name is
  not allowed. A selector such as `.glass-slider[aria-label="…"]` no longer matches; use
  `[role="slider"][aria-label="…"]`.
- **A Select that grows with its text**, as of 11.4.2, does the same here, and its section below lists the
  triggers that keep one line. Three heights differ from 11.4.2's:
  - **`p-0` or `py-0` beside `h-auto` or `h-fit`.** Your class wins now, so 42.6px becomes 26.6px.
  - **`size-fit`** is the content's height, as `h-fit` is: 42.6px, where it stayed at 40px.
  - **On touch** a trigger under 44px keeps its height, with a 44px target round it (the table under
    "Sizes, padding and touch").
- **A step of a Carousel that shows both dots and a counter is announced once**, where each
  part announced it. A DeckStage and the dots inside it do the same. Dots that follow
  something else, such as the photos on one slide, still speak for themselves.
- **A hint's text is in the page once** for a copy and a find. It was there twice.
- **TypewriterText holds its phrase once, as one piece of text.** Copying it gave the phrase
  twice and the cursor's bar. The typed part and the cursor are drawn by CSS now, so
  `.tw-tail` and `.tw-cursor` are gone from the markup.
- **An inline Command no longer hides the rest of the page from screen readers**, and its list
  is named after its field.
- **A sortable row's text and a static Chip can be selected.** The grip, a lifted row and a row
  with no grip still can't, since a press there drags.
- **A NumberField's `aria-label` names the input.** It named the group alone, so a person who
  tabbed to the input heard no name. An input with a name of its own, or an `id` a label points
  to, keeps that name.
- **A ConfiguratorLayer's body is named by its label** as a region, and a Command's field points
  to its list from the first render.
- **A Metric in the `cell` posture reads at 4.5:1 or more.** Its label and context take
  `--muted-foreground-strong` where they took `--muted-foreground`: in light, `hsl(28 24% 30%)`
  for `hsl(30 22% 40%)`, which read 4.36:1 on the cell's wash.
- **A Table's caption and heads read at 4.5:1 or more.** They take
  `--muted-foreground-strong` where they took `--muted-foreground`, which read 4.30:1 on the
  Table's own plate in light.

### Forced colours, the focus ring and your classes

| | in 11.4.0 | now |
| --- | --- | --- |
| a selected part under forced colours (a tab, a Chip, a Card, a Button, a table row, a menu row, a toggle) | a 2px border, so the part grew by up to 4px and its words moved | a 2px edge inside the part's own box; no size changes |
| a checked Checkbox, Switch or radio button under forced colours | a square border round its 44px target | its filled face, and no square |
| the selected item of a ToggleGroup under forced colours | its word drawn on a plate of the page's colour, unreadable | its word on the filled item |
| a focused selected part under forced colours | a border and a ring 2px outside it | one double line, the edge and the ring together |
| a dialog or popover wearing `glass-top-layer` in Safari and Firefox | opened with no motion, over the browser's own backdrop | fades in as in Chrome, over glass's backdrop. It closes at once there, as before |
| a part given a class that sets a side it already sets (`p-4` on a part with `px-2`, `flex-1` on one with `shrink-0`) | both classes stayed, and the stylesheet's order chose | yours wins: `p-4`, `flex-1` |
| a part given an important class and then a plain one of the same family (`!px-2 px-4`) | the plain one replaced it: `px-4` | both stay, and the important one wins: `!px-2` |

New:

- **`--focus-ring-offset`**, `2px`, beside `--focus-ring-width` and `--focus-ring-color`. The ring drawn
  by `.focus-ring` reads it. Set it on `:root` or on one part.
- **`--focus-ring-reach`**, 4px, is how far that ring stands past its control: its width and its offset.
  - A ToggleGroup with a `shape` pads itself by it, so a scrolling box around the group cuts no ring. It
    works the room out from the `--focus-ring-offset` it sees, set on the page, on a box round it or on the
    group.
  - To give that group another room, set `--focus-ring-reach` on the group itself. A value set on the page
    or on a box round the group isn't read.
  - Everywhere else the token follows the page's own offset, on `:root`. A clipping box inside a part that
    sets another offset pads itself by `calc(var(--focus-ring-width) + var(--focus-ring-offset))`.

Fixed:

- **A class of yours that sets a whole family replaces the part's own classes for its sides.** The families:
  `p-*`, `m-*`, `gap-*`, `size-*`, `rounded-*`, `overflow-*`, `overscroll-*`, `scroll-m-*`, `scroll-p-*`,
  `border` and `border-*` by width and by a numbered colour, `inset-*`, `flex-1` and its kin, `translate-*`,
  `line-clamp-*`, and `text-lg/7` over `leading-*`. The other way round, `p-4 px-2`, both stay, as before.
- **An important class gives way only to a later important one**, in every family: `!px-2 px-4` and
  `!leading-6 leading-4` keep both, and `!px-2 !px-4` gives `!px-4`. The mark counts at either end, so
  `text-lg!` is read as a size and no longer drops a part's text colour.
- A part given `border-t` and `border-b` keeps both. The last used to drop the first.
- Left as they were: a size alone after a line height (`leading-6 text-lg`) keeps both, since Tailwind's own
  sheet lets `leading-6` win in either order. `border-spacing-*`, `touch-*`, `@container` and the
  `tabular-nums` family aren't merged, nor are colours by name (`border-primary`).
- **A control whose glyph shows its state takes no second mark.** Under More Contrast and forced
  colours glass draws a 2px edge on every pressed, current, selected or checked control. A control
  with `data-glyph-mark` now takes none, so the toggle in dark keeps its size and shows its state by
  its crescent alone. Put `data-glyph-mark` on a toggle of your own whose icon shows its state.

### A page rendered on a server

- **A lazy part that hydrates and takes the theme as a prop is drawn anew on a dark page.** The theme turns as
  its parent mounts, and Vue throws away the server markup of a `defineAsyncComponent` part whose props
  change before its chunk is in. 11.4.0 kept the markup, and with it the server's light values. To keep the
  markup, call `useGlobalDark()` inside the lazy part, or pass the theme on once the part has mounted. The
  same goes for a value from `useBreakpoint` or `useReducedMotion`.
- **A page rendered on a server and hydrated keeps its attributes right.** The first render in the browser
  now repeats what the server drew, and the visitor's theme, pointer and motion setting land as each part
  mounts. In 11.4.0 a dark page kept `aria-pressed="false"` on its DarkModeToggle, and the Aurora's ground,
  the SegmentedTabs mark, the Timeline's fills, a Dialog and a Sheet could keep the server's class or style.
  `useGlobalDark`, `useReducedMotion` and `useBreakpoint` follow the same rule in your own components, so
  while one hydrates they give the server's answer: a hook that you register before `useReducedMotion()` in
  the same setup reads `false` under Reduce Motion, and one registered after reads `true`. Beside a slow
  awaited part in the same `<Suspense>`, they give it until that part is in.
- `useGlobalDark` can be called on a server. It wrote to `document` there and threw.
- A FourierField no longer calls `getPalette` on a server.

## 11.4.2 — 2026-12-31

A patch on 11.4.1. A table's focused row stays in view, a Slider is easier to press, a Select
grows with enlarged text, a dock announces a press once, and a page at rest and a page that
moves both cost less. Nothing is added, removed or renamed, and at the usual text sizes a page
at rest looks as it did, but for a scrolling box fitted to a small or medium Slider, and a few
Select triggers styled by your own CSS or classes. Both are described below.

### DataTable

- **The row a key moves to comes into view.** ArrowDown, ArrowUp, Home and End moved the
  focus and scrolled nothing, so in a long table the focused row went out of sight. Now the
  row is scrolled in by the least distance: first in the table's own box, clear of the header
  that sticks there, then in each box around it, and last in the page. It holds in the table
  and in the cards. A row already in view moves nothing, nothing moves sideways, and a held
  key scrolls at once, whatever `scroll-behavior` you set. Your `scroll-padding` and the row's
  `scroll-margin` count; a margin that already clears the header isn't added to it. If your
  page has a bar fixed over it, `scroll-padding-top` on the root keeps rows out from under
  that too.
- A press on a row still scrolls nothing.
- If you scrolled the row in yourself, from `focusin` say, you can drop that.

### GlassDock

- **A press is announced once, with the name the seat ends with.** A dock tells a screen
  reader which seat was pressed. It did so on the press's focus and again on its click, both
  before your handler ran, and a dock inside another dock's seat was announced by both docks:
  a press on Play said Play up to four times while the seat became Pause. Now the dock that
  holds the seat says it once, after your handler has run: Pause. A seat its press takes off
  the page isn't named. A focus or an arrow key names its seat as before.

### Slider

- **A Slider's pointer target is at least 24px under a mouse**, on its band and on each
  thumb. The small slider's was 12px and the medium's 20px. The box, the band and the thumb
  keep their size. The target reaches 6px past the small slider's box above and below, so a
  control set closer than that gives up a little of its near edge to it. The thumb's part is
  its `::after`. If you draw a mark there, your rule wins and the mark stays where it was;
  the thumb's own target is then the mark's.
- **A box that scrolls counts that target.** Under a mouse, a box with `overflow: auto` or
  `scroll` that ends at a Slider's own edge can now scroll by what reaches past it: 6px for a
  small slider, 2px for a medium one, none for a large one. Where scrollbars take up room, one
  appears and the slider gets narrower by its width. Give the box 6px of padding above and
  below the slider, or beside a vertical one, and nothing scrolls or moves.
- In a range whose ends are close, a press goes to the end it is nearer, as it does on touch.
- On touch nothing changes: the target is the 44px it was.

### Select

- **A Select grows with its text.** Text a reader had enlarged was cut at the trigger's
  height. Now that height is the least one: at twice the text size the value wraps and the
  trigger gets taller. At the usual sizes a trigger keeps the height it had from the rung or
  from its classes (`h-8`, `h-auto`, `text-prose`), with four exceptions, all from what your
  page adds:
  - **Type with a line over 30px, set in your own CSS, by an arbitrary class such as
    `text-[24px]/8`, or by a class that gives a size its line, such as `text-lg/8` or
    `text-base/9`.** In a window past 1,850px the limit rises, to 34px. Past it the type
    reads as enlarged text, so a long value wraps and the trigger grows: 24px type on a 32px
    line goes from 40px to 102px where the value takes three lines. For one line in type of
    your own, set `-webkit-line-clamp: 1` on the trigger's `span`.
  - **`height: auto` in your own CSS, or a percentage of a parent with no height.** Under a
    mouse the trigger loses its block padding, so 42.6px becomes 26.6px. Use the class
    `h-auto` or `h-full` and it keeps its height, or set the `min-height` you want. On touch,
    one with a `min-height` under 44px goes from 42px to 44px.
  - **Content taller than the trigger**, such as two lines of your own markup. It stood out
    past the edge, and now the trigger holds it: 40px becomes 51.2px for two lines. So does a
    value you let take two lines, with `[&>span]:line-clamp-2` or `[&>span]:line-clamp-none`,
    and CSS of yours that sets the chevron under the value.
  - **A height less than one line and the border.** `h-6` goes from 24px to 26.6px, and `h-lh`
    from 24.6px to 26.6px.
- Some triggers keep their one line when the text grows, and cut a long value as in 11.4.1:
  - one whose height can't follow its text: a `min-height` of your own with no `height: auto`,
    by a class such as `min-h-[44px]` or in your CSS; `h-full` or another share of the parent's
    height; or a `max-height` on a trigger with `h-auto`. With a `min-height`, add `h-auto` and
    the trigger grows. It is then as tall as its text and padding, and never under your
    `min-height`, so look at it under a finger, where a trigger is 50px by default:
    `min-h-[44px]` goes from 50px to 44px there, and
    `h-auto min-h-[44px] pointer-coarse:min-h-[50px]` keeps both heights. The
    browser is asked again when the window's size changes and when a `<KeepAlive>` tab is shown
    again, so a height in a media query counts on both sides of it. A `min-height` that a class
    on a parent or a container query brings later isn't read until the window next changes size,
    and till then a value in enlarged text can stand past the trigger's edges. A trigger
    mounted outside the page keeps its one line after you put it in, until the window next
    changes size;
  - one in small type, whose line is still under 30px when enlarged: `text-micro` at twice the
    size, say;
  - one in a larger type class: `text-prose`, `text-math-body`, `text-mono-prose`,
    `text-subheading`, `text-heading`, `text-title`, `text-hero`, `text-display*`,
    `text-proportional-*`, `text-2xl` and up, `leading-relaxed`, `leading-loose`,
    `leading-prose` or `leading-8` and up;
  - one whose class changes its layout: `block`, `grid`, `flex-col`, `flex-wrap`,
    `box-content`, `items-start` and the like, or padding on one side (`pt-3`).
- Under a mouse any other trigger with a set height takes no block padding from your CSS or
  from `p-*` and `py-*`. Even padding painted nothing there, since the value is centred.
  Uneven padding in your own CSS, to move the value up or down, no longer does.
- A browser that can't divide `1lh` by `1px` in CSS, or has no `computedStyleMap`, keeps every
  value on one line, as in 11.4.1.

### Sheet

- **One inline style write costs a page less.** Four rules for a bottom sheet's header tested
  the `style` attribute, so each time a script wrote an inline style anywhere, the browser
  looked back over the ancestors of the element it wrote to, with no sheet open. Springs,
  sliders and docks write on every frame. In glass's demo, in Chromium at a phone's size with
  the processor slowed four times, one write went from 2.7 ms to 0.04, and the work of
  dragging a Slider from 1,039 ms to 834. A bottom sheet's leading header still shares the
  close button's row only while it shows. In a server's markup, one that `v-show` hides now
  leaves the grip its row before the page's script runs.

### Aurora, Blob and MusicStaff

- **A field nobody is touching draws less often.** An Aurora and a Blob drew on every refresh
  of the screen for as long as the page was open. Two seconds after the last press, key, move
  or scroll, an Aurora now draws 30 times a second, and a Blob or an Aurora in a metal medium
  60. The next input, a new config, a pause or a play brings the full rate back in the next
  frame, and it stays while a change is easing in. The motion runs at the speed it did, and
  Reduce Motion, a pause, a hidden tab and a field off screen work as they did. On a 60 Hz
  screen a Blob draws as often as before. FourierField, Constellation and a canvas of your own
  don't change.
- A MusicStaff's bead breathes in opacity alone. It also grew by 6%, a tenth of a pixel on a
  bead 2px wide, and that laid the staff out again on every frame.

### Motion

- The motion README says that `v-latch` writes `data-latch` under Reduce Motion, in print and
  in forced colours too, while glass hides nothing there, and gives the media query to put
  round a rule of yours that leaves something undrawn while a unit is out:
  `screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)`.

## 11.4.1 — 2026-12-29

A patch on 11.4.0. Nothing is removed or renamed.

### GlassDock

- **A dock that a hover opens after Escape stays open.** Escape folds a dock and leaves
  focus on its folded face. A hover that then opens the dock hides that face, and the page
  takes its focus, as in 11.3.1. Where the page doesn't match `(hover: hover)`, the dock
  read that as focus leaving it and folded again 0.4 s later. Now it stays open until the
  pointer leaves it. The open moves no focus, so no seat shows a focus ring or opens its
  tooltip. In Chrome the next Tab moves on from where the folded face stood, as after a
  hover in 11.3.1: to a seat your dock puts after that face, or past the dock where it has
  none. In Playwright's WebKit it lands on the run's tab stop, also as in 11.3.1. A dock
  whose folded face is a `#persistent` seat keeps its focus there, and nothing changes for
  it.
- **A scrolling run keeps the seat it rests on when a seat changes width.** Since 11.2.2 a
  run rests its seat centred, and its first seats, which can't be centred, share the run's
  start. An engine that re-snaps by place rather than by seat (Playwright's older WebKit,
  and most likely Safari 26) then moved the whole run by a seat in one frame when a seat
  near the start changed width, however the run had come to rest: a swipe, a wheel, an
  arrow key, or a press. In every engine, a run resting at its end was left short of the
  end when one of its last seats widened. The run now keeps its seat, or its end, in every
  engine, from the frame the change paints. A run your page scrolled away from its current
  seat keeps the seat it was left on, where a resize of the run used to bring the current
  seat back.
  Several seats share the rest at each end of a run. There a narrower port, a phone turned
  upright, say, centres the current seat if it is one of them, or else the seat with focus.

### Slider

- **A Slider runs in a DOM with no popover again.** 11.4.0's Slider asks whether its body is
  an open popover. jsdom has no popover, and jsdom 26 throws on the `:popover-open` that
  asks (jsdom 29 answers no), so a site's own unit test that removed a Slider failed with
  `unknown pseudo-class selector ':popover-open'`. The Slider now asks only an element that
  can be a popover. Nothing changes in a browser.

## 11.4.0 — 2026-12-21

A minor on 11.3.1. Nothing is removed or renamed. Glass now needs `@mkbabb/keyframes.js`
6.6.1 or later, which brings `@mkbabb/value.js` 4.3.0, and it depends on `@mkbabb/fourier`
^0.2.0. MIGRATION.md's 11.4.0 section gives, for each default below, the line that keeps
11.3's.

These defaults change how a page looks or answers without you doing anything, and each has
its own entry below:

- controls have 6 px corners, surfaces 10 px and marks 4 px, and a Chip rests on the
  control corner;
- each glass surface draws one outer shadow, and a control seated in a Popover or a
  GlassDock draws no plate of its own;
- a hint opens after 300 ms, fades in over 120 ms and out over 100 ms, sits 8 px from its
  trigger, reads at 14 px or more, and takes no pointer unless it covers another hint's
  trigger or reaches its height limit;
- a SegmentedTabs strip that pans feathers the end that hides tabs;
- a Slider in use floats its track and grows its ground round the fill, a single-value
  Slider draws no knob, its fill takes the accent, a key step and a value your page writes
  glide, and a held Slider raises no lens;
- each spring is one `cubic-bezier()` on the clock it is seen to settle in, entrances land
  without overshoot, and popovers, menus, Selects and Dialogs leave by their fade where
  they stand;
- a modal Dialog has one blur under it, under the whole plate;
- under Reduce Motion glass's fades run 150 ms or less, a move on a spring lands at once,
  and a view transition cross-fades;
- on a touch screen controls scale by 1.25, where they scaled by 1.5;
- a Carousel's current slide moves when the finger lifts, and on a phone a Select of seven
  options or fewer opens at its field, on the plate its sheet wore;
- chart marks land from 0.8 of their size with a fade.

### Corners

- **Controls have 6 px corners.** A Button (an icon Button too, which is now a rounded
  square), a ToggleGroup item, a SegmentedTabs tab and its indicator, an Input, a Textarea,
  a Select trigger, the Command field, a Dialog's close button, a sortable list's grip, a
  DataTable's sort button, the dark-mode toggle, a Toast's action button,
  `.glass-capsule`, `.glass-well` and `.input-pill` all read `--radius-control`, now
  `var(--radius-md)`. Before, a Button, a toggle item and a sortable list's grip were a
  stadium (half their height), an Input, a tab, a Select trigger and the Command field
  16 px, a Textarea 16 px, a Toast's action button 10 px, `.glass-well` 6 px, a DataTable's
  sort button 4 px, and the close button a circle. A tab keeps 6 px under a touch pointer
  too, where before it grew to half the touch floor.
- **`--radius-control: var(--radius-stadium)` brings back 11.3's round ends.** Set at a
  root, it gives every Button, icon Button, toggle item and touch Button, and a Dialog's
  close button, half its own height, as 11.3 drew them. Every field is bounded at the pill
  corner (`min(var(--radius-control), var(--radius-pill))`): an Input, a Textarea, a
  NumberField, a Select trigger, the Command's field, `.input-pill`, `.input-bar` and
  `--radius-field` keep 16 px under that line, as in 11.3, rather than taking round ends.
  A control past its rung and a vertical strip are bounded at 12 px, so they keep 11.3's
  12 px under the line rather than turning into capsules. A few parts still differ from 11.3 under it, and MIGRATION.md gives each its own line: a
  Badge stays at 4 px and a menu row at 4 px inside its menu, and `.glass-well`, a
  DataTable's sort button and a Toast's action button take round ends where 11.3 drew 6,
  4 and 10 px. `--radius-control: var(--radius-pill)` instead gives 16 px corners: a full
  pill only on a control 32 px tall or less, a 16 px rounded rectangle on the 40 px Button.
- **Both fields read one name.** A Textarea reads `--radius-control`, as an Input does,
  where it read `--radius-field`. `--radius-field` is set at the root, so a
  `--radius-control` set on one part of a page rounded that part's Inputs and not its
  Textareas; now it reaches both. `--radius-field` is the field corner, the control corner
  bounded at the pill, for a field of your own.
- **A list row stays inside its plate.** A row of a DropdownMenu or a Command
  (`.interactive-item`) and a Select's option read the control corner bounded by their
  plate's corner less the plate's pad, never under the 4 px floor:
  `min(var(--radius-control), max(var(--radius-floor), var(--radius-ctx) - var(--radius-inset)))`.
  In a menu (10 px, a 12 px pad) and in the Command's list that is 4 px, where a row was
  10 px inside a 16 px menu. A Select's list publishes its corner and its 4 px inset, so an
  option draws 6 px by default, 2 px under a 2 px control corner, and 4 px when a theme
  sets the three roles to 4 px. The Command publishes its corner and pad to the relay for
  the same rule.
- **Surfaces have 10 px corners.** A Card (and a Card with `corner="room"`), a Dialog, a
  Sheet, a Popover, a menu, a Select's list, a hint, a Toast, a panel and a media tile read
  `--radius-surface`, `var(--radius)`, through `--radius-card`, `--radius-panel` and
  `--radius-media`. Before, a Card, a Popover, a menu, a Select's list and a Toast were
  16 px, a Dialog, a Sheet and a room Card 24 px, and a panel and a hint 12 px. A room Card
  keeps its wider pad. A box that follows the relay inside a Dialog still lands on the
  4 px floor. An Avatar with `shape="square"` reads `--radius-media` as before, 10 px both
  ways, so a theme's `--radius-surface` now reaches it. A one-line hint is about 37 px
  tall, so a `--radius-surface` over 18 px gives it round ends.
- **Marks have 4 px corners.** A Badge (a stadium before), the keycap `.kbd`, a checkbox's
  box (6 px before), the Metric's loading bar and the Slider's readout (a stadium before)
  read `--radius-mark`, `var(--radius-sm)`.
- **Round stays round.** The Slider's band, pager dots, the status dot, a switch, a radio,
  an Avatar with `shape="circle"`, scrollbars and a Sheet's grip keep their round ends.
- **The Chip has a fourth shape, `rounded`, and it is the default.** A Chip with no `shape`
  (and `chipVariants()` with none) now has the control corner, 6 px. `shape="pill"` keeps
  `--radius-pill`, 16 px, as before: round ends on a chip up to 32 px tall, 16 px corners on
  a taller one (the default `md` Chip is about 35 px, an interactive one 44 px under a
  touch pointer), and its remove button stays a disc; `shape="icon"` is a rounded square at
  the control corner; `shape="cell"` reads the card's corner. A site that wants 11.3's chip
  back passes `shape="pill"`.
- **A wrapped control's corner is 6 px.** A Button, a toggle item or a strip that wraps
  (`data-shape="bar"`) reads `--radius-bar`, now the control corner bounded at 12 px,
  `min(var(--radius-control), var(--radius-xl))` (12 px before); the vertical strip's
  `--radius-strip` the same. Both names stay until 12.0.0, and `--radius-bar` set at a root
  still reaches a wrapped control.
- **A dock's own corners and seats do not change, with two exceptions that follow the
  card.** A pill dock's scrolled edge cuts to `--radius-card`, and a dock with
  `shape="rounded"` rests at `--radius-card`, so both draw 10 px where they drew 16. The
  dock redesign takes the rest.
- **Two new tokens.** `--radius-mark` (4 px) and `--radius-surface` (10 px) join
  `--radius-control` (6 px). A theme sets these three and reaches every corner except a
  value named for the round shape. The token manifest lists all three.
- **A Card publishes its own corner.** Every Card now sets `--radius-ctx` to its corner and
  `--radius-inset` to its padding, as a Dialog and a Sheet do. Inside a Card, anything that
  reads `--radius-ctx` now reads that Card's corner rather than the Dialog's round it, and a
  box that takes the concentric corner (`--radius-ctx` less `--radius-inset`) draws the
  Card's corner less its padding. Card's README has the recipe for a ruled Card.
- **A room Card has the room's padding.** `corner="room"` pads the Card at the room's step,
  20 px on a wide screen and 12 px on a narrow one (12 px and 8 px at `size="sm"`), and draws
  the surface corner as every Card does. In 11.3.0 a room Card kept a plain Card's padding.

### Glass

- **One outer shadow per surface.** The quiet, resting and floating glass tiers draw their
  rim and one shadow: the under-shadow layer under each is gone. A Card's cast is its rim
  and `--card-cast-rung`, which now reads `--shadow-card`, now
  `var(--glass-shadow-resting)` (the rim, an under-shadow, `--card-cast-rung` and
  `--shadow-md` before). A rule that re-points `--card-cast-rung` on one Card, such as the
  focus lift 11.2.1 gave as an example, lifts that Card to the shadow it names, still one
  layer. `--glass-shadow-floating` and `--glass-shadow-overlay` drop their 0.5 px ring. The
  Select's list drops its cartoon stamp. To set Cards flat, `--shadow-card: 0 0 #0000`; to
  flatten a tier, set its `--glass-shadow-<tier>` the same way.
- **`.glass-card` rests at the resting tier's shadow and holds it on focus.** It reads
  `--shadow-card` too, so it rests at `0 4px 20px` at 12 % (`0 4px 16px` at 8 % before).
  When something inside it takes keyboard focus its border still takes the floating rung
  and its shadow stays where it is.
- **Controls inside a Popover or a GlassDock draw no plate of their own.** A SegmentedTabs
  track, a ToggleGroup item, an Input or Textarea and a Select trigger seated there draw no
  fill, rim, recess or backdrop: the Popover or the dock is the one plate. A seated field
  and a seated Select trigger draw one edge in the perimeter ink; a selected tab draws a
  1 px edge in it; a selected toggle item keeps its fill and its edge. A seat carries the
  perimeter rung, `--ink-perimeter`, at 0.55 where the page carries 0.48, so every edge in
  it that reads the rung, a checkbox's, a radio's and a switch's too, holds 3:1 against the
  plate in light and dark. Put `data-seats` on a plate of your own to seat glass controls
  in it the same way.
- **`data-glass="opaque"` on `<html>` turns the glass off.** Every glass surface draws as it
  does under the system's Reduce Transparency setting (opaque plates, the same rims), and
  no glass surface outside a dock keeps a backdrop filter at rest: the deep rung (a primary
  Button, a `deep` Card or Surface) and a `surface="veil"` Card included, where Reduce
  Transparency leaves them a zero-radius blur. Two filters are left, as Reduce Transparency
  leaves them: a Toast that dissolves as it leaves runs a zero-radius blur until it is
  gone, and the `::backdrop` of a `<dialog class="glass-top-layer">` keeps its blur (no
  glass part uses that class). The page's own background does not change. A page that sets
  or clears the attribute while it is shown sees every surface ease over 200 ms (150 ms
  under Reduce Motion) rather than in one frame. The level and the grain tween at the root,
  so each plate firms or clears, its edge changes and its blur thins to nothing or comes
  back, a surface of your own that reads glass's plate or blur tokens included; a blur
  leaves the page only once the level has reached 0. A modal Dialog's frost and a
  strong-scrim Sheet's edge halo fade out and then leave the page, a Dialog's frost from
  where it stands when the Dialog is opening or closing. Three small steps remain: cleared
  while a strong-scrim Sheet is open, the halo comes back in one frame; cleared while a modal
  Dialog opens or closes, its frost comes back in one frame at the dim's opacity of that
  moment and then follows the dim; and a Select or menu open as a phone-width sheet, whose
  plate is already three quarters of the way to solid, takes the last quarter in the flip's
  frame. glass sets `transition` on `<html>` for
  the root's tween, at zero weight, so a `transition` of your own on `<html>` replaces it;
  list `--glass-level` and `--glass-grain-opacity` in yours to keep the ease. On any element
  but `<html>` the attribute does nothing. A GlassDock is left to the dock redesign.
- **`--border` and `--input` are documented as hairlines**, about 1.9:1 on the page and
  never a control's only edge; a control's edge is the perimeter ink, 3:1 on the page.

### Hints

- **A hint gives way to the pointer.** A hint no longer takes the pointer, so a hover or a
  press where it lies lands on what is under it: a chart's mark, a slider's thumb, the next
  control. It stays open while the pointer is over its trigger or its box, and closes once
  the pointer is on neither. Two hints still take the pointer and carry `data-hoverable`:
  one whose text reaches its height limit, so a wheel scrolls to its end, and one that lies
  over another hint's trigger (a two-row toolbar, a column of icon buttons), so moving onto
  it keeps it open instead of opening the one beneath. Such a hint also owns the gap
  between it and its trigger, so a pointer crossing the gap never lands on a trigger the
  gap leaves showing. This is judged each time the hint is placed, so a hint that moves
  while open (`update-position-strategy="always"`) is judged where it is, and a hint inside
  a shadow root is judged against the triggers in that root and in the page. A hint that
  holds a link or a button for the pointer to reach belongs in a Popover.
- **The first hint opens after 300 ms**, where it waited 700. `TooltipProvider`'s
  `delayDuration` defaults to 300; `skipDelayDuration` stays 300, so moving along a row of
  triggers shows each hint at once. A site that sets its own delay keeps it. PagerDots'
  named dots take the same 300 ms.
- **A hint fades in over 120 ms and out over 100 ms**, where it took 200 ms in and about
  120 out. It still only fades: no scale, no travel. Both are fixed clocks:
  `--motion-tempo` no longer stretches the fade out, as it already left the fade in alone.
- **Hint text is never under 14 px.** `--tooltip-text` is `max(0.875rem,
  var(--type-caption))`, so on a fine pointer at 1024 px a hint reads at 14 px where the
  caption rung gave 13.5. A site that sets `--tooltip-text` keeps its own.
- **A hint sits 8 px from its trigger**, where it sat 4. `sideOffset` on `TooltipContent`
  still sets it.

### Strips

- **A strip that pans feathers its edges, one end at a time.** Where a SegmentedTabs strip's
  tabs run past it, the end that hides tabs fades over `--fade-scroll-width` (1rem): at the
  start only the far end, midway both, at the end only the start. An end's feather widens
  over 120 ms as that end starts to hide tabs and narrows as it stops, also when the strip
  grows until its tabs fit; a strip that fits draws none, and a strip shown again after
  `display: none` keeps the reading it had, so a strip that fits draws no feather as it
  reappears (a hidden strip no longer carries `data-overflow`). `--fade-scroll-width: 0`
  gives the hard edge back. Where a strip runs right to left, by a `dir` attribute or a CSS
  `direction`, its start is the right, and the feather follows it, also when the direction
  changes while the strip is on screen, a frame after the change. The feather needs
  scroll-driven animation (Chrome 115, Safari 26); elsewhere the edge is hard, as before.
- **A strip's tabs sit in an inner box**, `.segmented-tabs__port`, which holds the
  indicator and the tabs and carries the feather, so the track's fill and rim stay whole at
  both ends. The strip's outer element keeps everything it had: the role, the ARIA, your
  class and attributes, `data-overflow`, `data-shape`, the scroll and its `scrollWidth`. No
  tab moves. A rule that selects a tab or the indicator as a direct child of
  `.segmented-tabs` (`.segmented-tabs > .segmented-tab`) no longer matches; select them as
  descendants.
- **`useStripOverflow` is public, on `@mkbabb/glass-ui/motion-core`.** It is the strip's own
  overflow reading, for a strip or a rail of your own: `overflow` (bind it to
  `data-overflow`), `start` and `end` (whether members are hidden past the inline start and
  end, read by an IntersectionObserver on the first and last member, with no scroll
  listener) and `pan(n)` (bring the member n places on to the start, on the scroller's own
  `scroll-behavior`, in either direction). It reads no animation and draws no feather. The
  tabs README gives the recipe for end buttons: your own glass icon Buttons, out of the tab
  order, shown while their end hides members.
- **`useSelectionGroup`'s documentation says who scrolls.** `select()`, the press and key
  path, brings its item into view. A selection written to the model from outside the group
  moves the indicator and scrolls nothing.

### Scroll reveal

- **`v-latch` reveals a unit both ways.** New on `@mkbabb/glass-ui/motion-core`. A unit with
  `v-latch` comes in as it arrives from either edge and goes out once it is wholly out of
  view, so a page read back up comes in again from the top. It comes in from the foot once
  a quarter of it shows (a quarter of the viewport for a unit taller than the viewport),
  and from the top once it reaches 64 px under your top bar. `v-latch` rises 6 px
  (`--scroll-reveal-rise`) from the edge it comes in by, with a fade, over 120 ms, and
  siblings that come in together follow 40 ms apart, the sixth and later together;
  `v-latch="'fade'"` is a fade alone over 200 ms, for a figure or a large block. The way out
  fades where the unit is. Every move starts from what is on screen: a unit turned mid-way
  goes back from where it is, a unit keeps its own `translate`, and a unit with less than
  6 px in view rises only as far as it can and stay in view. The clocks follow
  `--motion-tempo`. A unit in view at first paint shows at once and does not move. Under
  Reduce Motion, in print and in forced colours no unit is hidden or moved.
- **`useScrollLatch` sets the lines and is the latch without the motion.**
  `useScrollLatch({ inset: 56 })` tells the page's latch that a 56 px bar is stuck at the
  top; `line` (64) is how far under it a unit comes before it comes in from the top;
  `upward: false` sends a unit out only by the foot, so a page read back up finds its units
  in. Each call sets the options it passes, over those another call set, until its
  component unmounts, when the root goes back to what the calls still mounted set: a shell
  can set `inset` once and a page `upward: false`. For a scrolling box,
  `useScrollLatch({ root: boxRef, inset })` in the component that owns the box; the
  `v-latch` units inside it find it. `useScrollLatch().observe(el, ({ state, from, first,
  step, room }) => …)` hands the same flips to a motion of your own, under the root the
  unit belongs to, as `v-latch` finds it; `room` is how far a unit that comes in can move
  toward its edge and still show. A scroll root keeps two IntersectionObservers whatever
  the number of units, no scroll listener runs, and nothing is written while the page
  merely scrolls.
- **A latched unit's state is on the element.** `data-latch="in"` or `"out"`, and
  `data-latch-from="start"` or `"end"` for the edge it came in by or left by, each written
  once a flip. The stylesheet hides `[data-latch="out"]` and takes the pointer from it and
  from every box in it, its `::before` and `::after` included, whatever `pointer-events` a
  normal declaration gives a part inside, in its `components` layer (under screen media,
  with no reduced motion and no forced colours). So the part of a unit still on screen while
  it is out (less than a quarter of it at the foot, or less than 64 px under the bar at the
  top) is not hovered or pressed, and nor is a glass Timeline's mark, a stretched link or a
  button of yours inside it. An element of your own that carries `data-latch="out"` for
  another purpose is hidden there too. Find in page can still highlight a match in that part
  of a hidden unit, where the reader does not see it; a match anywhere else is scrolled to,
  and the unit comes in.
- **A focused control is never hidden.** A control in the part of a unit still on screen
  that takes the keyboard focus brings its unit in where it is, with a fade and no travel.
  A focus that does not scroll (an overlay's returning focus) and reaches a unit wholly out
  of view leaves it out until any of it shows, so it still arrives as the reader sees it. A
  unit that holds the focus stays in however far the page scrolls; once the focus leaves,
  it is read again, so one wholly out of view goes out and arrives with its siblings when
  it comes back. The root hears the focus in the capture phase, so a handler of yours that
  stops `focusin` does not keep a control hidden.
- **A unit you hold stays in.** `v-latch="{ held: pinned }"` (`kind: 'fade'` beside it for
  the fade) and `useScrollLatch().observe(el, listener, { held })` take an optional `held`:
  a boolean, a ref or a getter. While it is true the unit stays in, as a unit that holds the
  focus does, for a figure with a pinned card, an open menu or a drag under way: it is not
  faded or hidden, and it takes the pointer however far the page scrolls. A hold taken
  while the unit is out brings it in once any of it shows, with no travel. When the hold
  turns false the unit is read again, so one wholly out of view goes out then and arrives
  with its siblings when it comes back. The hold writes no attribute and reads no style.
- **A unit you keep visible stays where it is.** Your own `opacity` on a unit, unlayered or
  in `utilities`, and an entrance that holds its opacity (glass's Alert) show it while it is
  out, so the latch neither fades nor moves it: it is on screen already. It still takes no
  pointer while it is out, nor does any part of it, whatever `pointer-events` a normal
  declaration of yours gives them; a unit that must stay live is held. To reveal
  an Alert as it arrives, put `v-latch` on a box around it.
- **An element can carry `v-latch` and a listener of yours.** `useScrollLatch().observe(el,
  …)` on an element that also has `v-latch` (a figure's frame and its marks) tells both,
  each from its own first reading, in either order. A listener that throws is reported as
  an uncaught error, and every other unit on that frame is still told and moved.
- **A latched unit keeps its own transitions.** The motion is a Web Animation of `opacity`
  and `translate` on the unit, not a `transition`, so a Card's hover and a surface's theme
  change run as before on a latched element.
- **Chart marks land from 0.8 of their size with a fade.** `.viz-mark` grew from nothing
  (`scale: 0`); it now lands from 0.8 of its size, about its own centre, as it fades in, on
  the same spring and stagger. Under Reduce Motion it is drawn at rest, as before.
- **`[data-scroll-reveal]`, `.scroll-cascade` and `--scroll-cascade-rise` are unchanged in
  11.4.0.** They leave in 12.0.0, and `v-latch` is the way across.
- **The demo's Scroll page has a Latch variant**, the column's chapters latched to the
  column.

### Motion

- **Springs keep gliding on a busy page in every Safari.** Each `--spring-*` token is now a
  single `cubic-bezier()`. Safari hands that curve to its compositor in every version glass
  supports. A `linear()` curve reached it only from Safari 27.3, and an iOS 26 web view
  never hands it over. Each curve stays within a few percent of its spring, and
  `--spring-panel` keeps its 4 % overshoot. Each `--spring-*-duration` is again the time
  the spring is seen to settle, as it was before 11.1.2: press 120 ms, present 200 ms,
  dock 210 ms, panel 450 ms, bloom 370 ms, world 570 ms. The exit clocks are unchanged,
  and each `-arrival-duration` follows its curve. A glass plate's fill and shadow, a
  field's fill, edge and ring, a sortable list's fills, and a Dialog's plate and close
  button no longer ride the press spring: they fade over 200 ms, where they took 280 ms.
- **Dialogs, sheets, popovers and toasts enter and land still.** So do the route zoom, the
  chart bars and a music staff's notes. Each rode the panel spring and overshot it by about
  4 %. Each now rides `bloom` over 370 ms. A Dialog grown from the control that opened it
  also grows on bloom, at every size, and never draws larger than its own box, where a
  plate under half the window grew 4 % past it. Each leaves on bloom's exit clock, 222 ms
  (it was 250 ms), with the same exit curve. An overlay's fade now runs 300 ms, inside its
  370 ms move. `useSpringMount` rides `bloom` when no row is named (it rode `panel`).
  `--spring-panel` stays for a spatial morph of your own; for an entrance, read
  `--spring-bloom`.
- **The cartoon cast follows its press without passing its rest.** Its travel and spread
  ride the present spring over 200 ms. They rode `--ease-cartoon-punch` before. Glass no
  longer reads `--ease-cartoon-punch` anywhere. It stays declared for your own lines, and
  12.0.0 removes it.
- **A canvas's first appearance is a fade alone.** A Blob, or a field that opts into the
  first-appearance reveal, fades in from transparent over 1.1 s. The brightness and
  saturation lift at the fade's peak is gone, so a field never shows lighter than its own
  colours.
- **`playSpring` plays a settle that carries a speed** (`@mkbabb/glass-ui/motion`). A
  release, or a retarget in the middle of a glide, plays its row's spring as keyframes.
  keyframes.js samples them from where the body is and how fast it moves, and
  `element.animate()` plays them, so the settle stays on the compositor in every Safari. A
  `translate` lands within half a pixel of its rest. `clamp` keeps a control from passing
  its rest. `retarget` keeps the body's speed through the turn. Once a settle has landed,
  or `stop()` has held it, its end is written to the element's own style, whether or not the
  element is shown at that moment (a `v-show` panel, a page `KeepAlive` has put away), and
  the handle reads where it left the body, still, so a later `retarget` sets out from
  there. An element whose own stylesheet transitions the property it settles on rests where
  the settle left it; it does not play the travel again. Under Reduce Motion a move fades
  out where it is, lands hidden and fades back in, 100 ms each way, and an opacity change
  fades over 150 ms. The dip never writes the node's own opacity. Glass now needs
  `@mkbabb/keyframes.js` 6.6.1 or later.
- **Under Reduce Motion glass's fades and colour changes run on 150 ms or less, and a move
  on a spring lands at once.** Every spring clock is 0 s there. The fast, normal, slow and
  panel clocks, and each control's release, run 150 ms. A view transition, glass's own
  route changes included, crosses its two pictures in place over 150 ms, where it swapped in
  one frame. `routeTransition` names no window there, so the tapped card is not carried to
  the page's box and the whole page crosses at once. Glass fades both pictures and adds
  them, so a site that fades one picture itself, such as a new page fading in over the old,
  sees what the two pages share brighten for a moment: leave the fade to glass, or keep
  yours and set the other picture's `animation: none` and both pictures' `mix-blend-mode:
  normal` in your own rule. The dock's grasp lets go on a fade, where it held. Glass no
  longer sets every transition to zero under Reduce Motion. A transition your own
  stylesheet sets keeps its own clock there, in a cascade layer as well, so a move you want
  stopped under Reduce Motion needs a `motion-reduce:` rule of your own. A fade you time on
  a `--spring-*-duration` now lands at once under Reduce Motion; on `--duration-normal` or
  a `--spring-*-exit-duration` it runs. Two parts keep their present reduced form until
  their own changes land: the segmented tabs' indicator moves at once, and the dock keeps
  its own reduced clocks, its sizes easing over 140 ms and a few of its controls' fades
  landing at once.

### Slider

- **A step glides, and a playing slider writes no layout.** The thumb and the fill move by
  `translate` from the value alone, so a value written every frame (a playing scrubber)
  moves no layout box. A key step (an arrow, Page, Home, End) and a press on the track away
  from the end travel to the new value on the present spring, over 200 ms, and come to rest
  without passing it; a drag still lands on the frame it moves. A named slider still
  submits its value through reka's hidden input.
- **A value your page writes into a Slider glides there**, instead of landing on the frame
  it arrives. The slider tells a set from a stream by the time since your page's previous
  write, so there is no prop to set.
  - **A set:** a value written after 400 ms of quiet (a preset, a reset, a typed number, a
    link restored). It travels 200 ms on the present spring, as a key step does, and comes
    to rest at the value without passing it, so a set to an end never runs past the track.
  - **A stream:** values written less than 400 ms apart (a clock, a control linked to
    another under a drag, a device reporting as it moves). Each value glides on a straight
    line over one and a half times the stream's interval, up to 200 ms. The stream's
    interval is the longest of its recent gaps: a longer gap raises it at once, and a
    shorter one brings it an eighth of the way down. So a stream with an uneven or jittery
    beat doesn't leave the thumb waiting between values. A gap of more than three intervals
    is a pause, after which the interval is taken afresh. Values less than 200 ms apart:
    the thumb is still moving when the next value comes, and it trails the stream by about
    one and a half gaps. Values 200 to 400 ms apart: each glides 200 ms, and the thumb rests
    until the next.
  - **A clock that writes every frame** glides each value over a frame and a half and trails
    the clock by a frame and a half on a steady display (25 ms at 60 Hz, 12.5 ms at
    120 Hz), a little more where frames come unevenly. Every frame moves the thumb by the
    clock's own step. One missed frame, or a clock that speeds up, no longer makes the thumb
    hold a frame and then jump. A stall of several frames holds the thumb one frame fewer
    than before and then steps at most about twice the clock's step (three times under
    Reduce Motion), where it stepped three to six times. A clock that jumps (a loop's wrap)
    sweeps across the track over that frame and a half.
  - **When a stream starts while the thumb is still** (after Play, after a pause, after the
    release of a scrub while playing), the thumb sets off on an eased turn and meets the
    stream within 200 ms of its first value. That holds whether the first value came after
    400 ms of quiet (a set) or sooner.
  - **A value written while the thumb is gliding** turns the glide from where the thumb is
    drawn, and the glide ends no sooner than it would have. When the glide in flight has
    longer to run than the new value's own glide, the turn eases out over the time left, so
    the thumb speeds up into the stream instead of jumping at the end. The exception is a
    value written back to where the running glide set out from (a preset, then straight
    back): the browser reverses a transition at the speed it went, so that glide ends
    sooner.
  - **A value written during or after a long task** (a click handler that writes and then
    works, a reset that re-renders a dashboard) starts its glide no more than 1000/60 ms
    before the write (a frame at 60 Hz, two at 120), so it glides from where the thumb was
    rather than landing most of the way there.
  - **A value equal to the one shown** isn't a write, so a page that re-renders a stepped
    clock every frame starts a glide only when the step changes. A change your page makes
    to its own array in place is a write.
  - **Times follow the motion settings.** The 200 ms and 400 ms scale with
    `--motion-tempo`. Under Reduce Motion, or with `motion` `reduced` or `off`, a write
    after 200 ms of quiet is a set on the short 100 ms clock with an ease-out, and a
    stream's glides stop at 100 ms.
  - **A disabled slider glides too**, so one that shows a value something else drives (a
    spring, a clock) follows it smoothly.
  - **The slider's own hand is unchanged.** A drag follows the finger; a grab ends any glide
    a write left running, so the hand's value lands under it.
  - **A site's own unit tests keep passing.** happy-dom and jsdom have no Web Animations,
    and a written value or a key step no longer throws there.
- **A site rule that sets `transition` on `.slider-thumb` or `.slider-range` replaces the
  Slider's list for that part.** The thumb and the fill move by `translate`, and the
  Slider's list carries their travel and glide as `translate var(--slider-step-duration)
  var(--slider-step-curve)`. A rule that leaves that entry out makes the part land on every
  value, key steps and sets included. Add the entry to the rule's list, or drop the rule.
  Entries for `left` or `right` reach nothing in 11.4.0, since the thumb and fill no longer
  move by them.
- **The fill is the accent, and the empty track reads.** The fill's default colour is
  `--accent-color` (the text ink in light, a light warm grey in dark), painted flat, with no
  rim, blur or shadow; `--slider-range-bg` still wins, and `--liquid-fill-tint` no longer
  reaches a slider's fill. The empty track's default ground is the slider's own ink at 50 %
  in light, which holds 3:1 against the page and a cream card, and at 16 % in dark;
  `--glass-slider-track-background` still wins. The track no longer draws the groove's inset
  line at its top edge. A held fill shows the hand by moving its own colour toward mid
  lightness, so the press shows on a dark fill as well as a light one, and its press plate
  fades over 200 ms.
- **Thumbless by default, and `knob`.** A single-value slider draws no knob: the fill's round
  end is the grip, one disc of the band at the minimum. A range keeps a knob at each end.
  New `knob` prop: `knob` draws a knob on a single value, and `:knob="false"` removes a
  range's. The knob is `.slider-knob`, a child of the thumb that takes no pointer, painted in
  the page's colour (`--background`) so it reads on the accent fill; `--slider-thumb-bg`
  recolours it. The thumb element itself paints nothing on a slider with a fill; the
  spectrum keeps its ring.
- **The expanded view, on by default.** New `expand` prop, default `true`. While a slider is
  in use (a press, Tab, or a mouse resting on it for 120 ms), its track and ends float above
  the page in the top layer, over the slider's own content box, and its ground grows out of
  the band round the fill: 4 px for a resting mouse, 8 px on a press or Tab
  (`--slider-expand-outset`, at most two thirds of the band), over 200 ms both ways. It takes
  no layout space and adds nothing to a scroller's width. While the slider is inside a
  scroll panel or a clipping group, its growth (and the readout above it) reaches past the
  panel's edge; as the slider leaves the panel that reach closes, so a slider scrolled out
  of its panel, focused or not, is cut by the panel as before. An ancestor with `display:
  contents` or `display: inline` clips nothing. The floating track sits on the slider where
  the page draws it, inside a dialog, a popover or a dock as anywhere else. Where the
  browser anchors to the slider as drawn (Chromium 144 and later, Safari 26 and later), the
  track is anchored to it, so it stays on the slider through a scroll, a layout shift above
  it, and a dock or a sheet that slides. Where the browser's anchor leaves out a parent's
  transform (Firefox, and Chromium and Edge 125 to 143), the track is anchored while no
  parent is transformed and placed by script under one; browsers without anchoring place it
  by script. A track placed by script can trail a fast scroll by a frame or two. Floating,
  the slider keeps its group's opacity, filters and masks, so a dimmed, fading or feathered
  group (a scroll panel's fading edge) dims, fades or feathers it as before; a slider inside
  a blended group, or a turned or skewed one, stays in the page, and its ground does not
  grow there. The floating track takes no press over the slider's own box: the page answers
  there, so a bar, a toast or a panel over the slider keeps its presses, and a press that
  reaches the slider takes its knob where it is, as before. While in use the grown ground
  past the slider takes the press and the drag out to its edge, so a press up to 8 px past
  an end steers the value, unless something of the page lies over the slider beside it;
  once use ends it takes nothing, and the controls beside it can be pressed while it folds.
  A site's colour ground grows in its colour; an image ground (a ramp, a checker) stays under
  its values and the grown margin round it is clear. Every knob grows on a press; under Tab
  only the focused end's knob grows, and a range's focused end keeps its ring, outside the
  grown knob. The track's focus ring stands at the grown edge, so it never moves. Under
  Reduce Motion the ground fades in at its full size and nothing grows, and its ring follows
  the slider's size while in use. A slider whose press runs more than two motions carries
  `data-motion-count`. A slider that a `KeepAlive` puts away while in use lands at once, and
  floats again on its next use. `:expand="false"` keeps a slider at its resting size. The
  floating element is `.slider-body` (`popover="manual"`), and its grown ground is
  `.slider-shell`. Because the floating track takes no pointer, a test that hovers or clicks
  a slider's thumb by its role (Playwright's `getByRole("slider")`) now waits on the
  slider's own box; press by coordinates. `LabeledSlider` takes `expand` and `knob` too,
  with the Slider's defaults.
- **The value said while held.** With `valueText`, a held or Tab-focused slider (with
  `expand` on) shows its value in a small capsule above the end being changed. Where the
  capsule fits the slider it rides the end inside the slider's own box, so at either end of
  the travel it stops at the band's end. A capsule wider than its slider stands centred on
  the slider and is held inside the slider's row, the nearest box round the slider with
  room for the capsule on the screen, so a slider in a narrow card lends its capsule the row
  of cards. Either way it stays whole on the screen: where the screen's edge cuts the
  slider, the capsule stops at that edge, even where that leaves it beside the end it names
  rather than above it, and a card round the slider that clips its overflow does not cut
  it. It fades in from 0.9 and fades out at its size; under Reduce Motion it fades only. It
  is hidden from screen readers, which already hear the same text from the end.
- **No lens.** A held slider no longer raises the magnifying lens or frosts the page round
  it, with or without `loupe`; the expanded view is the held view. `loupe` does nothing and
  is marked deprecated; the name goes in 12.0.0. The slider no longer sets an inline
  `z-index` while held.
- **Reduce Motion: nothing in one frame.** Under Reduce Motion, from the system or from
  `motion="reduced"` or `"off"`, a key step glides over 100 ms on an ease-out with no spring,
  the press shows by its colour fading over 100 ms, and a site's change of fill colour, the
  ink and the spectrum's ring fade on the same 100 ms clock. Before, each landed in one
  frame. A drag still lands with the hand.

### Overlays and Dialogs

- **A popover, a hover card, a menu and a Select leave by their fade where they are.** A
  popover or a hover card no longer slides 8 px toward its side as it closes, and a menu or
  a Select no longer shrinks back into its button: its whole plate stays uncovered as it
  fades. (A tooltip had no slide to drop, unless a site set `--enter-tooltip-slide`.) A
  Select that opened as a sheet on a phone still leaves the way it came, down past the foot
  of the screen. Under Reduce Motion nothing changes: every surface already faded in place
  there.
- **A menu grows from its button's height, never from nothing.** A dropdown menu or a
  Select shows its first row on its first frame and grows from there, and a context menu
  grows from a row-high strip at the pointer.
- **A Dialog leaves by its fade where it stands.** It no longer shrinks as it closes, and a
  Dialog opened with `origin` no longer travels back to its opener: it grows from the opener
  as before and fades out in place. A Dialog closed while it is still growing fades from
  where it stands, and one opened again while it fades comes back from there and settles
  without a second bounce.
- **One blur under a modal Dialog, under the whole plate.** The focus veil's frost now sits
  on the plate: full under all of it wherever it is seated (a tall form, the command palette
  at its fixed top), easing off over 7rem around it, where before it was a fixed 26rem square
  at the screen's centre and the edges of a wide, tall or top-seated plate fell outside it.
  The frost's seat is read again when the window resizes, so a plate that moves without
  resizing keeps its frost. The plate is a tint over that frost, so a page pays for one live
  backdrop blur per modal, not two. The veil comes in and leaves with the dim, on the same
  clock, where before it waited 100 ms to start and, in Chromium, blurred nothing until the
  dim had landed. The frost lies over the dim, as before, and over anything a page raises to
  the dim's own layer (`z-50`); something a page raises above the dim (`z-index` 51 to 139)
  was frosted under the plate only by the plate's own blur, so it now shows through the
  tint. A Dialog that is not modal keeps its own blur, and so does one grown from its
  `origin`, which crosses the page outside the veil on its way in. The plate carries
  `data-motion-count`: 3 on a modal Dialog (its plate, its dim and its veil), 1 on one that
  is not modal.
- **The ✕ on a Dialog and a Sheet follows the glyph token.** The close glyph reads
  `--ui-glyph`, the size a Button's icons read: 16 px at a 16 px root with a mouse, and
  20 px on a touch screen at the default scale. It was 1rem before, whatever the pointer.
- **An ExpandableContainer's fullscreen chrome sits inside its panel.** The
  `#fullscreen-chrome` slot and the default collapse button render inside
  `[data-part="panel"]`, ahead of the content, so a plate painted on the panel holds a head
  row and the figure together. Anything in the slot other than a positioned
  `data-part="trigger"` makes the expanded panel a column: a head row keeps its own height,
  content sized to the panel (`block-size: 100%`) takes the rest, its foot at the screen's
  foot, and the panel's direct children become the column's items, so one with no width of
  its own spans the panel and their margins no longer collapse. A site's own close button in
  the slot, untagged, does the same. With the default button, or a site's own
  `data-part="trigger"`, the panel stays a block and lays out as before. The chrome fades in
  and out with the panel instead of appearing and going at once, and the default collapse
  button stays above the figure's own raised tools.

### Carousel, Select, ToggleGroup and touch

- **A Carousel turns to the slide the finger lifts over.** While a finger drags the slides,
  the current slide (the dots, the caption, `v-model:active` and `change`) no longer moves as
  the drag passes the middle of a slide. It moves when the finger that came down on the
  slides lifts, to the slide under it. A flick that carries on after the lift, a trackpad
  and a mouse wheel still move it as the slides pass the middle of one. A second finger
  elsewhere on the screen does not hide that lift, and it counts even when the page has
  swapped out the element the finger came down on, inside a component's open shadow root as
  well, or when a slide stops the lift at its own element. A lift inside a closed shadow
  root on an element the component has swapped out is read at the next touch on the
  slides. A flick turned back at the lift shows the slide under the finger for about 25 to
  40 ms, then the slide the flick carries back to. `<DeckStage register="snap">` runs on the
  same strip and turns the same way.
- **A Carousel says when its slides are moving.** `CarouselItem`'s slot passes `moving`
  beside `index` and `active`, `useCarousel()` returns it, and so does `useDeckSnap()`. It is
  true from the first scroll of a swipe, a flick, a trackpad gesture or a press, and false
  once the slides rest: their `scrollend`, or 150 ms with no scroll. A finger held still on
  the slides for 150 ms counts as rest too, so a slide that starts its figure on
  `active && !moving` starts it under a finger that holds the strip between two slides.
  Under Reduce Motion a press raises it at once as well, and it falls once the new slide is
  in place and rests, so the slide pressed for starts its figure once, a press made while
  the last one settles included. `CarouselContext` gains the field, so a page that builds
  the context object itself adds it.

  ```vue
  <CarouselItem :index="i" v-slot="{ active, moving }">
      <Figure :running="active && !moving" />
  </CarouselItem>
  ```

- **Under Reduce Motion a Carousel press fades instead of cutting.** A press (Next,
  Previous, a dot) fades the slides out over 100 ms where they are, puts the new slide in
  place while they are hidden, and fades them back in over 100 ms. Nothing slides. A press
  made while the slides still settle waits for them to rest, as since 11.1.2, and then
  fades. A second press during the fade-out changes where it lands; a press back to the
  slide on show turns the fade round from where it is; a finger on the slides, or a new
  trackpad gesture, during the fade-out cancels the press and the slides fade back in where
  they are. For those 200 ms the strip is a stacking context, and in Chromium a backdrop
  root, so a `backdrop-filter` inside a slide samples the strip until the fade ends.
  `<DeckStage register="snap">` fades the same way.
- **A short Select opens at its field on a phone.** Below 30rem a Select of seven options or
  fewer opens beside its trigger, as it does on a wide screen; a longer list still rises as
  a sheet. The options are counted as the list opens, and the list closes in the form it
  opened in. The short list keeps the firm plate the sheet wears, not the lighter plate of a
  wide screen's list, so its rows read 4.5:1 or more over a busy page in light and in dark.
  Under Reduce Transparency, or with `data-glass="opaque"` on the root, it is solid with no
  backdrop filter, as the sheet is.
- **A Select's group label is never under 14 px.** `SelectLabel` reads
  `max(14px, var(--dropdown-text-secondary))`. In a mouse window from 768 px to about
  1,250 px wide the secondary rung reads 13 to 14 px, and a list's group name now reads 14 px
  there; in a wider window, on a touch screen and in a narrower window it reads as before. A
  rule of your own that floors this label alone can go. A Command group's heading, a menu's
  label and a keyboard shortcut read the same rung and are not floored, so a rule of yours
  that floors them still does its work.
- **A ToggleGroup can wait for Enter.** `activation="manual"` on a `type="single"`
  ToggleGroup moves focus on an arrow key without choosing; Enter or Space chooses. The
  default stays `"automatic"`, where an arrow chooses the item it reaches. A `multiple`
  group was manual already and still is.
- **Touch screens scale controls by 1.25.** `--ui-coarse-scale` now defaults to 1.25, not
  1.5. Under a coarse pointer what glass sizes by the comfort scale grows by a quarter
  rather than a half: a 16 px glyph draws 20 px, not 24, and a medium Button's side padding
  is 21 px, not 26. The 44 px touch floor still holds every control, so a Button stays
  44 px tall. The type's touch floors and the dock are unchanged. A site that sets
  `--ui-coarse-scale` keeps its own value; `--ui-coarse-scale: 1.5` on `:root` keeps the old
  size. The scale is read on `:root` only.

### FourierField

- **FourierField computes through `@mkbabb/fourier`.** Glass now depends on
  `@mkbabb/fourier` ^0.2.0, the Fourier series package fourier.babb.dev runs on, and keeps it
  external in its build. The field's mint bounds each figure with the package's evaluator.
  Its props, events and paint are unchanged: every generated figure and every figure in
  `FOURIER_FIGURES` mints the same terms and the same fit as before, to the bit, and a
  `spectrum` that lists two terms at one index still fits the curve the field draws. A page
  that mounts the field bundles the package's evaluator where glass's used to be, about
  0.4 KB more gzipped. The `./fourier-math` subpath and the barrel's maths names
  (`dftFromPoints`, `partialSumAt`, `positionsAt`, `comp`, `BasisComponent` and the
  generators) are unchanged.

### The boot

- **A page that draws the aurora's still ground at boot loads about 44 KB more script
  there.** keyframes.js 6.6.1 pins value.js 4.3.0, whose colour conversions share a module
  with its CSS colour reader, and the still ground converts a colour at boot.
- **A page that mounts a hint at boot loads about 1.2 KB more script**, the hint's reading
  of where it stands against the triggers round it, which decides whether it takes the
  pointer.

## 11.3.1 — 2026-12-16

A patch on 11.3.0. Nothing is removed or renamed.

These defaults change how a page looks without you doing anything, and each has its own
entry below:

- the selected segment of `SegmentedTabs` draws a darker edge where it drew a lit rim;
- a `DataTable`'s header row and its card labels draw a darker muted ink, on desktop
  tables as well as phone cards;
- a field's placeholder draws the muted ink made for the field's fill;
- in light, the error red is darker, as text and as a fill;
- a destructive `Button` in a glass emphasis draws its words in your page's ink in light,
  and in a lighter red in dark;
- in light, a glass Dialog draws its error red darker still, over a red you set.

### Colour and contrast

- **The selected segment shows without colour.** The selected pill of a `SegmentedTabs`
  stood off its track by its fill alone, 1.0:1 to 1.6:1. Its 1 px rim, a light top line
  and a shaded bottom one, is now one edge drawn from `--foreground`: at the 3:1 rung a
  checkbox's edge uses in dark, and a darker share in light, where a glass Dialog's plate
  is darker than the page. It stands at 3.3:1 or more against the track in light and
  4.0:1 or more in dark, on the page, a card and a glass Dialog. The pill keeps its size,
  its label and its motion. The underline variant is unchanged.
- **Table headers and card labels are darker.** A `DataTable`'s header cells and the field
  labels on its phone cards draw the strong muted ink, where they drew the muted ink. The
  header read 4.27:1 on glass's own page and a card's labels 4.03:1 on a tinted page; they
  now read 6.48:1 and 5.43:1 there. The header row is the desktop table's as well, so
  desktop table headers darken slightly too. A column's `headerClass` still sets its
  header's colour, and a stylesheet rule of yours on the header cells still wins, so a
  header you colour yourself keeps your colour.
- **Placeholders read on the field's fill.** The placeholder of `Input`, `Textarea` and
  `NumberField` draws `--on-glass-muted`, the muted ink made for the field's fill, where
  it drew the muted ink of the surface around the field. It reads 5.6:1 in light and
  6.0:1 in dark, resting, hovered and focused, where it read as low as 4.35:1. If you set
  `--on-glass-muted`, your placeholders now draw it. A `Command` whose input is a field (a
  `Command` outside a `CommandDialog`) sits on a see-through fill, so its placeholder
  draws the strong muted ink of the surface under it: 4.2:1 becomes 6.4:1 on the light
  page. A `CommandDialog`'s input is unchanged.
- **The error red is darker in light.** `--destructive` in light is
  `oklch(0.48 0.19 27.5)`, the same hue a step darker than `hsl(0 72% 50%)`. A field's
  error line read 3.6:1 on a glass card and 3.3:1 in a popover; it now reads 4.6:1 or more
  on the page, a card and a popover, on glass's paper and on a warm cream one. Everything
  glass draws in the red darkens with it: the destructive `Badge`'s fill, whose cream
  label goes from 4.7:1 to 6.9:1; the glyph of a destructive `Alert`; the tint, rim and
  glyph of a destructive `Toast`; the plate and edge of a destructive `Button`; and the
  red words of a quiet or text `Button`. The dark red is unchanged. If you set
  `--destructive` yourself, this entry does not reach you.
- **A destructive glass Button's words are legible on its plate.** A destructive
  `Button` in the secondary (the default) or primary emphasis drew its words in the red
  over a plate tinted with the same red: 1.4:1 to 3.3:1 in light and as low as 3.6:1 in
  dark once hovered. Its words now draw your page's ink in light, and in dark the red 30%
  of the way to that ink, the colour a quiet destructive `Button` already draws while
  hovered. Under Reduce Motion a press steps the plate rather than squishing the Button,
  and the words held down step with it: in light your page's ink 45% of the way to black,
  in dark the red 60% of the way to your ink. They read 4.6:1 or more in light and 4.5:1
  or more in dark, at rest, hovered and held down, on the page, a card and a glass Dialog,
  at glass's own veil; a deeper `--glass-veil-base` darkens the plate under them. The
  plate and its edge keep the red. The quiet, text and chromeless emphases are unchanged.
- **A light glass Dialog seats its own error red.** The light glass Dialog's plate sits
  over the scrim, so it is darker than the page, and it already seats a deeper muted ink.
  It now seats the error red beside it, `oklch(0.36 0.13 27.5)`, so an error line in a
  light Dialog reads 5.4:1 or more, where it read 2.3:1. The firm plate a Select or a dock
  menu takes at phone width does the same. The red is set on the Dialog itself, so it also
  stands over a `--destructive` you set on your root; to keep yours there, set it on
  `[data-slot="dialog-content"]` as well.

### Dock

- **Playwright 1.61's WebKit crashes a page whose dock edge mixes two mixes.** The dock's
  edge mixes its open colour (`--dock-plate-expanded-border`, or `--glass-border-dock`)
  into its folded colour (`--dock-plate-collapsed-border`, or `--glass-border-floating`)
  as it folds. In the WebKit build that Playwright 1.61.0 and 1.61.1 install (build 2311),
  the page crashes when both colours hold a `color-mix()` or `currentcolor`, on load or at
  a theme turn that makes them so. A colour holds one when it is one, or when it is a
  relative colour, a registered `<color>` or a `light-dark()` made from one: so
  `rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds
  one only in a scheme whose arm does, so the crash comes on load in that scheme or at the
  turn to it. A `light-dark()` of plain colours holds neither. Glass writes its two rings
  as relative colours of the root's `--foreground`, so a root `--foreground` that holds a
  `color-mix()`, as a mix or a `light-dark()` of mixes does, makes both rings hold one,
  and a live dock's page crashes there with neither knob set. Chromium and the WebKit
  builds of Playwright 1.60 and of 1.62 to 1.66 draw these pages. Safari has not been
  tried, and 11.0.2's note that Safari was never affected was not read in Safari either.
  The edge is unchanged: in that build a registered colour that holds your mix crashes the
  page as well, so glass cannot settle the mix first. If your tests run on Playwright
  1.61, move them to 1.62 or later, or keep your root's `--foreground` free of a mix and
  at most one of the four colours holding a mix or `currentcolor`. The dock's README names
  the colours the edge mixes in each state.

## 11.3.0 — 2026-12-09

A minor on 11.2.2: TextMark and the depth sheet, new props, slots, events, tokens,
attributes and subpaths, the search engine's ranking, and surfaces that take a change over
frames. Nothing is removed or renamed.

These defaults change how a page looks or answers without you doing anything, and each
has its own entry below:

- `Command` ranks its rows as you type, where it kept them in the order you wrote them
  (`ignore-filter` keeps your order);
- the dock's search and `Command` take a match only from a word's start or a run of
  letters, and no longer from letters scattered through the middle of words;
- Aurora, Blob, FourierField and Constellation take a change of their props over frames,
  where they drew it whole on the next frame, and Constellation reads every prop live,
  where it read most of them once, at mount;
- a site's development build shows glass's development warnings, which no build showed
  before, and a MusicStaff given a `clef` in loading mode throws there; a production
  build drops them;
- in a shadow root that adopts glass's sheet, a Dialog's and a Sheet's fade under Reduce
  Motion, a reveal's leave, and focus in menus, popovers, Tabs, the Slider and PagerDots
  work as they do on the page.

### Search and Command

- **Search ranks what you meant first.** The engine behind the dock's search and
  `Command` now takes a match only when it holds on to something: its first letter starts
  a word, or its letters are one run. Letters scattered from the middle of words no longer
  match, a word typed from its start outranks the same letters gathered from across a
  title ("wcpss" still finds "Wake County Public School System"), and a whole word
  outranks a word it begins ("wake" puts "Wake County" before "Wakefield"). Each word of a
  query finds its own best field, so a query can name a title and a kind at once. From
  five letters on, one wrong letter is forgiven at half the score. The results
  `useDockSearch` hands back gain `textIndices` and `typeIndices`, the matched positions in
  the text and the kind; `matchIndices` stays the label's. The dock's ghost completion
  also completes a word inside the top title ("ing" offers "ress" in "The Ingress"), and
  never a word the query already holds. `fuzzyMatch(pattern, text)`, the matcher for one
  word, is exported from `/command` and the package root.

- **`Command` filters and ranks its own rows.** Typing in `CommandInput` ranks the rows
  with the same matcher, ties in the order the host wrote them. A row is matched on the
  text it draws, with its `CommandShortcut` left out, so "⌘K" is neither found nor marked,
  and with a space where its text passes from one element into the next, so a number and a
  name in two spans are two words; `text-value` is needed only where a row should be found
  by other words than it draws. Rows that do not match hide and the arrow keys pass them; a
  group with no match hides; `CommandEmpty` shows when nothing matches. The arrow keys,
  Home and End walk the matches by rank within each group. The matched letters are marked
  where they are drawn, through the CSS Custom Highlight API
  (`::highlight(glass-command-match)`), so a row's markup is never rewritten. When the
  query changes, a row that stays glides to its new place, and a row or the empty row that
  arrives or leaves fades. A list that shrinks keeps its height until what leaves has
  faded, then eases to the new one, so no fade is cut by its edge. Under Reduce Motion
  nothing travels: a row whose place changes fades out where it was and in where it lands,
  and a list takes its new height once what leaves has faded.
  A palette that left filtering to `Command` kept its rows in the order it wrote them; its
  matches now rank. A host that wants its own order, or filters for itself, passes
  `ignore-filter` to `Command`, keeps every row as it wrote it and filters them itself.

- **`CommandDialog` sends `leave-finished`** once its dialog's exit has painted its last
  frame, once per close. `LeaveFinishedDetail` and `LeaveKind`, the types of the DOM
  `leave-finished` event every overlay dispatches, are exported from the package root.

### Dialog, Sheet and Tooltip

- **A modal's scrim takes a weight.** `scrim` on `DialogContent`, `SheetContent` and
  `CommandDialog` is `"subtle"` (40 %), `"default"` (50 %, as before) or `"strong"`
  (80 %). In light, the strong scrim firms a glass Dialog's or Sheet's plate, as a request
  for more contrast does, so its words and muted lines keep the text contrast floor. A
  weight changed on an open modal cross-fades the scrim, and the plate fades to its new
  level and ink on the same clock, under Reduce Motion too. A modal's content carries its
  weight as `data-scrim`; a non-modal surface has no scrim, and `scrim` changes nothing on
  it. Its type, `DialogScrim`, is on `/dialog` and the package root.

- **A title for screen readers only.** `ariaLabel` on `DialogContent` and `SheetContent`
  renders a title only a screen reader reads, and labels the surface by it, for a surface
  that shows no `DialogTitle`. Given beside a `DialogTitle`, a site's development build
  warns.

- **`TooltipContent` takes `collisionPadding`** (default 16, the edge a menu, a select
  and a popover keep), one number or one per side. It also declares **`reference`**, an
  element or a virtual element to place the hint against instead of a trigger, as
  `PopoverContent` does. A `reference` passed before already reached the placement and
  placed the hint the same way; the prop's type and its README line are what is new.

- **A note for a site that flattens glass's floating plates.** Menus, popovers,
  tooltips, hover cards, selects, command palettes, dialogs and sheets sit on the
  floating rung, and read through its blur. Their fill is a thin veil, about a quarter
  opaque. A site that sets `--glass-blur-floating-radius` (or
  `--glass-blur-overlay-radius`) to `0` keeps that veil and loses the blur, so every one
  of those surfaces becomes see-through over the page. Flatten a plate with its fill:
  `surface="opaque"` on `DialogContent` or `SheetContent`, and `data-surface="opaque"`
  on the content of a menu, popover, tooltip or select, which takes the blur to zero and
  lays the solid `--card` ground in one step. A zeroed radius on its own is not a
  supported look.

### In a shadow root

- **Glass in a shadow root reads its clocks and its focus there.** A page that mounts
  glass in an open shadow root and adopts glass's sheet there (each `:root` rule also
  naming `:host`) gets the same motion and focus as on the page:
  - Under Reduce Motion a Dialog and a Sheet fade in and out over about 150 ms, a
    detented Sheet included: opened by a trigger, by their `open` with no trigger, or
    mounted already open, in the dark scheme as in the light. On 11.2.2, a Dialog and a
    Sheet without detents appeared and left at once, and a detented Sheet slid in from its
    edge and back out at full opacity. A reveal from a second trigger lets the shown plate
    leave before it blooms again, where it jumped.
  - A popover opened with no trigger hands focus back to where it was when it closes,
    manual Tabs keep the focused tab as the tab stop when the selection changes, a
    pressed Slider thumb drops its focus ring and a key brings it back, and a PagerDots
    dot that leaves the window hands focus to the current dot. A sub-menu's row is found
    in its own tree.
  - `useSpringMount` takes `within`, a node in the tree the surface is drawn in, where
    its exit clock is read; `DialogContent` and `SheetContent` pass the surface, or before
    it renders the layer it teleports to (reka's `ConfigProvider` `teleportTo`).

### Development warnings

- **Glass's development warnings reach a site's development build.** They read
  `process.env.NODE_ENV`, which your bundler replaces, as it does for Vue's own warnings:
  a development build keeps them and a production build drops them. Before, glass's own
  build removed them, so no site saw them. They are: a `Button` given a `variant` or a
  `size` that no longer exists, a `DialogTitle` drawn beside `ariaLabel`, a single-thumb
  `Slider` with no accessible name, a `Timeline` whose `at` runs backwards, and a `TextMark`
  whose host is not an inline box. A `MusicStaff` given a `clef` in loading mode throws in
  a development build and logs in a production one. A page built with no replacement for
  `process.env.NODE_ENV` throws nothing and is told only of the MusicStaff, as a
  production build is.

### Components and tokens

- **TextMark, an underline and a highlight from the type.** Three classes,
  `mark-underline`, `mark-highlight` and `mark-clear`, in `@mkbabb/glass-ui/styles`, and
  `TextMark` on `@mkbabb/glass-ui/text-mark`, which draws them in. The mark is the
  browser's own text decoration: it stops where the words stop, breaks around
  descenders, wraps line by line, reads from the right in an RTL run, prints, and needs
  no script. `TextMark` lays the ink once along the line, on the `present` spring, when
  any part of the run comes into view; under reduced motion, in print, under forced
  colours and with no script the mark is simply there. Props: `shape` (`underline` or
  `highlight`, which renders `<mark>`), `seat` (`skip`, or `clear` for one unbroken rule
  under the descenders of a phrase like "by program"), `draw`, `retrigger`; event
  `drawn`. Tokens: `--mark-ink` (default `var(--primary)`), `--mark-band`,
  `--mark-weight` (`max(0.07em, 2px)`) and `--mark-offset` (`0.08em`, `0.26em` under
  `mark-clear`). A selected highlight keeps its band and its words. `HandMark` is
  unchanged and is its predecessor: it leaves in 12.0.0 with its strike and ring.

- **Depth: text behind and in front of a figure, and one layer that trails the page.**
  `depth.css`, in `@mkbabb/glass-ui/styles`. A scene (`class="depth"`) is one picture:
  a run of text marked `data-depth="behind"` passes behind the one element marked
  `data-depth="figure"` (a Blob, a picture's frame, a Card, an instrument), and a run
  marked `data-depth="front"` stands on it. Each string is written once, in reading
  order, so it is read and selected once. `data-depth-scene` names one of three
  placements, each sized in the scene's own width so the picture is the same from 360
  to 1920 px: `title` (a heading's runs set to the end edge, the figure at their end,
  `--depth-figure` wide, a fifth of the scene unless set),
  `caption` (a frame at `--depth-aspect`, its caption's plate lapping its lower edge)
  and `stage` (a name behind the instrument, the value on it). `data-depth-lag` on the
  figure, or `data-depth-lag="within"` on the picture inside it, makes that one layer
  trail the page on a scroll timeline: `translate` alone, no script, no listener, and
  never the text. `--depth-lag` (the travel's share of half the viewport; an eighth,
  the route push's own `--route-parallax`) may be lowered on a scene. Under reduced
  motion, and on an engine without view timelines (Safari before 26), the travel stops
  and the picture is the one drawn. A caption over a photograph or a chart rides an
  opaque plate (`surface="opaque"`): a frosted one reads 2.5 to 2.9 to 1 there. The
  attributes mean something only inside a scene: an element outside one that carries
  `data-depth` for its own reasons (a tree's level, say) keeps its box. No component,
  no composable and no default changes; a page that writes no `depth` class sees
  nothing new.

- **`FourierField` says when it cannot paint.** Without WebGPU, or when its renderer
  fails, its host carries `data-unpainted` and it sends `unpainted` with the renderer's
  status, so a page can put a word over the blank stage.

- **A Card can take the room's corner.** `corner="room"` on `Card` gives it the 24 px
  corner a Dialog and a Sheet have (`--radius-3xl`), for a tray or a panel over the page,
  and publishes it on the radius relay (`--radius-ctx`, with its padding as
  `--radius-inset`), so what nests inside follows. The default is `"card"`, 16 px. The
  material stays `tier`'s. Its type, `CardCorner`, is on `/card` and the package root.

- **`--type-card-title`** is the size `CardTitle` reads (√φ above the body, as before).
  Set it on `:root`, or on one Card.

- **`PagerDots` shows a count.** Its `#count` slot (`{ active, count }`) draws inside the
  rail, after the dots, in `--pager-text-ink`, a new token at the text contrast floor. The
  number holds the room of its widest value from the start, so a step that adds a digit
  moves nothing, and a cramped rail shrinks its dots, not the number.

- **New subpaths.** `DotRing` is on `/dot-ring` and the package root; a ring wrapped
  directly in its leave transition draws home as it leaves. `/alert`, `/skeleton` and
  `/accordion` are their components' own doors (each was on the root only).

### Motion and the substrates

- **A scroller's own progress.** `useScrollProgress` (`@mkbabb/glass-ui/motion-core`)
  takes `scroller` in place of `target`: the number is then that element's own scroll, 0
  at its top and 1 at its end (`scrollTop` over `scrollHeight − clientHeight`), and 0
  while it does not overflow. It is read once per scroll frame on the scroller's own
  listener and again when the scroller or a child of it changes size or a child is added
  or removed, so it can feed `ScrollProgressRim` for a column that scrolls inside a
  page. `enabled` attaches it only while true. The viewport form is unchanged.

- **Aurora, Blob and FourierField take a new config over frames.** A prop change, a
  preset or a studio edit used to be drawn whole on the next frame. Now each number in
  the config eases from what the last frame drew toward the new value, 95% there in
  about half a second (120 ms under reduced motion), and a colour's hue turns the short
  way round. A change that makes a different picture fades the surface out, is taken at
  the bottom and fades back in: Aurora's medium, a mode, the octave or layer count, the
  pattern, the source or image, the number of stops or nuclei, and FourierField's
  figure. A Blob satellite past a new `satelliteCount` merges into the body before it
  goes, and one added emerges from it; under reduced motion or at `tempo` 0, where the
  satellites hold still, one fades out where it stands and one added fades in, each in
  120 ms. Each loop draws until the change lands, under reduced motion and while paused
  too, whether the pause came before the change or during it, and when Reduce Motion
  turns on while a pause is easing, then parks. `AuroraInstance`'s `settling` is true
  while a change is easing in, and `data-aurora-settled` waits for it.

- **Constellation takes a change with no remount, and pauses.** Every prop now reaches
  the running field. `warpOnClick`, `wander`, `gravityWell`, `pinned`, `pinnedDrift`,
  `warpAutoRelease` and `freeze` change the field in place, the nodes keeping their
  places, when their value changes: a parent that renders again with equal objects
  changes nothing, so a pinned node's drift runs on and a pin set by `pinNode` stays. New
  `pinnedDrift` numbers ride the drift that is running: a new `durMs` runs the leg on
  from where it stands, at the new pace. A new pin, by `pinned` or `pinNode`, and the pin
  of a field replaced by a new `count` or `seed`, start the drift afresh where the pin
  stands, as a load does: anchored there, resting before the first leg. The node already
  pinned, named again by `pinNode` or by `pinned` (`true` and `0` name the same node), is
  not a new pin, and its leg runs on. A field whose `count` falls to or below the pinned
  index pins no node, as a load with that count does, and pins the node again once the
  count grows past it. On 11.2.2, `pinNode` during a leg threw the new pin onto the old
  pin's leg in one frame, and `pinNode` to the node already pinned moved the drift's
  anchor to where the pin stood and started its rest over. A gravity well turned off
  eases its pull away, and one turned back on during that ease stays. A new `link` or
  `opacityCeiling` eases to its value, 95% there in about a third of a second. A new
  `count` or `seed` replaces the field through a fade: out, replaced, in, about a second
  in all, and a seeded field replaced this way is the one a load with those props shows.
  Under reduced motion each of these is kept and shortened, each way about 150 ms. The
  exposed `pause()` holds the field where it is and `resume()` runs it on from there with
  no jump. A pinned node's drift and the wander's waits run on the field's own time,
  which stands still while the field is held and moves at most one 30 Hz frame a frame,
  so a pinned node also runs its leg on from where it stood after a `freeze` thaws,
  Reduce Motion turns off or a hidden tab comes back, where it jumped along its leg.
  Below 30 frames a second the drift and the waits run slow, as the nodes' own drift
  does. A held field still repaints a change of colour or size, and draws a change of
  these props until it lands, whether the change came before the pause or during it;
  `resume()` does not thaw a `freeze`. Before, these props were read once at mount, so a
  change needed a remount, and the field had no pause. `useCanvas2D`'s `setup` may return
  `settling`: while it returns `true` the loop draws on, under reduced motion and while
  paused, and parks once the change lands.

### Documentation

- **A static dock's edge takes `--glass-border-dock`.** Since 11.2.0, a dock with
  `backdrop-mode="static"` that sets neither `--dock-plate-expanded-border` nor
  `--dock-plate-collapsed-border` draws both ends of its edge in the dock's own hairline,
  `--glass-border-dock`. So your `--glass-border-dock` colours that edge, and your
  `--glass-border-floating` does not. 11.2.0's entry ("A static dock keeps its own
  hairline") left this out, and 11.0.2's said `--glass-border-floating` coloured it. Each
  knob still colours its own end of any dock. A static dock with
  `--dock-plate-expanded-border` alone still draws its folded end in
  `--glass-border-floating`, so set `--dock-plate-collapsed-border` beside it to choose that
  end as well. With neither knob set, `--glass-border-floating` still colours a live dock's
  folded end and the whole edge of a held dock.

- **MIGRATION's 7.0.0 section** now names the aged paper texture's removal, the Button
  variant table (`variant` into `emphasis` and `tone`) and `.btn-interactive`.

- **The demo shows depth.** The front page opens on one title scene, "Glass" behind the
  Blob and "UI" in front of it, the Blob trailing the page as the catalog rises under
  it. A new composition, Depth, holds the three placements with the travel as set, at
  half, and still (the form reduced motion shows, as tall as the travel's form); each
  amount has its own address (`?travel=half`, `?travel=still`), and a switch between
  them cross-fades.

## 11.2.2 — 2026-12-08

A patch on 11.2.1. Nothing is removed or renamed, and the package exports no new name.

These defaults change how a page looks or answers without you doing anything, and each
has its own entry below:

- a dock's run that scrolls rests the seat with `aria-current` in its middle wherever it
  can scroll to centre it, and flush on its end seat at either end, glides there when
  `aria-current` moves and keeps it there when the dock changes size; a mouse or pen button
  held down in the run holds it still until the button lifts;
- an open dock stays open when a press in it starts a view transition, a theme turn say,
  and a press in a dock counts as the pointer resting on it;
- in a dock mounted in a shadow root, focus on a `#capsule` control goes to the folded face
  as the dock folds;
- on a touch screen, the tap area around a dock's compact seat or trigger stands over it
  right to left.

### Dock

- **A dock's run that scrolls rests its current seat in the middle.** Where the run's
  seats outgrow the open dock, the seat with `aria-current` rests centred in the run, with
  the seats on either side showing, wherever the run can scroll to centre it: when the
  dock opens, whenever `aria-current` moves, from a route change, a carousel or the page's
  own code, and when the dock changes size, unless the reader has scrolled the run away
  from it. A key move brings the seat it focuses to the middle, and so does any focus on a
  seat the run cuts, a key's or a script's. A finger on the run, or a mouse or pen button
  held down in it, stops a glide where it is, and the run waits for the lift, so a glide
  no longer carries the pressed seat from under the pointer, and a press on a cut seat
  brings it to the middle once the button lifts. As `aria-current` moves, the seat
  leaving it and the seat taking it still exchange lengths, so the seats between them
  slide as on 11.2.1, and a press on one of those while they slide can still choose
  nothing. A swipe or a wheel stops with the nearest seat in the middle, or flush at an
  end, and a `DockSeparator` is never a rest. The run takes no
  room at its ends: near either end it rests flush on its end seat, whole, with no empty
  plate beside it, as on 11.2.1, and the plate's cut cap at that end is off; a cap is cut
  only where more seats lie beyond. The open seat is at most the run's window less one
  seat pitch, so half a pitch of each neighbour shows on a phone; with less than a pitch
  of seats beside it, it keeps its length. A run with no current seat opens at its start.
  A run whose seats sit in one `DockLayerGroup` takes no limit on its open seat. The run's
  `scroll-padding` is the focus ring's room at each end, where it was half a seat more.
  The run glides on the dock spring and turns mid-glide toward a new seat; with Reduce
  Motion on it eases on the dock's short reduced clock (about 125 ms, at most 150 ms),
  read where the dock's own document or shadow root states it, so a dock mounted in a
  shadow root eases too; where that clock does not resolve, the run moves in one frame and
  the console says why, once. A wheel or a swipe during a glide stops it and travels, and
  the run then settles on the nearest seat. A reopened run centres its current seat again.
  A vertical run centres on its block axis and a right-to-left run the same, and a wheel
  on a right-to-left run is contained at that run's own ends. A run whose seats all fit,
  and a `run="plain"` one, are unchanged.
- **An open dock stays open through a theme turn pressed in it.** On 11.2.1 a press on a
  `DarkModeToggle` in an open dock, on a page that turns its theme in a view transition,
  folded the dock half a second or so later, and a second press met the folded face. The
  transition lays its picture over the page, so the engine takes `:hover` from the dock
  and sends it a leave at the point where the pointer stands, and after a short stay the
  dock folded 0.4 s after that leave. A leave at the pointer's own point, over the dock,
  now starts no wait: the dock stays open until the pointer moves off it, then waits as
  usual. A press in the dock counts as the pointer resting there. The same holds for a
  toggle in the run, for any press whose click starts a view transition (a route change
  in one, say) and for a layer swapped under a still pointer. A page that held the dock
  open with `keepOpen()` through its theme turn can let that hold go.
- **In a shadow root, focus on a capsule control goes to the folded face as the dock
  folds.** In a dock mounted in a shadow root, focus on a `#capsule` control fell to the
  page's body when the dock folded (Escape, `collapse()`, the idle fold), because the dock
  read where focus stood from `document`, which names only the shadow root's host. The
  dock now reads focus through shadow roots wherever it reads it: as it folds, when its
  run picks the seat that holds the tab stop, and when a `DockCrossfade` changes face. A
  page with no shadow root sees no change.
- **On a touch screen, a dock's tap area stands over its control right to left.** The
  44 px tap area around a compact seat or a dock trigger stood its own length to the left
  of the control in a right-to-left dock, and past a scrolling run's last seat it let the
  run scroll on into empty room. It now stands over the control in either direction.

## 11.2.1 — 2026-12-07

A patch on 11.2.0. Nothing is removed or renamed, and the package exports no new name.

These defaults change how a page looks or answers without you doing anything, and each
has its own entry below:

- a folded dock hides its `#capsule`, which buds from the dock's trailing end as it
  opens and merges back as it folds, and a dock with a capsule needs a folded face of
  its own;
- a mouse press between a dock's seats leaves focus where it was, an open dock folds
  when a press goes into a frame on the page, a finger resting on a dock's control holds
  it open, and on a touch screen tab seats, layer tabs and a dock-size theme toggle are
  44px;
- a dock that a hover or focus opened waits half the time it was used, from 0.4 to six
  seconds, before it folds, and Escape folds it from its persistent controls too;
- in a dock with `backdrop-mode="static"` the controls rest on the card, with no second
  veil, and at rest nothing in it samples a backdrop;
- most focus rings are outlines in `--focus-ring-color` at full strength, and they fade
  in and out;
- one Escape closes only the `Select`, `Popover`, menu, `Command` list or `Tooltip` on
  top (a submenu closes with its menu), and marks the key for the page;
- a tooltip stands above a popover, a Dialog and a toast (`--z-tooltip` is 170);
- a glass `Dialog` over a light page is frosted halfway toward the card;
- below 30rem a `Select`'s sheet opens clear of its trigger, names the field it sets, and
  opens without scroll buttons;
- a menu row marked as the current page rests on a half fill, and in a group whose rows
  carry glyphs a check or radio mark sits on the row's trailing side;
- a bottom `Toaster` position sits at the bottom of a phone's screen;
- a `Card` no longer lifts when something inside it takes keyboard focus, and a glass
  surface at level 0 samples no backdrop;
- a `Button`'s press is one uniform shrink from the scale it is drawn at, and a loading
  `Button` opens and closes a slot for its mark;
- a quiet `Button` with `aria-pressed="true"` shows a fill, a disabled `Switch`'s thumb
  and face recede, `Badge`'s `md` size is 28 px tall, a disabled `Button`'s words and a
  `Slider`'s marks are darker in light and lighter in dark, and a destructive quiet or
  text `Button`'s words are darker in light;
- in light a `Chip` rests on the quiet glass with no lift, and a selected `Chip` is lit
  evenly from end to end, less brightly in dark;
- on a touch screen every `Slider` thumb is a 44 px target;
- a dragged `SegmentedTabs` pill follows the hand one to one;
- a scroll chrome paints no shadow at rest, and a bare `SortableHandle` shows a grip;
- a plain view transition runs on `--vt-duration`;
- under reduced motion a Dialog, a sheet, a tooltip, a popover and a menu fade over 150
  ms, and controls, a `Button`'s fill and words, a `Chip`'s selection, an Aurora, an
  `ExpandableContainer`, a deck's turn and a ring on a dock's plate fade where they cut.

### Dock

- **A folded dock hides its capsule, which parts from the dock as it opens.** Folded,
  `GlassDock`'s `#capsule` slot takes no room in the dock, and its seats are hidden and
  out of the tab order and the accessibility tree. On an expand the capsule buds from the
  dock's trailing end: its corners round and its gap opens as the dock grows, and its
  seats come in as it parts. A fold runs the same way back, and a reversal continues from
  where the dock is. With Reduce Motion on, the capsule's seats fade in where they land
  and out where they stood. A popover, menu or tooltip opened from a capsule seat closes
  as the dock folds, as one opened from a run seat does; a browser popover
  (`popovertarget`) on a capsule seat is the page's to hold open or hide. Focus on a
  capsule seat, or inside what it opened, moves to the folded face, and Escape on a
  capsule seat folds the dock and moves focus there. A capsule seat pressed as the dock
  folds keeps its click while it stays under the pointer, as in 11.2.0. While a hover is
  still opening the dock, and with Reduce Motion on while the capsule's seats fade in, a
  press where the pointer rested reaches no capsule seat, so a menu or select in the
  capsule stays shut; with motion on its click is dropped, as a run seat's is. A press
  after the pointer moves reaches the seat under it, and so does a finger's tap on a dock
  a long press opened. The capsule holds any number of seats; where the run and the
  capsule outgrow the open dock, the run gives way and scrolls. A dock with a capsule
  needs a folded face of its own: a `collapsed` face or a persistent seat. The capsule
  alone no longer puts `data-persistent` on the root.

- **A capsule dock keeps its own corners under a site's corner.** A `border-radius` set
  on `.glass-dock` stays on the dock's root. The dock's own plate and the capsule's plate
  take the dock's corner at rest, folded and through the morph, for every shape, so the
  seam end stays round where a 999px host corner made it square. The capsule buds from the
  corner the folded dock shows. Its stylesheet is smaller too: its plate runs the dock's
  own cut-cap keyframes.

- **A mouse press between the seats of a dock's run or a layer's face leaves focus where
  it was.** Before, it focused the run or the layer's face, and a key after it drew a
  ring around the whole run. A press on text the browser edits in the dock still puts the
  caret there. Only a press that can do nothing but move focus is held: a middle press,
  which starts autoscroll on some systems, a press on or inside a draggable element, an
  image or a link, and a press on text a site lets the reader select keep their
  defaults, so a drag or a selection that starts between seats still starts. A press in
  the padding of a capsule or a persistent region still moves focus to the page, as
  before. A keyboard user's focus on the run, where no seat can take it, keeps its ring.

- **An open dock folds when a press goes into a frame on the page** (a map, a video, an
  embed): after a tap on a touch screen, and after a mouse press on a dock that opens on
  press. A frame inside a shadow root counts too.

- **A finger resting on an open dock's control holds the dock open**, as a resting mouse
  does. After the lift the dock behaves as after any tap.

- **On a touch screen, tab seats, layer tabs and a dock-size theme toggle are 44px**, as
  the dock's other controls are. Tab seats were 38px, layer tabs 28px, and the toggle
  outside a dock 40px.

- **`data-reserve` passes presses through only on an element that holds a dock.** A
  page's own `data-reserve` elsewhere keeps its presses.

- **Dock separators have round ends, and a tab seat's icon stands 4px off its word.**

- **A dock no longer waits on `document.fonts.ready` where a ResizeObserver runs**, which
  saves forced layouts in Chromium after web fonts land.

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that
  a hover or a focus opened, it now waits half the time they spent inside since it
  opened, at least 0.4 s and at most six seconds, then folds, where 11.2.0 waited six
  seconds. A pointer that sweeps past folds it about 0.4 s after it leaves; a reader who
  worked in it for 12 seconds or more still finds it waiting six. Coming back within the
  wait cancels it, and the dwell adds up. A pointer resting on the dock holds it open,
  and keyboard focus resting in it, or in a menu or popover it opened, now does too.
  Focus counts as the keyboard's only where Tab, an arrow, Home or End moved it, where
  another key moved it on from focus the keyboard already had, or in a field being typed
  in, until the dock next folds. A click and then Space, Enter or Page Down leaves the
  dock to fold by the wait, and so does the focus a menu, select or popover opened with
  the mouse hands back on a pick or on Escape, unless a key moved focus in it, or typed
  in a field of it, first. One opened from the keyboard hands focus back to the dock,
  which holds it until focus leaves. A menu, select or popover the dock opened keeps it
  open while open; a hint keeps nothing open. Escape and a press outside fold the dock at
  once, Escape now from its persistent controls too, and a dock whose folded face is its
  persistent controls stays folded after Escape, where it opened again. A dock that opens
  on a press, and a dock mounted `"open"` that no pointer or focus has reached, keep the
  six-second window.

- **A mouse click on a layer switcher's tab selects it.** A mouse click on a tab of
  `DockLayerGroup`'s layer switcher selects that tab, where with motion on it selected
  nothing (a finger's tap already did), and the switcher's indicator no longer vanishes
  after such a click or a small nudge.

- **A drag or a double press on a dock selects no text.** A drag or a double press that
  starts on `GlassDock` or on a `SegmentedTabs` strip, its padding included, selects no
  text. A field inside the dock keeps its own selection.

- **A dock menu's submenu at phone width wears the menu's firm plate.** Below 30rem a
  submenu opened from a dock's menu had the floating plate.

- **Under reduced motion a dock never writes its own `style`.** While its fade runs the
  dock carries `data-fading` and its shadow stands down by a rule. A plain `box-shadow`
  you give the dock in its `style` no longer shows twice during the fade, and keeps its
  `!important` after it, as does a seat's own `filter`. A `box-shadow` given there with
  `!important` outranks the rule, so it still paints through the fade beside the dock's
  own, as it did on 11.2.0. One a stylesheet gives the dock stands down for the fade and
  rides the copies, `!important` or not, unless its layer comes before glass's.

- **Under reduced motion a ring on the dock's plate fades with the dock.** An inset
  `box-shadow` you give `.dock-plate` went for the 140 ms of the dock's fade and came
  back in one frame; it now fades out with the old outline and in with the new one.

- **In a static dock the controls rest on the card.** In a dock with
  `backdrop-mode="static"`, a `SegmentedTabs` track, a `Select` trigger and every other
  control's resting fill is the card under the dock's ink, where each painted a second
  veil over the plate, and nothing in the dock samples what is behind it. With a page's
  ink set to the card the wells match the plate; with glass's own ink they read a step
  lighter than it. A hover, a press and a choice still show.

### Menus, Select and Command

- **A menu row marked as the current page rests on half the highlight's fill.** A
  `DropdownMenu` row marked `aria-current="page"` stays distinct from the row under the
  pointer.

- **Pressing the current page's row closes the menu.** Pressing a menu row marked
  `aria-current="page"` (or given `ariaCurrent: "page"` from a render function) closes
  the menu without emitting `select`.

- **The highlighted row shows under forced colours.** The menu row the pointer or
  keyboard is on shows a system-highlight outline. The spectrum `Slider`'s thumb reads
  `--corner-shape-thumb`.

- **A menu's glyphs share one column.** In a group whose rows carry glyphs, a check or
  radio mark moves to the row's trailing side.

- **Below 30rem a `Select`'s sheet opens clear of its trigger.** Under a trigger in the
  upper half of the screen it rises from the foot and stops under the trigger; above a
  trigger in the lower half it opens as a rounded card 16 px in from each side. A list
  opened while its trigger is off screen rises from the foot as before, and now reaches
  16 px from the top of the screen, where it stopped at 32 px. The sheet holds its place
  on the screen while it is open, as the sheet at the foot always has, so a page scrolled
  under it moves the trigger and not the list.

- **Below 30rem a `Select`'s sheet names the field it sets.** It shows the field's name
  and takes it as the list's accessible name.

- **Below 30rem a `Select`'s sheet opens without the scroll buttons at its ends.** It
  scrolls by touch, wheel and keys, and its faded edges show there is more. `cn()` keeps
  its result for each class string it has worked out (up to 1,024 of them), so a list's
  rows and a component's later renders skip the class-conflict walk. Together they hold
  the cost of the sheet's new place: the open stays within a frame of 11.2.0's now that
  the sheet scrolls, and a second open is quicker.

- **`CommandDialog` passes its attributes to the palette inside it.** `ignore-filter`,
  `multiple` and the rest of the combobox options, and `class`, `id`, `style` and ARIA
  attributes, land on the palette's root, where before they were dropped.

- **The `Command` list contains its own scroll.** A wheel or swipe past its end no longer
  scrolls the page.

- **A `Command` that opens with a value chosen shows that row in its list.**

- **`DataTable`'s sort button carries its label in the header cell's alignment,** so a
  `headerClass` that aligns the head moves the label too.

### Dialog, sheets and overlays

- **One Escape closes only the `Select`, `Popover`, menu, `Command` list or `Tooltip` on
  top.** A `Select`, a `Popover` (opened by a click or a hover), a menu, a submenu, a
  `Command` list and a `Tooltip` now mark the key handled before any `window` listener on
  the page hears it, so a page panel that closes on an unhandled Escape stays open, and a
  tooltip over a popover closes alone. An Escape in a submenu closes its menu with it. A
  glass `Dialog` or `Sheet` does not mark its Escape yet, so a page listener under one
  still hears it.

- **A tooltip stands above a popover, a Dialog and a toast.** `--z-tooltip` moves to 170,
  and a site element set on `var(--z-tooltip)` moves with it.

- **A glass `Dialog` over a light page reads.** It is frosted halfway toward the card, so
  its words read 8:1 and its muted line 5.3:1, where they read 3.4:1 and 1.3:1. With more
  contrast requested it firms further, and with reduced transparency or forced colours it
  is opaque. Dark is unchanged.

- **A double click leaves a `dismiss="deliberate"` Dialog open.** An outside press in the
  first half second after the open no longer dismisses it (WebKit took the double click's
  second press as one). Escape and any later outside press dismiss as before.

- **Focus handed back to a tooltip's trigger after a pointer close does not open it.** A
  focus handed back after a pointer or touch close (a dialog's close button, say) no
  longer opens the tooltip. A focus from the keyboard still does.

- **A modal sheet listens to no wheel events.** Its scroll lock already holds the page,
  so a wheel inside the sheet no longer waits on the page's script. A sheet with
  `:modal="false"` keeps the listener that stops a wheel on its head from scrolling the
  page behind it.

- **A context menu or a native drag ends the press it interrupts.** When a mouse or pen
  press on a detented sheet is taken by a context menu or a native drag that the page
  leaves uncancelled, the press ends as its release would, so the sheet no longer follows
  the pointer afterwards with no button held. A finger's long press keeps its drag.

- **A Dialog or a sheet with motion off takes its scrim with it.** With `motion="off"`,
  the scrim stands whole on the first frame and leaves with the plate, where it used to
  fade in over about half a second and fade out for about 200 ms after the Dialog or the
  sheet had gone.

- **An open Dialog or Sheet renders on a server.** The keyboard shortcut registry read
  `window` to add its listeners and threw `ReferenceError: window is not defined` on a
  server, where an open Dialog creates it while it renders. It now adds them to the
  window only where there is one, and an open overlay raises no shortcut barrier on a
  server.

- **A non-modal Dialog or Sheet leaves focus where the person put it.** When one closes
  because focus moved to a field outside it, focus stays on that field instead of going
  back to the trigger as the plate leaves. A close by Escape, by the close button or from
  inside the plate still returns focus to the trigger.

- **A bottom `Toaster` position sits at the bottom on a phone.** Below `sm`,
  `bottom-right`, `bottom-left` and `bottom-center` used to stack at the top of the
  screen. They now sit on the bottom edge at every width; `bottom-center` is full width
  below `sm` as before.

### Focus rings

- **The focus rings drawn as a faint shadow are outlines.** The rings that were drawn as
  a faint shadow (the `Slider`'s track and hue thumb, `SortableList`'s handle,
  `Timeline`'s marks, a selected `DataTable` card, a focused popover, the input bar and
  `DarkModeToggle`) are outlines now, so they show under forced colours and read at full
  strength. A selected `DataTable` card is marked inside its edge, by its border in
  `--focus-ring-color` and a band just inside it, so it still shows the keyboard ring
  when focused. A shadow layer that sat beside the ring stays. `--focus-ring-shadow`,
  `--shadow-focus-ring` and `--dock-ring` are still defined for sites that read them.

- **A `PagerDots` dot's focus ring is round,** where it drew a square around the dot, and
  a `Timeline` mark is round before it is focused, so focus no longer changes its shape.

- **Glass's focus rings are drawn in `--focus-ring-color` at full strength.** Before, most
  mixed the page's ink at 48 % and read about 2.6:1 to 3:1; now they read 3:1 and up on
  paper, cards, tinted cards and glass in both schemes, and 4.5:1 and up in light. A site
  that sets `--focus-ring-color` now colours them, the dock's included; in light the
  default is the same ink as before, and in dark it is the token's mid-tone. Three rings
  keep their own ink: the `.input-pill` class's, still a faint shadow; the music staff's
  window, in the staff's accent; and the Blob's painted ring.

- **A tab's and a scroller's focus ring show whole.** `SegmentedTabs` draws its focus ring
  just inside the focused tab, where the strip's edge used to cut it, and `FadingScroll`
  draws its ring inside the scroll port, clear of its fade. After a `Select`'s option is
  picked with a pointer, focus returns to the trigger without a keyboard ring; a key
  pressed in the list brings the ring back. A Select opened from a dock trigger does the
  same.

- **Glass's focus rings fade in and out,** where they appeared and vanished in one frame:
  most over 100 ms, a `Switch`'s, `Checkbox`'s or `Radio`'s face over 120 or 200 ms, and
  a field on its own spring. They still fade with reduced motion on, since a fade moves
  nothing. Under forced colours a ring appears at once, in the system colour. In a
  `Select` or menu opened with a pointer, the focused row rests with a clear ring, so the
  first key fades it in. The dock's ring and the Blob's ring are unchanged and still
  appear at once.

- **Under forced colours a `Button` disabled with `aria-disabled` shows as disabled**
  (GrayText), as a natively disabled one does, and the rings that lacked a forced-colours
  colour take Highlight. A focused tab's ring steps inside the selected tab's forced edge
  so both show.

### Reduced motion

Under reduced motion most changes now fade in place, over 150 ms at most, and nothing travels,
grows or blurs. A few still change in one frame: glass's view transitions, a CardHeader's title,
a Switch's thumb as it slides and a text Button's hover underline. A later release fades them.

- **A Dialog or a Sheet fades over 150 ms.** It faded over 200 ms. The detented sheet's
  fade in place is on the same clock.

- **A tooltip, popover or menu fades over 150 ms,** as an accordion's or a collapsible's
  content does. Each faded over 200 ms.

- **An entrance or exit that names no fade fades.** A tw-animate `animate-in` or
  `animate-out` with a slide, a zoom or a spin and no `fade-in` or `fade-out` used to
  appear or go whole; it now fades over its own clock, held to 150 ms.

- **An Aurora fades in.** Its entrance, the live field's arrival over its ground, and a
  new ground each fade over 150 ms, where each appeared in one frame.

- **A control's state light fades out when the control is disabled.** A selected, pressed
  or current control that was disabled lost its light in one frame; it now fades, with
  motion and without. Under reduced motion the light fades over 150 ms, centred and
  still.

- **A control's fill, rim, label and focus ring fade.** A toggle-group item's pick, a
  menu row's highlight, a checkbox, radio or switch and its mark, a field's focus ring, a
  segmented tab's label, an enlarged view's trigger, and a control surface's or dock
  control's fill changed in one frame. Each now fades over 120 ms, and a seat in a dock's
  run fades its icon with its plate. Presses, lifts and sizes stay at rest, including any
  a utility class sets. A `fade` or `tab-fade` transition keeps its fade on these
  controls, and on a menu row or an `.interactive-item` it now fades where it cut. A rule
  of your own in an unlayered stylesheet still wins. A `transition: none` set in a
  cascade layer (a utility class, say) now gives way to the fade.

- **A `Button`'s fill and words fade.** With reduced motion on they fade over 120 ms as
  they change, as the other controls' do, where they changed in one frame: its hover, its
  press, a toggle's on fill and a quiet Button's words. Its press still keeps its size,
  and a primary or secondary Button's press shows as a clear step in its fill, from the
  hover and, on a touch screen, from rest. A primary with its own fill
  (`--glass-capsule-fill`) steps that fill.

- **A `Chip`'s fill and ink, and a selected Chip's light, fade.** Under reduced motion
  they changed in one frame; they now fade over 120 ms.

- **An `ExpandableContainer` fades in at home.** On a close its panel faded out and its
  content then appeared whole in its place; it now fades in there over 120 ms.

- **A deck's turn, a music staff's busy breath and a liquid entrance fade.** Each carried
  its own fade for reduced motion, which the reduced-motion layer zeroed. A turn now
  cross-fades its two slides in place over 150 ms where it cut, and no slide leaves its
  place. A busy staff breathes where it held still. An element with `liquid-enter` fades
  in over 150 ms where it appeared whole.

### View transitions

- **Every view transition the route grammar does not type runs on one clock.** A plain
  `startViewTransition` cross-faded the page on the browser's 0.25 s beside its list
  rows' 0.3 s. The page and every named group a page leaves unclocked now ride
  `--vt-duration` on `--vt-ease`, each snapshot with its group. A typed route's page
  group, which draws nothing, takes no clock, so a route with nothing else named ends
  with its own fade, 50 ms sooner, and one with an unclocked named group ends with that
  group, at 0.3 s.

### Cards and surfaces

- **A `Card` no longer lifts when something inside it takes keyboard focus.** The lift
  ran the Card's shadow and edge transition when a field or a button inside a resting
  Card took focus. A selectable Card keeps its own focus ring and its hover and press
  answers. A Card whose whole face is one button stretched over it can keep the lift with
  a rule of its own, such as:

  ```css
  .my-card:has(.my-open:focus-visible) {
      --card-cast-rung: var(--glass-shadow-floating);
  }
  ```

- **A glass surface at level 0 samples no backdrop.** A `glass-opaque` plate (the
  detached Configurator's stage and side cards included), and a glass rung inside it or
  inside Card's opaque tier, now computes `backdrop-filter: none`, where it kept blurring
  the page behind an opaque fill. The search bar (`input-bar`) and `SegmentedTabs`'
  capsule track inside one stop sampling too, so over an image or a plot inside an opaque
  plate they keep their tint without the frost. A deep rung, a `Select` trigger, a toggle
  item, the command input and a dock inside one keep their own blur.

- **A `CardHeader` reads scroll only while it shrinks, and only its host's.** A header
  without `shrink` used to read the page's scroll position at mount and listen to the
  document's scroll for nothing. A header given `shrink` after it mounts now starts
  reading its host, and one that loses it stops.

- **A condensing `CardHeader` glides its title from where it stood.** The title used to
  jump to its new place and ease only its size. The header now measures how far the title
  moves when it condenses or releases, for a title on one line or several and for either
  card size, and the title travels that distance. Under reduced motion the title changes
  at once with no animation, where the glide's first frame could paint.

- **`card-scroll-host` keeps the scroll where the person left it.** The browser's scroll
  anchoring is off inside it, so a shrinking header that condenses or releases no longer
  moves the scroll position back across its own threshold.

- **A detached Configurator fits a column narrower than its floor plus its margins.** The
  shell's 20rem floor is now its intrinsic size, capped at its column's width: a block or
  flex column lays it out in the room its margins leave (313 px in a 345 px column with
  16 px margins, where it ran past at 320), a flex row narrower than 20rem gives it the
  row, and it keeps 20rem beside a wide sibling in a flex row or in an `auto` grid track
  beside a `1fr` one, where it used to collapse to nothing. A grid track that sizes from
  content (`auto`, `1fr`) and is narrower than 20rem holds the studio at 20rem;
  `minmax(0, 1fr)` gives it the track.

- **A heading that wears `truncate` stays on one line.** The heading and body type
  utilities set balanced or pretty wrapping with `text-wrap-style`, which leaves
  `truncate`'s `nowrap` in place, where the `text-wrap` shorthand reset it. A heading or
  body line inside a parent that sets `white-space: nowrap` now keeps that `nowrap` too.

- **A scroll chrome paints no shadow at rest.** The `.scroll-chrome` recipe's separation
  shadow now grows from none as content scrolls under the bar. Fully collapsed it is as
  before: 8 px down, 20 px of blur, at the same strength. A bar at rest used to show a
  faint band under it, square on a bar with no radius. The recipe paints no plate and
  sets no corner, so the chrome that composes it brings both.

### Controls

- **A `Button`'s press is one uniform shrink.** It is the same on both axes and written
  by script alone: the stylesheet's `scale` leg no longer chases the spring during a
  press and trails the release. A press starts from the scale the Button is drawn at, so
  a site's own `scale` on it (a hover's, say) shrinks with the press and eases back
  after, where before the press cut it.

- **A press holds until its own pointer comes up.** A press on a `Button` lasts until its
  pointer comes up, even when a list or menu opening on that press takes the page's
  pointer, so a Button inside a `Select`'s trigger shows its press. Where nothing has
  taken the pointer, sliding off a Button still releases it at once. Only the pressing
  pointer's own release ends the press, so a second finger lifting leaves it down.

- **A loading `Button` grows and shrinks over its mark.** When `loading` turns on, the
  in-flight mark's slot opens from no width as the ring forms. When it turns off, the
  slot closes as the ring draws in and fades. If `loading` turns on again before the slot
  has closed, the same mark turns back from where it is. The Button and its neighbours no
  longer jump by the mark and its gap in one frame, with or without reduced motion: under
  reduced motion the slot still eases its width, and the ring fades in and out at its
  full size within 150 ms. A Button with `asChild` that is loading stays its child and
  shows no mark. Before, the mark took the Button's attributes and the child rendered
  bare beside it.

- **A primary or secondary `Button` with a host fill answers a hover in light.** One
  whose host gives it its own fill through `--glass-capsule-fill` steps its fill 8 %
  toward the foreground, as it does in dark.

- **`DarkModeToggle` keeps a wrapper's own handlers.** The pointer, key and blur handlers
  a wrapper sets on it (a `TooltipTrigger as-child`, say) run first, then the toggle's
  press, where before the press overwrote them.

- **A `Slider` takes a value from the main button only.** A right or middle press on it,
  or a Control-click on a Mac, no longer moves the value, and in WebKit no longer leaves
  a slide running that never ends.

- **A finger's tap leaves no hover paint on a `Slider`.** On a screen that both hovers
  and takes touch, the hover returns once a mouse or pen moves over it.

- **On a touch screen every `Slider` thumb is a 44 px target.** Its target is 44 px wide
  and as tall as the slider at every point of its travel, a range's ends included, and its
  painted size is unchanged. When a range's two ends sit close, a tap goes to the nearer
  one.

- **A dragged `SegmentedTabs` pill follows the hand and rests where it lands.** A
  draggable pill, and the indicator of `DockLayerGroup`'s layer switcher, follow the hand
  one to one while held. On release the pill stays where it lands until the model selects
  that tab, then rests there with no glide back from the old one; an owner that writes
  the model late still sees no jump, and one that declines the choice gets the pill back
  on the spring.

- **A cancelled drag returns the pill to its start.** A `SegmentedTabs` or layer-switcher
  drag ended by `pointercancel` returns the pill to the tab it started on and selects
  nothing. A dragged pill stays in its strip, with a 4 px give at either end.

- **A choice made while a flung pill still flies wins.** A click on another tab, or the
  model written by script, while a flung `SegmentedTabs` pill is still flying sends the
  pill to that tab, and the fling selects nothing, where before the fling then selected
  its own tab over that choice. A reflow of the strip during the fling is no choice, and
  the fling still selects its tab.

- **An element morph runs on its spring's own settle time.** A reveal started while its
  plate is on screen, from a new trigger or after the plate has come to rest, lets the
  plate fade where it stands on its exit clock before it blooms from the trigger. A plate
  its host hid without a conceal (`v-show`) blooms from the trigger at once.

- **A seeded `EasingPicker` curve that matches a catalogue curve keeps its name** instead
  of reading "custom".

- **A static `Chip` passes a `role` that claims no control,** so a status chip can carry
  `role="status"`. A role that names a control (`button`, `checkbox`, `combobox`, `tab`
  and the like) is still dropped.

- **In light a `Chip` rests on the quiet glass with no lift,** closer to the dark Chip,
  and an untoned Chip's words read 4.6:1 on a card. An icon Chip's glyph fills its box
  at every size, where at the larger sizes it was squeezed to a sliver. A static Chip
  with a `tone` paints its tone; a Chip a person can press still shows its tone only as
  its selected band.

- **A selected `Chip` is lit evenly from end to end.** The light over a selected Chip was
  brightest at its centre, so in dark a long Chip read brighter in its middle than at its
  ends. It is now one even wash, on a pill, a cell and an icon Chip of any length, and it
  still fades in and out just after the fill. In light it keeps the strength its centre
  had and lies inside the Chip's rim, so a selected Chip is white inside a rim that reads
  whole. In dark it is a quarter of the band and covers the rim, whose lit edge stays, so
  the words read 4.5:1 or more with no tone and with a tone as light as a pale green or
  amber (oklch lightness 0.85), where at the centre's strength they read 3.1 to 3.8:1.

- **A disabled `Switch` looks disabled.** Its thumb fades and loses its lift, and its off
  track fades, so it no longer looks live; the change eases both ways. An unchecked
  disabled `Checkbox`'s box fades the same way.

- **A quiet `Button` with `aria-pressed="true"` shows a fill in its tone,** so a toggle
  that is on looks on, and it still answers a pointer and a press with a step past that
  fill. A disabled one keeps the fill and draws the disabled words. A `DataTable` sort
  header answers a mouse with a fill and full-strength words.

- **`Badge`'s default `md` size is 4 px taller (28 px),** so it no longer draws the same
  box as `sm` on a wide window.

- **Disabled, destructive and muted words read.** A disabled `Button`'s words take more
  of the page's ink and a `Slider`'s marks take all of it, so both are darker in light
  and lighter in dark, and `LabeledField`'s description is darker in light, each
  reaching the contrast its kind needs. A site's `--value-mark-color` still sets the
  marks. A destructive quiet or text Button's words in light are drawn 30 % toward the
  page's ink, and read 5.1:1 and up at rest on a page or a card. A quiet Button's words
  step toward the page's ink while it is hovered, held or on, as a neutral one's muted
  words step to the full ink, and a touch screen's press now takes that step too; a
  destructive one's words go to 50 % in light and 30 % in dark, so they read 4.8:1 and
  up over the fill under them, on a page or a card, in both schemes. A selected Chip's
  words lie above its glow, which washed them to about 3:1 in light; they take the
  tone's ink in light and the page's ink in dark.

- **`Input`'s `enterkeyhint` type holds under every Vue 3.5 release the peer range
  allows,** where before it failed the type check under Vue 3.5.24 and earlier.

- **A `SortableList` drop lands each row in its new slot,** in its own list or in another
  list of the same group; the rows below the drop no longer jump a further row and glide
  back.

- **A bare `<SortableHandle />` shows a vertical grip.** A glyph slotted into it takes
  the grip's place.

- **A `Timeline` mark's hover swell and fill ease in and out** on the control clock,
  where they changed in one frame. Under reduced motion the mark keeps its size and its
  fill still fades.

- **`Timeline`'s detail pane fades out under the next one** when the current mark
  changes, and `InfiniteScroll`'s end line fades in. Under reduced motion the two panes
  cross-fade in place over 150 ms, where the new one cut in.

- **A `Timeline` whose progress falls drains its fill with the travelling front,** where
  the span cut back in one frame.

- **A bare `PagerDots` rail whose parent squeezes it draws its end dot whole.**

- **A `LabeledSwitch` no longer reads its label's text while it mounts**, a read that
  laid out the page. Its accessible name is unchanged.

- **`PagerDots`' window slide carries each dot on from where it is drawn,** in the
  direction the window moves, and a hop made while the last one still travels no longer
  stalls or jumps the dots.

- **A `HandMark` under an ancestor's `scale` draws as long as its words,** where it drew
  short by the ancestor's scale.

- **A block in `InfiniteScroll`'s `loading` slot takes the list's width.** A block
  slotted there (a site's skeleton rows) takes the list's full width and sits where the
  page it stands for lands, so the rows that replace it land on it. Before, the loading
  row shrank it to its narrowest width, centred it and padded it 16 px above and below.
  The default ring is centred and spaced as before; a site's own small mark there now
  sits at the list's left edge unless it centres itself.

- **`useDragVelocity`'s header names what reads its two variables:** the `Slider`'s loupe
  reads `--flex-vel`, and `--atom-drag-v` is left for sites. The sidebar's hierarchy type
  no longer names a demo path that was removed.

## 11.2.0 — 2026-12-06

A minor on 11.1.4. Your code keeps working as it is: the API only grows. One exception is
for styles that reach into a narrow `DataTable`'s cards, whose markup changes (the
`DataTable` entry below names the old and new parts, `.data-table-card-header` among
them); nothing else documented is removed or renamed. One undocumented attribute is gone:
a detented sheet no longer writes `data-past-edge`, which no README named.

These defaults change how a page looks without you doing anything, and each has its own
entry below:

- a narrow `DataTable`'s cards keep the table's semantics, and their markup changes;
- a `Dialog` and a `CommandDialog` paint a 24 px corner (they painted 16);
- a sheet on the screen's edge squares the corners on that edge, and a flush bottom sheet
  pads itself for the home bar;
- a top or bottom sheet without snap points is never taller than the screen;
- a sheet that slides in stops at its edge, and a detented sheet slides in and out whole;
- a bottom sheet with snap points whose leading header shows puts that header on the
  close button's row;
- captions and small controls read at least 14 px on a touch screen and in a window
  narrower than 768 px;
- `--ease-cartoon-punch` is the panel spring's easing, so nothing swings far past its
  rest, and a disclosure chevron turns in about a third of a second;
- a selected `Chip` keeps its size, and a selected toggle-group item fills at 20 % with a
  55 % rim;
- on a coarse pointer a slider is 44 px on its short axis, and a compact `Select` trigger
  is 44 px tall;
- a held slider's fill keeps its shape and takes a light wash of the text colour;
- an inline `CommandInput` takes the `Select` trigger's look, and a `CommandDialog` hangs
  from 18% of the screen's height;
- under reduced motion a dock fades over 140 ms instead of cutting;
- a dock that comes under a still pointer waits for the pointer to move before it opens;
- `HandMark` holds still;
- tooltips keep 16 px from the screen's edge.

### DataTable

- **A DataTable fits its viewport.** With `fit`, a `DataTable` shows the leading columns
  that fit its width and folds the rest; the first column always shows. A folding column
  eases its width to nothing on the dock spring while its cells fade, clipped so its text
  never rewraps on the way, and a returning column eases back. `@fold` names the folded
  columns each time the set changes, so a host can offer them in a row disclosure or a
  column picker. Under reduced motion the widths ease on a short clock instead of
  stopping. The fit is off below the card breakpoint, where the cards stack every column.

- **A DataTable's header and first column stay put.** While the table scrolls, the header
  and the first column hold against its viewport. They take an opaque ground only once
  rows pass beneath them, and a hovered or selected row's tint reaches the stuck first
  cell. `viewportRef` (type `DataTableViewportRef`) hands a host the element that scrolls
  the rows, and `null` as the table unmounts.

- **A DataTable names its parts.** A `caption` slot gives the table its caption, a column
  with `rowHeader` heads each row for assistive tech, and a column's `width` sets its
  inline size.

- **The cards keep the table's semantics, and their markup changes.** Below the card
  breakpoint the cards are a `table`, or a `grid` wherever the table is one, with a header
  row, one row per card and one cell per field. They were a `listbox` of `option`s when
  `selectable`, and plain elements otherwise. The `dl`, `dt`, `dd` and
  `.data-table-card-header` are gone: each field is a `.data-table-card-field` cell
  holding a `.data-table-card-label` and a `.data-table-card-value`, so a selector such as
  `.data-table-card-title, dd` finds no values. The cards keep `aria-rowindex`,
  `aria-rowcount` and `aria-colcount`, and sit 0.25rem inside their viewport, 4 px in
  from where they were drawn. The table itself now carries `aria-colcount` and
  `aria-rowcount`; it wrote `aria-col-count` and `aria-row-count`, which assistive tech
  does not read. The table reads its projection from its own viewport from the first
  frame.

### Dialog, sheets and overlays

- **A Dialog grows from the control that opened it, and returns to it.** `Dialog`'s
  `origin`, which it accepted and never read, is now read, and takes the control itself
  as well as a rect in viewport coordinates: its type is `DialogOrigin`, on `/dialog`.
  The plate grows from the origin's box as it opens and returns to it as it closes. A
  control is read at the open and again at the close, so the plate lands where the
  control then stands; one that has left the page keeps the rect read at the open. With
  `null`, or no origin, the plate blooms in place. A plate that fills the room (half the
  viewport or more each way) grows on the bloom spring. A plate whose body arrives late
  waits at its start while its scrim comes in on its own clock, and a reopen before a
  close ends brings the scrim in again from where it stands.

- **An ExpandableContainer opens from its opener.** With `origin` (an element or a rect),
  the panel grows from it on the dock's spring and returns to it on the overlays' exit,
  about 130 ms, fading in as it grows and out as it returns, by the rule a Dialog's
  `origin` uses. Under reduced motion, read at the open and again at the close, it fades
  in place. `moved` lets content that redraws at its new size finish before the panel
  comes in, `@settle` fires once per open and per close when the motion has finished,
  and `data-phase` names the phase.

- **A Dialog's corner is 24 px.** A Dialog and a `CommandDialog` paint the 24 px corner
  their stylesheet names; they painted 16. A `Surface` inside a Dialog rounds to 24, as it
  does inside a Sheet, and a Card or an Alert inside keeps its 16. A site that set a
  Dialog's corner to 24 itself can drop that.

- **A page's own hold on the root.** `useRootScrollLock(active)`, on `/dom` and the root
  barrel, holds the page still while `active()` is true, through the one counted lock that
  glass's modal scrim, `ExpandableContainer` and touch-opened surfaces take, so a site's
  hold and glass's never undo each other. When the last hold lets go while a finger is
  down, the page waits for the lift, so a press that closes a view mid-swipe does not
  scroll the page under it. Inside a component the hold also ends when it unmounts.

- **A sheet on the screen's edge squares the corners on that edge.** A bottom sheet
  squares its two bottom corners and adds the home-bar inset to its bottom padding; a
  top, left or right sheet squares the corners on its own edge. A sheet set in from the
  edge keeps all four corners round and its own padding. A site that pads a flush bottom
  sheet's content for the home bar itself can drop that, or it pads twice. At a low snap
  point a sheet keeps its header and rows their size.

- **A sheet that slides in stops at its edge.** The slide runs on the bloom spring and is
  held at its edge, so a sheet no longer travels 12 to 16 px past its rest and back. It
  settles in about 0.58 s (0.67 before) and leaves in about 0.22 s (0.25 before), on the
  same curve.

- **A detented sheet slides in and out whole.** Its open and close slide the box at the
  size it stands at, with the scrim fading on the same clock; the close used to shrink
  the box first. While it slides in, a press on a control holds it where it stands until
  the press ends. A second finger, or a second press before the sheet moves on, joins
  the hold, and the sheet comes the rest of the way once the last press lifts. A press
  ends on its release, on its click, or on a context menu or a native drag that opens
  from it; a menu or a drag the page cancels leaves the press to its release. A mouse's
  press on a native select is not held. A detent set during that press waits for the
  press to end. A detent set at any other time, or a finger that catches the sheet,
  moves the box and the scrim on from where they stand. The sheet no longer writes
  `data-past-edge`.

- **A top or bottom sheet without snap points is never taller than the screen.** Taller
  content scrolls inside the sheet, so its top edge, its close button and its first rows
  stay reachable. A focus ring on a full-width button and a row run edge to edge show
  whole, and nothing scrolls sideways. A sheet whose content fits looks as before, except
  that anything it draws above its own top edge, such as an absolutely placed menu in its
  first row, is now cut there. Glass's own menus, popovers and tooltips sit outside the
  sheet.

- **In a sheet with snap points, a tap is a tap.** A press starts a drag only once it has
  moved about 6 px, so a label, a row with a click handler and a text field answer a mouse
  or a pen as they answer a finger, and a tap while the sheet rises no longer drops it a
  snap point. Once a drag starts, the point pressed stays under the finger. A button, link
  or field in a detented sheet's `DialogHeader`, one in an open shadow root included,
  takes its own press instead of starting the drag; the grip and the rest of the header
  still drag.

- **A refused fling to close springs back** to the snap point it came from, where it used
  to slide off the screen and stay open. Under reduced motion it fades out where it was
  let go and back in at its snap point. A yes given later closes the sheet from its snap
  point.

- **A bottom sheet's leading header shares the close button's row.** On a bottom sheet
  with snap points whose region does not scroll and whose first child is a `DialogHeader`
  that shows, the grip moves into the plate's top padding, the header keeps the close
  button's gutter at its end, and a title that leads the header is centred on the
  button's 44 px row. Every other bottom sheet keeps the grip's row, as does every sheet
  in a browser without `:has()`.

- **A wheel on a sheet stays in the sheet.** A wheel that nothing in the sheet can scroll
  (its head, its foot, its padding, a list at its end or one that fits) no longer moves
  the page behind a non-modal sheet. A list in the sheet, one in an open shadow root too,
  still scrolls to its ends, and a pinch is the browser's.

- **A modal inside shadow roots hides only what lies outside it.** A Dialog or Sheet
  inside nested shadow roots hides the rest of the page at every level and stays in the
  accessibility tree itself, with live regions beside it kept readable. Two roots deep it
  no longer hides the whole page with an error on every open, and one root deep it no
  longer hides nothing. Inside a shadow root, `body` no longer takes `pointer-events:
  none` while it is open. As it starts to close, focus goes back to its opener wherever
  focus sat in it, a field inside a web component in an open shadow root included.

- **A menu, popover or non-modal sheet in a shadow root closes on its own trigger.**
  Inside an open shadow root, a mouse press on the trigger of an open `DropdownMenu` or
  `Popover`, or of a `Dialog` or `Sheet` with `modal` set to false, closed it and then
  opened it again, so the trigger could open it but never close it: the outside-press
  test read the event's target, which a shadow root retargets to its host. The surface
  now reads the press's composed path, so a press on its own trigger closes it once and
  leaves focus on the trigger, and a press anywhere else, inside the shadow root or out,
  still closes it. In Chromium a tap on such a `Dialog` or `Sheet` whose content sat
  outside the shadow root also closed it and opened it again, through the focus the tap
  gives the trigger, and on the default motion closed it once more in the same tap; a
  tap now closes it once. A closed shadow root is not covered.

- **A modal's scrim names itself.** The scrim under a modal `Dialog` or `Sheet` carries
  `data-slot="modal-scrim"`.

- **A pressed trigger keeps its squish, and the list it opens holds still.** A Select, a
  DropdownMenu or a Popover places its content against the trigger's box at rest, so the
  content no longer moves with the press.

- **Tooltips keep 16 px from the screen's edge**, as menus and popovers do.

### Dock

- **A dock's capsule.** `GlassDock`'s `#capsule` slot holds one to three seats that sit
  inside the folded dock. When the dock opens they part from its end into a capsule of
  their own, `--dock-capsule-gap` (default `0.5rem`) away, and when it folds they merge
  back: the seam rounds first and the gap opens last, on the dock's one spring. A press
  on a capsule seat is a press inside the dock, so it never folds the dock or moves it.
  While every child of the run and of the capsule is a declared seat, the dock and its
  capsule are one toolbar under the dock's `aria-label`, with one Tab stop, and the
  arrow keys cross the gap. Under reduced motion each body's glass fades out where it
  stood and in where it stands, held at full strength where it covers the same place
  before and after, and the pair's shadow fades from its old outline to its new one.
  While the slot is authored the root carries `data-capsule`. A background or backdrop
  filter on `.glass-dock .dock-plate` paints both bodies (`.glass-dock > .dock-plate`
  reaches the dock's own); their edge takes its colour and width from
  `--dock-plate-expanded-border`, `--dock-plate-collapsed-border` and
  `--dock-plate-border-width` on the dock, so the edges at the seam fade with it. The
  root casts the pair's one shadow. A dock without the slot is unchanged.

- **A dock whose run never scrolls.** `GlassDock`'s `run="plain"` (type `DockRun`) lays
  the seats out as a plain row, so no layer of the dock is a scroll container, and a
  swipe that starts on the dock moves the page.

- **A dock's hover wait.** `GlassDock`'s `hoverIntent` sets the wait in ms before a hover
  opens a collapsed dock (default 60). It counts from the pointer's move onto the dock,
  so a dock that the page scrolls, or its own layout slides, under a still pointer stays
  shut until the pointer moves. The same holds when the page could not see where the
  pointer went: over an embedded frame, or during a drag, a context menu, a native
  select's list, or time in another window or tab. Focus and a press stay instant.

- **Under reduced motion a dock fades instead of cutting.** A collapsing dock lands in
  its new size at once and fades over 140 ms. Where its closed and open shapes overlap
  the glass holds at full strength and its tint eases across; outside, the old shape's
  glass fades out as the new one's fades in. The leaving face, the persistent seats and
  anything placed in the dock's box fade out where they were and in where they are. What
  fades out at the old place is a copy that holds what it showed, and the page's own
  running animations run on in it on the page's clock. What a persistent region paints
  itself (a background, border or pseudo-element), and text in it with no element
  around it, show at the new place at once. A rail's highlight fades from the item left
  to the item picked, and the open seat's width eases on the same clock. Opened and
  closed again before the fade ends, the dock plays back from where it stands. The fade
  never sets the opacity of the plate or of a seat (its strength is an `opacity()`
  filter), so a page's own fade of the dock runs on under it. A `filter` the page sets
  on a persistent seat and a `style` on the dock stay the page's; a `box-shadow` given
  in the dock's `style` shows twice during the fade's 140 ms. A shadow the page turns
  off, or a seat's `filter` it changes, during those 140 ms lands in one frame when the
  fade ends. For those 140 ms the dock holds copies of its plate and of each seat region
  that moved (`[data-copy]`), hidden from assistive tech and taking no input.
  `DockCrossfade` faces still swap at once.

- **A dock's run mark lands only on a seat.** The selected plate a navigation dock draws
  and glides now marks a seat of the dock: a child of its run that carries
  `aria-current`, or a declared seat (`data-glass-dock-seat`, which `DockControl`
  carries) anywhere in the run that carries it or holds the element that does. A
  composite in the dock that is not a declared seat and marks its own current item, such
  as `PagerDots`, keeps its own marker: the dock draws no plate under that item, leaves
  its fill alone while another seat is current, and under reduced motion no longer
  paints it with the dock's selected fill. A current link held in a wrapper of the
  site's own is marked when the link itself carries `data-glass-dock-seat`; put it on
  the link, never on the wrapper, since a declared seat takes the run's roving tab stop.

- **A dock holds open under a resting pointer.** A dock that opens on hover stays open
  while the mouse rests on it, even after a menu or popover in it closes under the
  pointer. A dock that opens on press keeps its idle fold.

- **A dock trigger opened by touch lets go of its press.** On a touch screen, after you
  tapped a dock's menu or list trigger, the next fold of the dock (a pick that folds it,
  a scroll that folds it, its idle wait or a press outside) could leave that trigger
  drawn at full strength, and pressable, beside the folded dock until your next press on
  the dock. Since 11.1.2 the tap's click goes to the clear layer a touch-opened menu
  lays over the page, so the dock never saw the press end. A dock now keeps a pressed
  control drawn through a fold only when it folds while that press is still down, and
  lets it go at the press's click or cancel, or as soon as the press lifts off the dock.
  Three older mouse cases, each of which could leave a control drawn beside the folded
  dock or the dock's other seats dead to a press, are fixed with it: a press dragged off
  the dock and released there, a pick made by pressing a menu's trigger and releasing on
  its item, and a fold by a press outside or by the idle wait after either.

- **A dock's other fixes.** A static dock keeps its own hairline. A pager in a dock is
  never where the run's highlight travels to, and a pager given less room than its dots
  shrinks each dot and its target alike. A glass `Button` or toggle chip placed in a dock
  fills its whole face, as it does outside one. On a phone the dock's compact icon
  buttons take a 44 px tall press, as wide as the room beside them allows, with no change
  to their look and no scroll width added to the dock. In an engine without scroll-driven
  animations (Firefox today) the run's leading end no longer holds its cut corner whatever
  the scroll; the run and the plate take their still corner there.

### Controls

- **A slider meets the 44 px touch target.** On a coarse pointer a slider's box is 44 px
  on its short axis: `--slider-touch-target` is now 2.75rem (it was 1.5rem, 24 px). The
  floor sets the short axis only, the height of a horizontal slider and the width of a
  vertical one, so a `min-w-*` you set holds. Each end of a range is a target as tall as
  the box, reaching out from its thumb toward its own end of the track, and a press
  between the two ends takes the nearer one, so a finger takes the end it lands on, even
  where the two sit close. Nothing paints there, and a slider adds no width to its page.

- **A touch on a slider waits for its direction.** A swipe up or down that lands on a
  slider scrolls the page and leaves the value alone, and the page still hears the touch
  end. A slide starts once the finger moves along the track; a thumb keeps the point it
  was taken by and glides to the finger on the fast clock. A tap sets the value once and
  commits it once, in Safari as well, and ends with its `release` even where an element
  around the slider holds the pointer. A finger resting on a slider in a dock keeps the
  dock open, and so do two, until the last lifts. A second finger that lands on a held
  slider makes the touch the page's, and a slide under way keeps its own finger. With
  `loupe` set, the loupe opens when a touch slide starts. A mouse press, and a press a
  page dispatches from script, are unchanged. `useDragVelocity` closes its window at the
  release of the pointer that opened it; another pointer's release or cancel no longer
  ends it, and a release with no pointer id still does.

- **A slider's thumb and fill hold their shape.** The thumb is in place on its first
  frame, at 0 and 100 as well as between. A held fill is never scaled, so it no longer
  stretches, squashes or swings past the thumb, and its end stays at the thumb. While a
  slider is held, by the main mouse button or by a finger once it slides, its fill and a
  thumb coloured with `--slider-thumb-bg` take a light wash of the text colour, easing in
  and out, or at once under reduced motion; the thumb's own background stays as you set
  it. Only a press of the main button holds a slider, and a context menu ends the hold
  unless the page cancels it. A press on a disabled slider holds, changes and animates
  nothing, and a held fill no longer frosts and thins under the finger. On a screen that
  does not hover, the fill keeps its rest strength after a tap, and the spectrum's thumb
  takes no hover ring.

- **A slider's fill tweens its colour.** A change to the fill's tint, such as a host's
  `--slider-range-bg`, passes through the colours between on the fast clock, at rest and
  under the hand. Reduced motion keeps the slider's zero clock.

- **A range rings its focused end, on keyboard focus only.** On a two-value range the end
  with keyboard focus shows a ring, in `Highlight` under forced colours. A mouse press, a
  pen or a tap on a slider, a single one or either end of a range, leaves no ring after
  the release, and the first key brings it back. In a `CommandDialog` the search row draws
  its field's keyboard ring inside itself, concentric with the palette's corner.

- **The command field.** An inline `CommandInput` takes the Select trigger's look: its
  paper, rim, height, rounded ends and focus ring. In a `CommandDialog` the search row is
  the palette's header, and the palette hangs from 18% of the screen's height instead of
  centring, so its field stays put as the results change. The plate stops 1rem above the
  screen's bottom edge, and the list scrolls in what is left, whatever bound it is given.
  Inline, "no results" is a quiet caption at the field's text inset. A Dialog's centring
  moved from utility classes into its stylesheet, so a class that places a dialog always
  wins.

- **A Select's chevron turns on its own state.** A closed Select inside an open popover
  or sheet keeps its chevron down. On a coarse pointer a Select trigger set smaller than
  44 px, such as a compact `h-8`, is 44 px tall; under a mouse it keeps the size you set.

- **A selected Chip keeps its size.** It no longer grows or pops on a pick; its fill and
  border show the selection, and a full-width Chip no longer grows past its box.

- **A selected toggle-group item fills at 20 % with a 55 % rim** (24 % on hover), up from
  12 % on the shared rim, in both themes; its label still reads above 8:1. On a pick the
  rim and the label ease in with the fill, where the label changed in one frame. Under
  reduced motion all three change in one frame.

- **Tabs and disclosures.** The tab indicator measures layout pixels, so it lands on its
  first placement without a glide, under a scaled parent too. A collapsible or accordion
  section that stays mounted while closed (`force-mount`) no longer plays its close on
  load; a section animates only on a change after mount.

- **Named pager dots.** With `slideLabel`, `PagerDots` names each dot in a tooltip on
  hover, on keyboard focus, or on a touch or pen press held half a second, and reads
  "<name>, n of N". The name sits above a horizontal rail and to the left of a vertical
  one, or on the other side where there is no room. A long press's lift selects nothing;
  a key always selects.

- **The scroll ring keeps up with the page.** `ScrollProgressRim` draws a change in the
  frame it arrives when it follows a change the same way in the frame before, when a
  wheel or a touch moved the page in the last 100 ms, or when it is within 2 % of the
  sweep. Any other change, such as a new route, glides there on the dock spring, or under
  reduced motion over the control clock, where it used to cut. The glide is the rim's own
  animation, so a transition a host sets on the rim no longer reaches it. Five cases read
  the wrong way: a jump followed in the very next frame by a further move the same way is
  drawn whole in that frame; a ring written every other frame, with no wheel or touch,
  trails, about half as far as before; a page that writes the ring from its own
  animation-frame loop, asking for its next frame before it writes, sees its first step
  glide, landing in about a quarter second; Page Down or End with smooth scrolling off
  glides for about 0.4 s instead of landing with the page; and a jump that lands while a
  wheel, a finger or a trackpad's coast is still moving the page is drawn in one frame.

### Motion

- **Nothing overshoots past the panel spring.** `--ease-cartoon-punch` is now the panel
  spring's easing (`var(--spring-panel)`): a line that plays it lands about 4 % past its
  rest with no dip first, where it used to dip back and swing about a fifth past. Glass's
  own lines that played it take the panel's clock, or `--ease-out` at their own length.
  A line of yours that plays it over a shorter length runs the spring faster than its
  clock, so pair it with `--spring-panel-duration`, or use `--ease-out`. A disclosure
  chevron, a Select's or an accordion's, turns on the present spring in about a third of
  a second and stops at the turn, where it took about 0.2 s.

- **A spring steps by its frame.** Every `useSpring` steps its spring on its own frame
  loop by the frame's own length, so a stall moves it no further than one frame's
  travel. A detented sheet's snap changes, throws, releases and spring backs, and its
  scrim, step the same way: a snap change across a long stall moves the sheet a frame's
  travel instead of most of the way. `useSpringMount`'s `preset` takes a ref or a
  getter, read at each open. Its new `hold` option (default false) keeps an open waiting
  at the dismissed end while the surface has no box to grow into, and the returned
  `lead` is the position of what comes in with it and needs no box, such as a scrim,
  which comes in on its own until the surface passes it.

- **Each spring publishes its arrival clock.** `--spring-<name>-arrival-duration`, beside
  the `--spring-<name>-duration` clocks for press, present, dock, panel, bloom and world,
  is the time the spring takes to come within 1 % of its end. A page that waits on a
  motion to land no longer waits out its last 1 %.

### Type

- **Captions and small controls read 14 px on touch and in a narrow window.** Under a
  coarse pointer, and in any window narrower than 768 px whatever the pointer, the caption
  step floors at 14 px (`--type-caption-floor`; 12 px in a mouse window 768 px or wider),
  and the `-sm` control rung is the caption step. So `sm` and `xs` Buttons, Badge `sm`,
  menu labels and shortcuts, and captions read at least 14 px there; the caption printed
  12.0 px at 320 and 12.2 px at 390. In a mouse window 768 px or wider nothing changes.
  The touch floor sits in the `(pointer: coarse)` block with the other touch tokens, and
  the narrow window's in its own `(width < 768px)` block, so a page that inlines the
  coarse block as critical CSS carries the touch floor with it.

### Canvases

- **A still constellation.** `StillConstellation` and its point type `StillPoint`, on
  `/constellation`, draw a constellation from your own points as one SVG, with no canvas
  and no frame loop. Edges take `--constellation-edge`, else the text colour; nodes take
  `--constellation-node`. The live lattice keeps its edges exactly; the two share one
  falloff law.

- **A canvas's first frame waits for its reveal.** With the bloom armed, the first frame
  is held at opacity 0 until the reveal starts, in WebKit and on Chromium's WebGL2 path as
  on WebGPU. Under reduced motion nothing is held.

- **A paused or parked canvas paints what changes.** A colour or config change on a
  parked Blob, Aurora or field paints its frame, and a change made while the tab is
  hidden is painted when it returns. A parked surface whose GPU context is lost and
  restored paints one frame at the restore, or at the tab's return. A pause set before a
  WebGPU canvas falls to WebGL2 carries to the WebGL2 canvas, so a Blob mounted paused
  draws again when it is played.

- **A pause brings a canvas to rest.** Its time continues across parks and plays. A pause
  eases to rest over 0.4 s where the loop runs at 50 ms a frame or quicker, and parks at
  once on a slower loop, on a Canvas2D surface and under reduced motion. A play eases in
  from rest. A `FourierField`'s clock no longer stops for 13 to 15 frames, or lurches,
  when the pointer enters.

- **A Blob's colour and its satellites.** A new colour or palette travels along the hue,
  with no frame below the end's chroma, and a token palette eases across a light or dark
  flip; when the seed and the harmony change together, each stop takes its own shorter
  way round. A paused Blob's new colour eases over held frames with the body still. Under
  reduced motion a colour still lands in one frame. A satellite's split no longer jumps at
  its start or its end, a new config object with a larger body or more satellites redraws
  a paused or resting Blob on the same canvas, and lowering the satellite count mid-split
  no longer stops every later split.

- **The aurora's still fallback paints its gradients**, which the browser rejected. The
  paper grid's opacity knob, `--paper-grid-opacity`, works when set on the ruled element
  itself.

### HandMark and Card

- **HandMark holds still.** A mark no longer lags behind its word while the page scrolls,
  and no longer re-inks on hover, press or focus. Its draw and its fade stay. The stroke
  and the band take a host's `--hm-ink`, else `--primary`, and a mark's own `color`
  still wins.

- **A Card's `::after` is yours.** Card's README in the repository says glass draws
  nothing in a Card's `::after`, `::before` carries the plate's light, and the default
  plate clips its children and pseudo-elements to its rounded box, not the Card's own
  border, `border-image` or shadow. The dark theme's shadow colour is now written without
  a named colour; it computes the same. The demo's Alert and Skeleton samples import from
  the package root.

## 11.1.4 — 2026-12-02

A patch on 11.1.3 for a folded dock under a mouse, and for how lists, menus, popovers and
sheets leave. Nothing is removed or renamed.

- **A folded dock stays folded while the pointer rests on its persistent end.** A
  pointer that came to rest on a folded dock's switch opened the dock after the hover
  wait, and the open carried the switch away, so the click landed on whatever seat
  slid under the pointer. Now, while the dock is folded, a pointer on a persistent
  region (its seats, the gaps between them, and the plate around them out to the
  dock's edge) leaves it folded, and the seat takes the first click where it stands.
  A hover anywhere else opens the dock after the usual wait. Moving from the persistent
  end onto the face starts the wait at that move; reaching the persistent end before
  the wait ends drops it. Keyboard focus, touch and an open dock behave as before. A
  dock whose folded face is its persistent seats keeps opening on any hover.

- **A leaving list, menu or popover takes no keys or presses.** Focus returns to the
  trigger as soon as the close has painted, and the leaving surface is inert, so Escape
  then Enter reopens the list with its highlight where it was, and a tap at the trigger's
  place reopens it with the value unchanged. A row picked in a sub-menu returns focus to
  the menu's trigger the same way. A leaving modal Popover lifts its outside block as it
  closes, so the page takes presses through its leave.

- **The trigger leaves the screen-reader hide as focus lands on it.** A Select or a modal
  menu hides the rest of the page while it is open; the close now lifts that hide from the
  trigger and the part of the page it sits in at the moment focus arrives, and the rest
  comes back when the surface has gone. Inside a modal Dialog, the Dialog's own hide stays.

- **A leaving popper holds its place.** While it leaves it reads its trigger's box each
  frame, so a trigger laid out again during the fade moves no part of it, and a scroll
  carries it only by the scroll's own travel. A reopen after the trigger moved glides to
  the new place.

- **leave-finished comes after the last painted frame.** On a Dialog, a Sheet (detented or
  not), a Popover, a menu, a Select, a Tooltip and a Toast, the event now fires one to three
  frames after the content's last painted frame, most often two, rather than while the exit
  still holds the content at full opacity or long after it has gone. The Dialog and the
  Sheet keep `data-leave-key` on every frame of the leave.

- **A detented Sheet's halo fades with its plate.** The halo paints at the plate's painted
  opacity from one property they share, `--sheet-fade`, so a site that fades the plate takes
  the halo with it.

## 11.1.3 — 2026-12-01

A patch on 11.1.2 for a dock fixed to the foot of a phone's screen. Nothing is removed or
renamed.

- **A dock holds steady while the browser's toolbar moves.** A dock measured itself
  again on every window resize, so as Safari's bottom bar grew or shrank under a dock
  fixed to the foot of the screen, every frame of the bar's motion ran a fresh measure
  and the dock shook. A resize now reads nothing while the dock rests, and during a fold
  or an open the dock measures again only when the window's length on its own axis has
  changed since the motion began.

- **Under reduced motion the folded face stays in its row.** With reduced motion on, the
  face an open leaves behind was drawn at the top of the dock for the length of its
  fade, 8 px above its rest on a 60 px dock. It now stays centred on the dock's cross
  axis.

## 11.1.2 — 2026-12-01

A patch on 11.1.1: fixes for phones, for the dock's motion, for the Carousel and for the
light on glass surfaces. One token is removed (`--glass-specular-capsule-hover`, under
**No light follows the pointer**).

- **The page holds still behind a surface opened by touch.** A `Select`, a menu, a
  popover or a `Sheet` with `:modal="false"` opened by touch, or on a device whose main
  pointer is a finger, now holds the page behind it until it closes. They relied on
  `overscroll-behavior: contain` on their own lists, which Safari ignores on a list short
  enough to fit, so a swipe there moved the page. Two cases stay open: while the iOS
  keyboard is up, and on iOS before 26.4 once Safari's toolbar has shrunk, the page can
  still scroll.

- **A Sheet leaves whole.** A side `Sheet` with detents and an inset sheet open from
  past the edge and close until they are fully gone, where a strip of the sheet showed on
  the open's first frame and the close's last. No close cuts the dim behind it. The dim
  under a modal `Sheet` with detents follows its height smoothly, also when the host
  changes its rungs while it opens, closes or opens again. The body of a `Sheet` with
  detents scrolls up and down only and leaves room for a focus ring at its edges, and a
  bottom `Sheet` with detents stops below the safe area at the top of the screen.

- **Inside a Sheet with detents** a `Slider` keeps its drag, a tap on an option row picks
  it under a mouse or pen, and the close button takes a press anywhere on its face.

- **The dock's first and last frames.** An open or a close now moves both faces on one
  window, out then in, so two faces never show at strength together. Each frame moves the
  dock's spring by the time since the frame before, held to one 30 Hz frame, so a long
  frame as a motion starts no longer turns into one large step. The close lands without
  a jump in its last frames, the content no longer drifts sideways while the dock moves,
  and a press or a key on the theme seat no longer moves the run. A tooltip or popover
  opened from the collapsed dock closes when the dock opens.

- **Spring easings run to their end.** Every spring easing now runs until it is within
  0.1 % of its end, so none steps in its last frame, and each spring's clock grows to that
  point: `--spring-<name>-duration` becomes press 0.28 s, present 0.33 s, dock 0.43 s,
  panel 0.67 s, bloom 0.58 s and world 0.72 s (from 0.12, 0.20, 0.21, 0.45, 0.37 and
  0.57). A transition that plays a spring on its own clock moves as it did. A transition
  that plays a spring easing over any other length now plays that spring faster, over a
  fixed length by its spring's growth (press 2.33 times, present 1.65, dock 2.05, panel
  1.49, bloom 1.57, world 1.26). Such a line has two cures: its spring's own clock, which
  keeps the motion and lengthens it, or a bezier at the line's old length, which keeps the
  length. The exit clocks keep their lengths.

- **The Carousel's strip and its active card agree.** A press goes where it was aimed and
  the strip's own report never scrolls it again. A swipe commits where the strip comes to
  rest, a finger held still commits nothing until it lifts, and under reduced motion a
  press seats at once. `v-model:active` moves the strip from its first value on.

- **No light follows the pointer.** No control, card or pane carries a light that tracks
  the pointer; a site arms a large surface for one by name, with `v-specular` and
  `.glass-specular-track`. A selected, checked, pressed or expanded surface keeps a still
  light at rest, which fades out under hover and press. The glass `Button` and icon button
  answer hover with their plate, and the `Slider`, the `Select` trigger and the toggle
  tile fade on hover instead of cutting. `--glass-specular-capsule-hover` is removed.
  `.glass-capsule-hover` no longer changes anything outside a dock, and a `Button`'s
  `--glass-btn-press-t` drives only an armed `Button`'s moving light; both are deprecated
  and go in 12.0.0.

- **Command leaves your search term alone.** It no longer rewrites the term after a pick,
  seeds it at mount or resets it on blur.

- **Print.** Under print every surface prints as its solid card, with no grain, blur,
  shadow, transition or dim.

- **A Dialog over another surface stands above it.** Modal `Dialog`s and `Sheet`s stack
  in the order they opened, each scrim dimming every surface opened before it, and a
  layer gives its place back only once its scrim has gone. Escape on an
  `ExpandableContainer` yields to any surface open above it.

- **Smaller fixes.** The dark-mode toggle is named "Dark mode" and states `aria-pressed`.
  A `PopoverTrigger` names its open panel in `aria-controls`. A scroll inside a `Dialog`
  no longer runs on to the page. A `Select` hands focus back to its trigger as it closes,
  without scrolling the page. A selection group reveals its focused item in its nearest
  scroller and nothing past it. The sort buttons are 36 px tall on a fine pointer and
  44 px on a coarse one, with the focus ring drawn inside. A range `Slider` names its ends
  "from" and "to" for assistive tech. The narrow firm plate holds every ink at 4.5:1.
  Under reduced motion nothing cuts or travels: fades from tw-animate are capped at
  150 ms, chevrons cross-fade and Configurator layers fade at their new height. No glass
  part runs wider than its box (toggle items, `LabeledField`, long words, strips, the
  dock's run, Configurator layers). No colour token mixes a mixed colour in both arms,
  which Playwright's WebKit 26.5 aborted the page on.

## 11.1.1 — 2026-11-28

A patch on 11.1.0 about how surfaces leave. Nothing is removed or renamed.

- **A popup closes in the form it opened in.** On a narrow screen a `Select` opens as a
  sheet at the foot of the screen. As it closed it turned back into the small anchored
  list in the same frame and jumped to its trigger, often hundreds of pixels up, before
  it faded. It now keeps its sheet form, its width and its material until it is gone,
  and leaves by sliding down past the edge of the screen as it fades. A `DropdownMenu`
  seated in a `GlassDock` keeps its material through its exit the same way.

- **On a narrow screen a `Select` and a dock's `DropdownMenu` are glass.** Below 30rem
  they were a solid plate. They now wear the overlay glass, firmed toward the card so
  every row, the highlighted one included, reads at 4.5:1 over a busy page in light and
  dark. With reduced transparency turned on they are solid, as before. The plate's
  attribute changes with it: the narrow form carries `data-plate="firm"` where it
  carried `data-surface="opaque"`, so a stylesheet that targeted the old attribute on
  these two surfaces should target the new one.

- **Surfaces leave on one curve you can see.** A menu or a select held its full light
  for about 105 ms while its edge drew in, then vanished in a single frame at about
  130 ms; a popover was gone in about 135 ms; a tooltip lost a third of its light in
  its first frame and was gone in about 70 ms. Every floating surface now fades across
  its whole exit on one even curve, and no single frame takes more than a fifth of it.
  Menus and selects take about 220 ms to leave, popovers 250 ms and tooltips 120 ms,
  each shorter than its entrance. `Dialog` and a `Sheet` without detents close on the
  same curve, faster than they open (a dialog in about 180 ms, a sheet in 250 ms), where
  a dialog used to take as long to close as to open and a sheet front-loaded its slide.
  A `Sheet` with detents slides off on its own spring, in about 400 ms. The
  `--exit-curve` token carries the new curve: it was `var(--ease-out)`, that is
  `cubic-bezier(0, 0, 0.2, 1)`, and is now `cubic-bezier(0.3, 0.2, 0.7, 0.8)`.

- **A popover moves by fading and a short slide.** A `Popover` and a hover card grew,
  unsquashed and sharpened from a blur as they arrived, and shrank, squashed and blurred
  again as they left. They now enter and leave on opacity and their few pixels of slide
  alone. A `Toast` arrives the same way, since it shares the popover's register, and so
  does an element of your own that wears `.glass-reveal` with no `data-reveal` value or
  with `data-reveal="overlay"`. `--enter-overlay-scale` and `--enter-overlay-blur` are
  still defined, but they no longer shape these entrances; a site that tuned them for a
  popover or a toast should know they no longer apply there. A tooltip now fades in and
  out with no change of size; it used to shrink and squash as it left.
  `--enter-tooltip-scale` and `--enter-tooltip-blur` are still defined, but they no
  longer shape a tooltip.

- **A closing surface leaves the same way however you close it.** A `Sheet` with detents
  stopped shrinking at its smallest honest height and then vanished with half of it
  still on screen; it now slides the rest of the way past the edge before it is removed,
  however it is closed. Dragged down and let go, it jumped back up to its rung before it
  closed; it now carries on down from where the finger left it. Dragged toward another
  rung once it had settled on one, it jumped back to the rung it had left in the frame
  after the finger lifted, then sprang to the new one; it now springs on from where the
  finger left it, up or down, at the finger's speed. It also opens at its rung's size: it
  grew from a short strip at the foot of the screen to its rung, laying out its contents
  again on every frame, and now rises into place whole from past the edge. A `CommandDialog`
  dropped its list in the first frame of its close, so the plate fell to its search
  field before it faded; the list now stays until the dialog is gone. A pick no longer
  rewrites its query as the dialog closes, so rows that follow the query stay as they were
  while the plate fades, and the query clears once the dialog is gone. Menus no longer
  run keyframes to open or close: `glass-menu-grow` and `glass-menu-grow-up` gave way to
  a transition, so an opening menu can turn back, and `glass-menu-recede` and
  `glass-menu-recede-up` gave way to one for the close. All four are still defined for
  stylesheets that name them, but the two recede keyframes no longer hold full opacity
  until the last tenth of their clock; they now fade across all of it.

- **A surface turned back mid-way turns from where it is.** Closing a `Popover`,
  `DropdownMenu`, `Select` or `Toast` while it was still opening made it jump to fully
  open before it moved again, as did reopening a `Popover` or a tooltip while it was
  leaving. Each now carries on from the light it had. The popups' exits are transitions
  now, held for reka's presence by a keyframe that paints nothing (`glass-reveal-hold`),
  so they no longer run `glass-reveal-out`, nor `glass-reveal-out-reduced` under reduced
  motion or with `data-motion="off"`. Both are still defined, but `glass-reveal-out` has
  a new shape: its opacity reaches 0 at the end of its clock, where it used to reach it
  at 60%, so a stylesheet that names it now fades across the whole clock. A press on the
  trigger of a `Dialog`, `Sheet` or `Select` that is still leaving reopens it from where
  it stands, where the press used to be swallowed, and a press on the page behind a
  leaving `Dialog` or `Sheet` now reaches the page.

- **Tooltips fade in.** A tooltip appeared whole in one frame, and moving the pointer to
  a neighbouring trigger swapped one hint for the other at once. A tooltip now fades in
  and out on one even curve, and on a hand-off the outgoing hint fades as the incoming
  one arrives.

- **`ExpandableContainer` leaves the way it came.** Collapsing it swapped the fullscreen
  overlay for the in-page box in one frame, and its dim arrived the same way. The panel
  now shrinks and fades back out as the dim fades, and the content returns to its place
  only when that has finished. Closing it during its entrance, or reopening it during
  its exit, turns it from where it is, and a leaving overlay lets presses through to the
  page. While it leaves, the root keeps `data-state="expanded"` and the default slot's
  `fullscreen` prop stays `true`, since the content is still in the overlay; the root
  also carries a new `data-leaving` attribute for that stretch, so a style keyed on the
  state follows the content out. To turn back mid-way it runs on transitions now, so it
  no longer runs the `expandable-container-birth` and `expandable-container-arrive`
  keyframes; both are still defined for stylesheets that name them.

- **Reduced motion is a fade.** With reduced motion turned on, popovers, menus, selects,
  tooltips, dialogs, sheets and an `ExpandableContainer`'s overlay appeared and vanished
  in a single frame, a toast appeared in one (it already faded as it left), an
  `Accordion` or `Collapsible` region snapped open and shut, and the dock's fold jumped
  from one face to the other. Each now fades in and out over at most 200 ms on
  `--exit-curve`, an `ExpandableContainer` over 120 ms, and a toast's fade out keeps to
  200 ms as well. Nothing travels: a surface is in its place and at its size from the
  first frame, and a folding dock takes its new size at once while its two faces
  cross-fade. A pressed control shows its press by colour, not by size: a `Button`, a
  dock's seats, a menu or select row, a command palette's `CommandItem`, a pressable
  `Card`, a `SortableList` handle, the plate behind a `Dialog`'s close button and the
  `Select`, menu and popover triggers seated in a dock no longer shrink or stretch on a
  press, so what a trigger opens is placed against it at rest. A pressed glass `Button`
  (the primary and secondary emphases) darkens its plate a little. A pressed menu or
  select row or `CommandItem` takes a fill a step deeper than its highlight, under a
  finger as under a pointer. A pressed `Card` deepens its fill a step past its hover, a
  pressed `SortableList` handle fills behind its glyph, and the close button's plate
  keeps its size on hover as well as on a press. The `.interactive-item` utility class
  no longer shrinks what wears it to 97% on a press, so an element of your own that
  composes it keeps its size too, and anything pressed through `useLiquidPress` writes
  no `scale` unless it is given `respectReducedMotion: false`. The rule
  that stills motion under reduced motion now sits in its own cascade layer,
  `reduced-motion`, declared after `utilities`, as a plain declaration. Your own
  stylesheet's rule, such as `transition: opacity 144ms`, or a style set inline, now
  keeps its clock under reduced motion without `!important`, where glass's rule used to
  win even over `!important`. That works both ways: glass no longer stills your own
  unlayered or inline animations and transitions under reduced motion, movement
  included, so a site that relied on it to stop them needs a `prefers-reduced-motion`
  rule of its own. Utility classes are still stilled.

- **Surfaces say when they have finished leaving.** `Dialog`, `Sheet`, `Popover` (and
  its hover card), `DropdownMenu` (and `ContextMenu`), `Select`, `Tooltip` and `Toast`
  content now emit `leave-finished` once per close, after the last frame of the exit,
  and dispatch a DOM event of the same name from the content element that bubbles and
  is composed, so a listener on a shadow host hears it too, with the surface's kind in
  `detail.kind`. A close reversed by a reopen sends nothing; a surface unmounted before
  its exit ends sends it at the unmount. Clear whatever the surface shows on this event
  rather than on the close, and it stays on screen until it is gone.

### Fixed

- **A wide `SegmentedTabs` keeps round ends on a touch screen.** 11.1.0 raised a tab to
  the 44 px touch target, which makes the strip 50 px with its trim, but a strip wider
  than 20rem kept the bar's 12 px corners, so it lost the round ends the release
  promised. Under a coarse pointer the strip, its tabs and the selected plate are now
  round-ended at every width. The 50 px is intended: the target is the tab, and the
  strip carries its 3 px trim round it.

- **Selecting a `ToggleGroupItem` no longer moves its neighbours.** A selected item
  turned bold, which widened an item sized to its word and pushed the items after it.
  An item now keeps one weight; selection is its fill and its colour.

- **`scale-on-hover` no longer sticks after a tap.** On a touch screen a tap left the
  element lifted until the next tap elsewhere. The lift now applies only where the
  pointer can hover.

- **A dock run's selected plate no longer jumps under reduced motion.** Moving
  `aria-current` to another control in a dock moved the selected plate across the dock
  in one frame, about 167 px on a wide one. With reduced motion turned on, the plate now
  fades out of the old control and into the new one where they stand.

### Sizes

- The dock entry (`@mkbabb/glass-ui/dock` with every chunk it imports), gzipped: 38,673
  bytes in 11.0.2, 40,541 in 11.1.0 and 40,533 in this release. This patch adds nothing
  to it.
- The surfaces a dock opens grew with the leave event and the exits that turn back,
  gzipped, from 11.1.0: `dialog` 12,508 to 14,529 bytes, `select` 8,453 to 9,517,
  `popover` 8,663 to 9,385, `tooltip` 5,897 to 6,607 and `menu` 11,865 to 12,555.
- These entries also grew by more than half a kilobyte, measured the same way, from
  11.1.0: the root entry (`@mkbabb/glass-ui`) 104,776 to 108,751 bytes, `command`
  16,804 to 18,978, `sheet` 14,306 to 16,726, `tabs` 19,091 to 20,154, `easing` 36,889
  to 37,983, `motion` 12,599 to 13,544 and `toast` 5,093 to 5,879.

## 11.1.0 — 2026-11-15

A minor release. No API changes shape, so your code keeps working as it is. Two
undocumented route variables are gone with the slide they tuned: `--route-slide` and
`--route-world-slide` (the `lateral` entry below names what sets that travel now).

Most of what is new is yours to opt into, but these defaults change how a page looks
without you doing anything, and each has its own entry below:

- a dock control marked with `aria-current` always shows the selected plate, glyph
  controls included, and the plate glides when the current control changes;
- a dock glyph control's hover, press and `active` fills sit inside one rounded plate,
  the same one the selected plate fills, rather than filling the whole control;
- a `#persistent-end` control sits as far from the dock's other controls as a
  `#persistent` one, and in a vertical dock the space after a `#persistent` control is
  half what it was;
- the dock's paper grain is a fine dot field at the same faint strength;
- the `--radius-dock` token is now the stadium, so a box you round with it or with the
  `rounded-dock` utility gets fully round ends instead of a 16 px corner, and a
  `--radius-dock` your theme sets shapes the dock again;
- HandMark draws in your page's focal colour;
- the `.dark` class alone decides the theme;
- menus grow from their trigger instead of fading in;
- tables have rounded corners;
- `Collapsible` and `Accordion` no longer fade as they open and close;
- on a touch screen, `SegmentedTabs` are at least 44 px tall, so a row that holds them
  is taller;
- the `lateral` route transition swaps cards instead of fading and sliding;
- `Blob` paints into the space around its box instead of stopping at its edge;
- `useStagger` spaces a long series closer.

A few fixes below also change what you see, where the old look was a defect: a `Select`
with a wide trigger, a `Select` opened with the mouse, `Configurator` with its controls
on the left, the dock with reduced motion turned on, and the timing of HandMark's draw.

### Dock

- **A collapsed dock can show a glyph with a short reading.** Put an icon and a few
  characters in the `#collapsed` slot, such as a clock glyph with "Now" or a count, and
  the collapsed dock grows to fit them with round ends instead of clipping them. A single
  glyph still collapses to a circle, exactly as before.

- **The selected tab in a navigation dock now glides.** When the controls in a dock mark
  where you are with `aria-current` (a `RouterLink` does this for you, or set
  `aria-current="page"` on the current `DockControl`), the dock draws one selected
  plate and moves it from the old tab to the new one on the dock's spring, instead of
  switching instantly. It scrolls with the dock's controls, it stays on its tab when the
  dock sits inside something zoomed or scaled (a preview pane, a slide scaled to fit, a
  dialog that grows in as it opens), and with reduced motion turned on it moves in a
  single step. Controls that sit inside their own scrolling strip
  keep their own selected look. Glyph controls take part too: a glyph `DockControl` that
  carries `aria-current` now shows the selected plate, where before it showed one only
  with `active`, so a row of glyph `RouterLink`s gains one after upgrading. If you set
  `active` on a glyph nav control to show where you are, you no longer need it, since
  `aria-current` alone shows the plate; keeping both is fine, and the control shows the
  same single plate either way. While the gliding plate sits on a control, that control
  draws no selected fill, rim or shadow of its own (a `--dock-active-shadow` you set
  included), so the dock always shows one shape. The plate is the same size however the
  control became current, by click, tap, keyboard or a route change, and a glyph
  control's hover, press and `active` fills now sit inside that same plate instead of
  filling the whole control. If you style an active glyph control through the
  `--dock-active-*` variables with a border or a shadow, that border and shadow stay at
  the control's edge while the fill sits inset inside them; set `--dock-icon-padding: 0`
  on the control or a parent to bring the fill out to the border as before. If you retune the hover fill with `--dock-icon-hover-bg`,
  give it a colour: it now sets the fill's colour, so an image or a gradient there no
  longer paints. The plate also stays on its control when a page switches between
  left-to-right and right-to-left without reloading, and on a control that carries a
  `dir` of its own, such as a language switch.

- **`ScrollProgressRim` can draw progress on the border itself.** Pass
  `edge="border"` and the progress becomes the host's own border: a stroke the width of
  the border, running edge to edge and around the corners, filling from the leading side
  as the value grows. Nothing is drawn where it is unfilled, so at rest the host looks
  exactly as it did. Inside a `GlassDock` it matches the dock's border width and corner
  on its own. The stroke uses one colour, the first of `stops` if you pass them, and moves
  on the dock's spring (a single step with reduced motion). On a host that draws its own
  CSS border, set `--scroll-progress-rim-outset` to that border's width so the stroke
  covers it. The default `edge="inset"` track is unchanged.

  ```vue
  <GlassDock>
      <template #persistent>
          <ScrollProgressRim :value="progress" edge="border" />
      </template>
      …
  </GlassDock>
  ```

- **`--radius-dock` sets the dock's corner again.** The dock keeps its round ends by
  default, now through its radius token, which is the stadium: a new token,
  `--radius-stadium` (also the `rounded-stadium` utility), is a radius the browser clamps
  to half the box's shorter side, so it draws a circle on a square box and round ends on
  a wider one, where `--radius-circle` would draw an oval. If you prefer the rounded bar,
  set `--radius-dock: 1rem` on the dock or on any element around it, and the dock keeps
  that corner open, collapsed, standing vertically and while it opens and closes. The
  `rounded-dock` utility follows the same token.

  ```css
  .site-header {
      --radius-dock: 1rem;
  }
  ```

- **A collapsed dock can be just its always-visible controls.** Leave out the
  `#collapsed` slot and put a control in `#persistent` or `#persistent-end`, such as a
  theme toggle, and the collapsed dock is exactly that control, with its own icon, its
  own name and its own pressed state, and no "Expand dock" button beside it. If you pass
  the `#collapsed` slot only some of the time, say with a `v-if` on its template so a
  reading appears once data loads, the collapsed dock follows the slot: while you pass it
  the dock shows the "Expand dock" button, and while you don't, the always-visible
  controls stand alone. The dock looks at whether the slot is passed, not at what it
  renders, so put the condition on the slot's template rather than inside it. With
  controls in both slots, the leading ones come first and the trailing ones follow. The
  dock still opens the way `expand-on` says: hovering it with a mouse or trackpad opens
  it, and tabbing onto the control opens it from the keyboard, so Tab (or Shift+Tab, for
  a trailing control) carries you on into the rest of the dock. A touch screen has no
  hover, so there you press and hold the control to open the dock; a quick tap is the
  control's own.

  ```vue
  <GlassDock collapse="closed">
      <template #persistent-end>
          <DockControl aria-label="Dark theme" :active="isDark" @click="toggleDark">
              <MoonIcon />
          </DockControl>
      </template>
      …
  </GlassDock>
  ```

- **Pressing an always-visible control only presses it.** A click or tap on a control
  in `#persistent` or `#persistent-end` now does that control's job and nothing else:
  the collapsed dock no longer opens behind it. If hovering had already opened the
  dock, it closes as soon as the pointer leaves, instead of waiting out the usual pause.

- **Trailing controls keep their spacing.** A control in `#persistent-end` now sits the
  same distance from the rest of the dock as one in `#persistent`, in horizontal and
  vertical docks alike, so the dock's last control and the trailing one no longer touch.
  In a vertical dock the space after a `#persistent` control is now that same single
  gap, where before it was twice as wide.

- **With reduced motion turned on, the dock changes in one step.** Opening, closing,
  switching faces and pressing all land at once, with nothing sliding, growing or
  changing shape, and a face that is leaving disappears immediately rather than after a
  short hold. The corner that tightens while controls are hidden past the dock's edge
  holds still too; the half-visible control at the edge still shows there is more.

- **Resizing or rotating while the dock opens or closes is quiet again.** 11.0.2 could
  make the browser report "ResizeObserver loop completed with undelivered notifications"
  when the window was resized, or a phone rotated, while the dock was in the middle of
  opening or closing. The dock now takes its new size on the next frame, so the error
  no longer appears and the dock still lands at the right size.

### Motion and forms

- **Dragging a `Slider` sends one update per frame.** A fast pointer can deliver two or
  more moves between frames, and each one used to reach your `v-model`, so your code ran
  for values nobody saw. During a drag the slider now sends at most one
  `update:modelValue` per frame, always the latest value, and sends the last one before
  `valueCommit`, so the commit always matches where the pointer let go. Arrow keys, Page
  Up and Down, Home and End still update at once.

- **A `Slider` you drive from a clock no longer fights the hand.** If your code writes
  `modelValue` continuously, say a playback clock moving a scrubber, the slider now holds
  the value under the pointer from the moment it is pressed until it is released, and
  then follows your model again from where the hand left it, with no jump. Two new
  events tell you when the hand has it, so you can pause your clock: `grab` when a
  pointer takes the slider, and `release` (with the value it left) when it lets go.
  The same holds if your handler declines a value: during a drag the thumb stays with
  the hand and returns to your model when it lets go, and a key press you decline
  leaves the thumb where your model is.

  ```vue
  <Slider
      v-model="position"
      variant="scrubber"
      @grab="clock.pause()"
      @release="clock.resume()"
  />
  ```

- **`Collapsible` and `Accordion` open without fading.** The content grows to its own
  height and gives it back on close at full strength, so only its edge moves. The markup
  and the variables are the same as before, so styles and animations you wrote against
  the content keep working, and content you lay out as a grid or a flex row keeps its
  items exactly where they were. Padding you give the content now grows with the height
  too, rather than appearing whole on the first frame. To space a `Collapsible`'s
  content from its trigger, set `--collapsible-gap` on the `Collapsible` (for example
  `class="[--collapsible-gap:--spacing(3)]"`) instead of a `gap` on the root: the space
  is the content's top padding, so it opens and closes with it, where a `gap` appears and
  disappears in one frame. If you pad the top of the content yourself and leave
  `--collapsible-gap` unset, your padding stands exactly as before, wherever you declare
  it. If you set the gap too, your padding still wins when it is unlayered, a utility
  such as `p-4`, or in the `components` layer; a padding in an earlier layer, such as
  `base`, gives way to the gap.

- **Segmented tabs are easier to tap.** On a touch screen every tab in a
  `SegmentedTabs` strip is at least 44 px tall, and the strip grows to hold them, so a
  finger has a whole target. The tabs, the selected plate and the strip keep their round
  ends at that height. With a mouse or trackpad the strip is unchanged.

- **Menus grow from their trigger.** `Select`, `DropdownMenu` and the other menus no
  longer bloom and fade in. The list is laid out at its full size and opens from the edge
  facing its trigger, starting as a strip the trigger's height, so the rows stay still
  and sharp while the edge travels. Closing runs the same way back and lets go at the
  very end. With reduced motion turned on, a menu fades in and out quickly instead.

- **Chart entrances.** Three new classes animate the marks of a chart as they arrive,
  each on a spring the library already uses: `.viz-bar` grows a bar from its baseline
  (it never draws past its value, even as the spring settles), `.viz-mark` lands a point
  or glyph in place, and `.viz-ripple` opens a radial field from a point. Set `--i` on
  each mark and `--viz-n` on the series, and the cascade is spaced so a series of any
  length starts within one bar's growth. A bar that hangs from the top or runs
  sideways takes `data-viz-from="top"`, `"left"` or `"right"`. Once a bar or a ripple has
  landed it keeps no clip, so a focus ring, a label that overhangs it or a hover shadow
  shows whole. With reduced motion turned on, the marks are simply drawn.

  ```vue
  <g :style="{ '--viz-n': values.length }">
      <rect
          v-for="(v, i) in values"
          :key="i"
          class="viz-bar"
          :style="{ '--i': i }"
          …
      />
  </g>
  ```

- **`useStagger` spaces long series closer.** Without an explicit `delayMs`, it now uses
  the same spacing as the chart entrances: 80 ms apart for a short series, closer for a
  long one, so the whole cascade starts within the same short window. Pass `delayMs` to
  keep a fixed spacing.

- **Mounting a page full of controls is lighter.** Pressable controls no longer read
  the page's motion settings from computed style as they mount (the first control in a
  batch that mounts together reads the value and the rest share it, and the next batch
  reads it afresh, so a change to the page's motion speed is never missed), a press reads its element's motion weight once
  when it begins rather than on every frame, and a glass surface that samples the
  brightness behind it takes its first sample on the next frame, together with every
  other surface mounting at the same time, instead of inside the mount.

- **The `lateral` route transition is a card swap.** Moving between sibling pages with
  the `lateral` type no longer fades the page. The page you leave recedes slightly in
  place, and the new page slides in over it from the side it lies on, set by
  `--route-direction` (`1` forward, `-1` back). How far it travels is
  `--route-card-travel` (by default `min(6rem, 24vw)`), which takes the place of
  `--route-slide`. With no direction it simply settles into place. Everything outside the moving page changes at once, and with reduced motion
  turned on, nothing animates.

### Surfaces

- **A `Badge` can be just its mark.** `variant="bare"` draws no plate, no ring and no
  minimum width, so the badge is exactly the size of its icon, and the icon sits at the
  height of the capital letters beside it, in the colour of the surrounding text. Any
  label you put next to the icon in its own element stays as the badge's accessible name
  but is not drawn. It suits a tight spot such as a card title on a phone, where a full
  pill would crowd out the words it annotates.

  ```vue
  <Badge variant="bare">
      <Award />
      <span>Featured</span>
  </Badge>
  ```

- **Tables have rounded corners.** `Table` (and so `DataTable`) now sits in a rounded
  container on the quiet glass plate, with no border of its own. The corners clip
  everything inside them: the header row, the last row, a header you make sticky, and
  rows scrolled sideways, at either end. To give a table you write by hand the same
  corners, wrap it in an element with the `table-container` class. The container scrolls
  its table, so a sticky header sticks to the container's top; give the container a
  `max-block-size` for that. Inside a `Card`, a `Dialog`, a `Sheet` or any other glass
  surface, the table keeps its corners but draws no plate of its own, so the surface
  around it stays the one panel.

  ```html
  <div class="table-container" style="max-block-size: 20rem">
      <table>…</table>
  </div>
  ```

- **A `Select` with a wide trigger fits its list.** The list is at least as wide as its
  trigger and grows to fit its options, but never past the room between its left edge
  and the far side of the screen, less the usual margin. A trigger wider than 22rem now
  widens the list with it, where before every option lost its right edge and the
  highlight ran square into the list's border. The room is measured inside the page's
  scrollbar, so a list never slides under it. Menus and popovers follow the same rule.

- **Opening a `Select` with the mouse shows one highlight.** After a click or a tap,
  the checked option shows its highlight alone, without a keyboard focus ring around it.
  Press a key in the list and the ring comes back, and opening the list from the
  keyboard shows it as before.

- **`Configurator` keeps its stage wide with the controls on the left.** With
  `aside-side="left"`, the controls now take the narrow column on the left and the stage
  the wide one, as they do on the right. Before, the stage was squeezed into the controls'
  column. The reading and tab order are unchanged.

- **A popover can point at something that is not an element.** `PopoverContent` takes a
  `reference`: an element, or any object with a `getBoundingClientRect()` that returns
  where the anchor is on screen, such as the point under the pointer on a map. Placement,
  flipping at the viewport's edge and closing on an outside press all work as they do
  with a trigger, and you open it with `v-model:open` on `Popover`, with no
  `PopoverTrigger` needed. To move it, hand it a new object (a `computed` over your
  coordinates does this); it is placed again once per change and does nothing in
  between. The object's type is exported as `PopoverVirtualElement`.

  ```vue
  <script setup lang="ts">
  const anchor = computed<PopoverVirtualElement>(() => ({
      getBoundingClientRect: () => new DOMRect(point.x, point.y, 0, 0),
  }));
  </script>

  <Popover v-model:open="hovering">
      <PopoverContent :reference="anchor" side="top">{{ station.name }}</PopoverContent>
  </Popover>
  ```

- **Side sheets can lean in as they arrive.** Set `--sheet-enter-skew` to an angle (at
  `:root`, or on the sheet's class) and a sliding `SheetContent` starts its entry sheared
  by that angle and straightens as it settles, on the same spring as the slide, without
  leaning the other way as it lands. It
  defaults to `0deg`, so nothing changes until you set it, and with reduced motion
  turned on the sheet never shears. Sheets with detents grow rather than slide, and do
  not shear.

### Type and material

- **IBM Plex Sans ships with the library.** The upright and italic faces (Latin, every
  weight from 100 to 700 in one variable file each) are at
  `@mkbabb/glass-ui/fonts/ibm-plex-sans/`, declared in the new `styles/font-files`
  entry below. Point your text stack at it and delete any copy you host yourself:

  ```css
  @import "@mkbabb/glass-ui/styles/font-files";

  :root {
      --font-stack-text: "IBM Plex Sans", system-ui, sans-serif;
  }
  ```

- **Fonts as files.** The new `@mkbabb/glass-ui/styles/font-files` entry declares Plus
  Jakarta Sans, Fira Code and IBM Plex Sans with each face pointing at its WOFF2 file,
  instead of carrying about 131 KB of font data inside the CSS. Your bundler copies and
  hashes the files, and the browser downloads a face only when your text uses it. If
  your CSS goes through a bundler, import it in place of `styles/fonts`. To land the
  brand face in the first frame, preload
  `@mkbabb/glass-ui/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2` (the README
  shows how with Vite). `styles/fonts` is unchanged and still the right choice if you
  emit the sheet as it is, for example with a `?url` import, which does not copy the
  files a sheet points at. If you link the package with `file:` in development, add its
  `dist` folder to Vite's `server.fs.allow`.

- **The `.dark` class alone decides the theme.** Before, a page with no `.dark` class on
  a phone or computer set to dark mode painted some colours from the dark theme and
  others from the light one. The page root now asks the browser for the light scheme
  until `.dark` is applied, so the class you set is the theme you get, whatever the
  system setting. If you want to follow the system, set the class from
  `prefers-color-scheme`; the pre-paint script and `useGlobalDark` already do this for
  you.

- **The shadow tokens you can rely on are listed.** The README now names every shadow
  token you can set: `--shadow-color`, the five glass tier shadows and
  `--glass-shadow-capsule`, the three `--glass-under-shadow-*` casts, the cartoon
  stamps, the two dock shadows and `--shadow-dock-override`. Each is stable within a
  major version.

- **The dock's paper grain is no longer a page's largest paint.** Chrome and Safari
  counted the grain on the dock's plate as page content, because it was an image, so on
  a page with little else the grain became the Largest Contentful Paint and its timing
  followed the dock's entrance. The grain is now a fine dot field drawn with gradients,
  which browsers never count as content, at the same faint strength
  (`--glass-grain-opacity`). If you raised `--glass-grain-opacity` on a dock, you will now
  see a regular pattern of fine dots there instead of paper noise. If you set
  `--glass-grain-opacity: 0` on the dock for this reason, you can remove that line.

- **The blob's goo reaches past its box.** `Blob` no longer clips its own painting to its
  layout box, so the goo and the satellites that orbit wide paint fully into the space
  around it, as they were drawn to. A blob scrolled out of view still stops drawing
  entirely.

### HandMark

- **Marks draw in your page's focal colour.** With no `color`, an underline, strike or
  ring now paints in `--primary`, and a highlight takes the hue of `--primary`, instead
  of the text colour and a fixed yellow. Since `--primary` follows your theme, a mark
  in dark mode takes your dark accent on its own. Passing `color` works as before: a
  colour for a stroke, a hue number for a highlight. `color="78"` gives you the old
  yellow band back.

- **Marks wait until they are scrolled to.** Add `trigger="in-view"` and a mark holds
  undrawn until at least half of it is on screen, then draws in, so a heading further
  down the page draws when your reader gets there rather than while it is out of sight.
  It draws once; add `retrigger` to draw it again each time it comes back into view.
  Without `trigger`, a mark draws as soon as it mounts, as before.

  ```vue
  <h2>
      Plan the <HandMark shape="highlight" trigger="in-view">quiet season</HandMark>
  </h2>
  ```

- **The draw keeps the library's time.** Each line of a mark draws on the library's
  `present` spring (`--spring-present`), one line after another across a wrapped
  phrase, and it follows `--motion-tempo` like every other motion. A mark that is
  re-measured, for example when your fonts finish loading, keeps its place instead of
  drawing over again.

- **Reduced motion and print show the finished mark.** With reduced motion turned on,
  or when the page is printed, every mark is fully drawn from the first frame, including
  a `trigger="in-view"` mark that has not been scrolled to.

- **The draw stays smooth while your page is busy.** An underline, strike or highlight
  now draws by sliding a window open along the stroke, which the browser animates off
  the main thread. So a heavy mount or a long script that lands mid-draw no longer
  freezes the stroke halfway: it keeps drawing at its own pace. The finished mark looks
  just as it did. A ring still draws round along its own path.

- **Sequence your page on `drawn`.** A mark emits `drawn` once its last line has
  finished drawing, so you can bring in what follows it without polling its
  animations. With reduced motion, in print, or with `:draw="false"`, the mark is
  finished from the start, and `drawn` fires as soon as it mounts. A `retrigger` mark
  emits it again after each redraw.

  ```vue
  <h1>
      Plan the <HandMark @drawn="showPlate = true">quiet season</HandMark>
  </h1>
  ```

## 11.0.2 — 2026-11-15

A patch on 11.0.1. Nothing is removed or renamed. The Slider's thumb takes a new
default colour, and its magnifying lens during a drag is now opt-in, both described
below.

- **`useGlobalDark` takes a `storageKey`.** `darkModeSyncScript({ storageKey })` could
  read a key of your choosing in the page head, but the composable always read and
  wrote `vueuse-color-scheme`, so the two halves disagreed as soon as you changed it.
  `useGlobalDark({ storageKey })` now reads and writes the key you give it. Like
  `initialValue`, it is honoured on the first call only, and a later call that passes a
  different key throws.

- **With an `initialValue`, a toggle remembers the mode you chose.** A toggle that
  landed on the system's own scheme stored `auto`, so a reader who chose dark twice on a
  dark Mac opened the site in light the next morning on a light one. When you pass an
  `initialValue`, a toggle now stores `dark` or `light`. A stored `auto` still follows
  the system, and without an `initialValue` the toggle behaves as before.

- **A focused Slider shows its focus under forced colours.** Forced-colour modes, such
  as Windows High Contrast, drop every shadow, and the Slider's focus ring was a shadow
  on its track, so in 11.0.1 a focused Slider showed nothing there. Under
  `(forced-colors: active)` the focused track, and the focused thumb of a spectrum
  Slider, now draw a `Highlight` outline 2px out.

- **The Slider's magnifying lens during a drag is opt-in with `loupe`.** In 11.0.1
  every horizontal Slider raised a lens above the thumb while it was held and frosted
  the page around it. Inside a card that has its own backdrop blur, the frost covered
  the Slider's own row and the lens floated away from the value. A Slider now raises
  the lens, and frosts the page, only when you set `loupe`. Without it, holding a
  Slider changes nothing outside the control.

- **reka-ui 2.10.1 or later is required.** The peer range was `^2.0`, but the Dialog's
  overlay reads the dialog's `unmountOnHide`, which reka-ui added in 2.10.0, and a
  Popover's dismissal and focus return need 2.10.1. On an older reka-ui a modal Dialog
  threw as its overlay rendered. The peer range is now `^2.10.1`.

- **A Select keeps every row inside its plate.** With a trigger wider than 22rem, the
  list was forced to the trigger's width while its plate stopped at 22rem, so each row
  lost its right edge and the highlighted row ran square into the plate. Every anchored
  plate (Select, DropdownMenu and Popover) now follows one width rule: at least as wide
  as its trigger or anchor, up to 22rem for its own content, and never wider than the
  room the page lays out in, less the 16px edge. A reserved scrollbar gutter is no
  longer counted as room, and an anchored panel that fits is no longer narrower than
  its anchor on a phone.

- **Opening a Select with the mouse shows the highlight alone.** In 11.0 the selected
  row also drew the keyboard focus ring after a pointer open. Now the ring appears after
  a keyboard open, or as soon as a key is pressed in the list. The list's content
  carries `data-open-input` (`pointer` or `keyboard`) while it is open.

- **A page with a GlassDock no longer crashes Playwright's WebKit.** The dock's edge
  mixed two translucent colours that were each a mix themselves, a value the WebKit
  build Playwright ships cannot compute, so every page with a dock died in it (Safari
  was never affected). `--glass-border-floating` and `--glass-border-dock` are now
  written as `--foreground` at a strength rather than mixed with `transparent`, so the
  edge no longer mixes two mixes. Two new tokens hold the strengths,
  `--glass-edge-floating` (5%) and `--glass-edge-dock` (8%), and both hairlines keep
  their values, so the edge computes the same colour as before at rest, open and every
  step between. The edge still reads both tokens: if you set `--glass-border-dock`, it
  colours the open end, and if you set `--glass-border-floating`, it colours the folded
  end and the whole edge of a held or a static dock. If you coloured either end with
  `--dock-plate-expanded-border` or `--dock-plate-collapsed-border`, those still apply.

- **A static dock's controls sample no backdrop.** With `backdrop-mode="static"` the
  dock's plate already drew no backdrop blur, but an active control kept the capsule's
  own blur, which read as a lit disc in dark. The controls of a static dock now carry no
  `backdrop-filter` at rest, on hover, on press or when active. A live dock is unchanged.

- **The Blob stays a bead after a fast sweep.** A sweep, a drag or a release over a
  `Blob` could flash a flat square that filled its canvas for a moment, because the
  bounce fired again on every frame the pointer slowed and the kicks piled up. The
  bounce now fires once each time the pointer slows, and the body's swell is held
  inside its box. A still click looks as it did.

- **A dock's fold or expand lays out once a frame.** While it moved, the dock measured
  both of its resting sizes again on every frame, each time forcing the page through
  extra layouts, because the boxes the motion resizes also told it to look for a change
  in its host. The fold of an untouched `collapse="open"` dock cost about 245 layouts
  over 67 frames; it now costs one a frame. A host or content change during the motion
  is still measured on the frame it lands.

- **The dock waits six seconds before it folds.** After the pointer and focus leave a
  collapsible dock, it now stays open for six seconds instead of 3.6, so a reader who
  moves to the page for a moment finds it still open. A dock mounted `"open"` folds six
  seconds after mount. `DOCK_COLLAPSE_DELAY_MS` holds the new value.

- **In dark, a hovered, pressed or selected dock seat is lighter than the dock.** Its
  fill was the dark scheme's veil ink, which is deeper than the plate, so a seat you
  hovered or selected drew darker than the dock around it. In dark,
  `--dock-control-hover-bg`, `--dock-control-press-bg` and `--dock-control-active-bg`
  now lift toward `--foreground` (8%, 11% and 14%), on a live or a static dock. The light
  scheme is unchanged.

- **The Slider thumb takes a colour token.** The scrubber's thumb paints
  `var(--slider-thumb-bg, var(--foreground))`, so you can colour it the way
  `--slider-range-bg` colours the fill. Under forced colours it still paints `Canvas`.

- **PagerDots no longer stretches a bar across the rail on a one-dot step.** The worm
  read its dot size from the `--pager-dot-size` token's text, so `.75rem` counted as
  0.75 px and the bridge between two dots drew many cells long, reading as a jump. The
  worm now measures the dot from its own box, so a step to a neighbour draws a bridge
  no longer than the gap plus one dot, whatever unit the token is written in.

- **A vertical wheel over a horizontal dock scrolls the page.** A dock's run contained
  overscroll on both axes, so a vertical wheel over a horizontal dock whose seats
  overflow stopped at the dock and the page did not move. The run now contains
  overscroll on its own scroll axis only (`overscroll-behavior-x: contain` on a
  horizontal run, `-y` on a vertical one), and the other axis passes to the page.

- **A dock pinned to an edge opens and closes from that edge.** A vertical dock with
  `anchor="start"` whose page hides its open content on the closed face
  (`.collapsed:not([data-morphing])`) shrank toward its middle as it closed, and as it
  opened its crest drew above the plate and its foot flashed at the page's corner. A
  close now starts from the open size it leaves, so the top edge and the crest hold
  and the bottom edge travels. A region that differs in size between the two faces
  holds the dock's own anchored edge rather than its centre, and a region that was
  hidden on the closed face appears where it rests. Centred docks move as before.

- **Every dock seat is a capsule.** 11.0.1 gave the icon control a corner of half its
  size; dropdown and select triggers and tab-shaped seats still rounded to
  `--radius-pill` (1rem), so on a 36 to 40px seat their hover, open and selected plate
  had flat sides. Their corner is now the icon control's,
  `calc(var(--dock-control-size) / 2)`, which the browser clamps to half each seat's
  own height. `--dock-control-radius` still sets the corner for all of them.

- **A control you place in a dock keeps its own transitions.** The dock gave every
  control placed directly in its run a transition for the seat's width, and that
  replaced the control's own list, so its hover and press tweens snapped. The seat's
  transition is now a default under the control's: a control that declares a
  `transition` keeps it. To have such a control tween its width when it becomes the
  open seat, add `inline-size` (`block-size` in a vertical dock) to its list, as the
  dock's own controls now do. While the dock folds or unfolds it sets its controls'
  opacity and scale on every frame, and their own transitions resume once it settles.

- **The Slider's thumb fills the track.** The thumb was a smaller disc inside the fill's
  round end, off its centre, and the spectrum's handle was a thin bar whose corners
  stood outside the track's round ends. Now the track, the fill and the thumb share one
  height and one radius, half that height: the thumb is a circle as tall as the track,
  centred on the fill's round end at every value and on the track's round end at the
  minimum and maximum, in both orientations, inverted and right to left, at every
  size. The spectrum's handle is a ring of the same height with the gradient showing
  through. `--slider-thumb-size-sm`, `-md` and `-lg` no longer resize a scrubber's
  thumb: set `--slider-track-height-sm`, `-md` or `-lg` instead. The thumb size still
  sets the spectrum's taller track.

  Because the thumb now fills the track, at the minimum it covers the fill entirely and
  the fill no longer shows as a rim around it: the thumb itself marks the value there.
  So that it reads against both the fill and the empty track, its default colour moves
  from `--card` to `--foreground`: a dark thumb in the light scheme and a light one in
  dark. Set `--slider-thumb-bg` to choose another.

## 11.0.1 — 2026-11-12

A patch that brings the 10.1.5 fixes forward onto 11.0. If you saw the dock's hover
plate turn into an oval around a labelled control, or one end of the dock go square
while nothing was hidden, this is the release that fixes both. Nothing is removed or
renamed. Several token values move, each because the token is the fix: on the stadium
dock `--dock-cap-rest` goes from `--radius-dock` (16px) to half the dock's thickness
(its height when horizontal, its width when vertical), and `--dock-cap-cut` from `--radius-xs` (4px) to `--radius-card` (16px); a dock
control's default corner goes from `--radius-circle` (50%) to half the control size;
under `(pointer: coarse)`, `--control-text` and `--control-text-sm` go from the 1.5x
comfort scale to a 16px floor and to 6/7 of it; in dark, `--shadow-color` goes from the
foreground to the page ground, deepened; the Slider's default fill in dark goes from
`--glass-capsule-warm` to the foreground at 22%; and a static-backdrop dock's plate
sets `--glass-level` to 1 instead of inheriting the dock's 0. Three tokens are new:
`--icon-label-gap` (0.25rem), `--field-text-floor` (0px, or 16px under a coarse pointer)
and `--value-mark-inset` (0px). The dock now writes two measured properties on its root,
`--dock-plate-cross-px` and `--dock-run-room-block`, and sets a `data-run-fits`
attribute on the root when every control in its run fits.

- **The stadium dock is round at both ends, in every posture.** In 11.0.0 the stadium
  dock rested on `--radius-dock`, a 16px corner, and its scroll cue cut the corner to
  4px on whichever end still had controls past it. The cue ran even when nothing was
  hidden, so a dock with everything showing could still rest with one square end, and a
  collapsed dock with a control beside its summary often showed it. Now the corner is
  half the dock's own thickness, its height when horizontal and its width when vertical
  (read from the plate's box, so it is a true circle, never a percentage), at rest,
  collapsed, open on a narrow layer and on every frame of the open and close animation.
  Until the dock's script has measured itself, as on a server-rendered page before it
  hydrates, the corner is worked out from the same density tokens the dock is laid out
  by, so the first paint is already round. While the dock opens or closes, its box is
  stretched along the dock's length, and the corner is now drawn to cancel that stretch,
  so the end stays a circle instead of flattening for the length of the animation. The
  dock's own box takes the same corner, so its edge highlight follows the curve. The cue now runs only when controls really are hidden,
  and when it does it cuts the corner to 16px. A one-control collapsed dock is still a
  circle; one with a control beside its summary is a capsule. On the stadium shape
  `--radius-dock` no longer sets the corner; the rounded and card shapes are unchanged.

- **A labelled dock control's hover and pressed plate is a capsule.** The default
  corner of `DockControl` was `--radius-circle` (50%), which is a circle on an icon
  but an oval on anything wider, such as a compact control with a label. The default is
  now half the control size, which the browser clamps to half the shorter side: still a
  circle on an icon, and a capsule on a labelled control. `--dock-control-radius` still
  overrides it.

- **A collapsed dock hides nothing.** The folded dock keeps its full layer laid out
  behind the summary, and that layer could still scroll, which drove the corner cue on
  a dock you could not scroll. While collapsed, that layer is no longer a scroll
  container and the cue is off. A hidden, wider layer inside a `DockLayerGroup` no
  longer gives a fitting dock something to scroll either.

- **Keyboard focus keeps its whole ring at the dock's edge.** The dock reserves room for
  the focus ring at each end of its run, and when every control fits, that room shrinks
  to fit, never below the ring itself, so a focused first or last control shows its full
  ring and the dock does not scroll. A vertical dock within about 8px of fitting can
  still cut a focused end control's ring by up to 4px. That room is measured the same
  way whether the dock is open or folded, so a dock you reopen while it is still closing,
  as the window changes width, takes its final width at once instead of holding a few
  pixels too much for a frame. Focusing a control inside a `DockLayerGroup` now scrolls
  that control into view rather than the group.

- **A collapsing dock's controls hold still in WebKit.** About one collapse in five on
  touch, every control jumped by the run's full scroll distance as the collapse began.
  The dock now keeps the scroll position it was showing.

- **A static dock's plate takes your veil colour.** With `backdropMode="static"` the
  plate ignored `--glass-veil-ink`. It now paints the veil over an opaque card colour,
  so your ink shows and nothing behind the dock shows through.

- **A tap leaves no hover behind.** On touch screens, hover styles stuck to the last
  control you tapped. Dock controls, dock triggers, the layer switcher, the
  DarkModeToggle and the glass capsule's hover highlight now apply their hover look only
  on devices that can hover.

- **Keyboard and press fixes for the folded dock.** The folded summary shows the dock's
  own round focus ring instead of the browser's square one. Tabbing onto it opens the
  dock and moves focus to the first control, as Enter does. A dock mounted with
  `collapse="open"` now folds after its idle time even if nobody touches it, and every
  press inside an open dock starts that time again, so it never folds under a finger
  that is scrolling it. A press
  made while the dock is opening now activates its control when you clicked the folded
  dock to open it, when something else opened it, or when you moved more than 6px to
  aim. Only a press on the exact spot where a hover opened the dock still waits for the
  dock to settle, since the control under the pointer changed without you aiming at it.

- **The Slider shows its thumb at the minimum and maximum.** The thumb is now a disc of
  `--slider-thumb-size` that stays inside the track, and the fill always reaches its
  centre: one thumb wide at the minimum and the full track at the maximum, horizontal,
  vertical and inverted. Value marks and the loupe line up on the thumb. A disabled
  Slider dims the thumb with its fill. The fill now sits in a `.slider-lane` element
  inside the track. In dark, the default fill is a calm foreground tint instead of a
  warm brown; a `--slider-range-bg` you set still wins.

- **Touch keeps control text at 16px.** On a coarse pointer, inputs and picker rows were
  scaled to 21px. Control text is now at least 16px, small control text at least about
  14px, and text fields (`Input`, `Textarea`, `NumberField` and the input bar) never go
  below 16px, so iOS does not zoom.

- **Smaller fixes.** Menu items and sub-menu triggers leave a 4px gap between icon and
  label. Disclosure triggers (Collapsible, Accordion) show the standard 2px focus outline
  instead of a faint shadow. In dark mode, shadows are never lighter than the ground they
  fall on, so glass no longer glows at its edges. Table row and header borders use
  `--border`. A `SegmentedTabs` is its own stacking context, so a fixed header with
  `z-index: 1` paints over it.

## 11.0.0 — 2026-11-09

A major release. It brings in everything from 10.1.3 and 10.1.4 below, and adds a
quieter dock and tab register, per-figure docks, lighter entry bundles and a single
dropdown system. Most consumers change a few imports and nothing else. The breaking
changes come first, each with what to do.

### Breaking changes

- **`DockTrigger` has its own subpath.** It no longer ships in `@mkbabb/glass-ui/dock`,
  so a page that renders a dock no longer bundles the select, popover and menu triggers
  until it uses one.

  ```diff
  - import { DockTrigger } from "@mkbabb/glass-ui/dock";
  + import { DockTrigger } from "@mkbabb/glass-ui/dock-trigger";
  ```

- **The right-click menu is its own root, `ContextMenu`.** `DropdownMenu` loses its
  `trigger` prop and the `MenuTrigger` type is removed. The parts (`DropdownMenuTrigger`,
  `DropdownMenuContent`, `DropdownMenuItem` and the rest) are unchanged and work under
  both roots. A page that only uses click menus no longer bundles the context-menu code.

  ```diff
  - import { DropdownMenu } from "@mkbabb/glass-ui/menu";
  - <DropdownMenu trigger="context">…</DropdownMenu>
  + import { ContextMenu } from "@mkbabb/glass-ui/menu";
  + <ContextMenu>…</ContextMenu>
  ```

- **The token `--scale-hover-dock` is deleted.** Dock controls no longer grow on hover;
  a hover changes the fill and the highlight only, and a press keeps its spring. If you
  set or read the token, delete that declaration. There is nothing to replace it with.

- **`DockBackdropMode` is now `BackdropMode`, from `@mkbabb/glass-ui/axes`.** The same
  `"live" | "static"` union now also types `Card` and `Surface`.

  ```diff
  - import type { DockBackdropMode } from "@mkbabb/glass-ui/dock";
  + import type { BackdropMode } from "@mkbabb/glass-ui/axes";
  ```

- **Selections glide and no longer stretch.** `SegmentedTabs` and the dock's layer
  switcher move one indicator at its own size. These are removed from
  `@mkbabb/glass-ui/motion-core` with no replacement; delete the argument or import:
  the `deform` option and the `SelectionDeform` type, `squishOnTravel` (on both
  `useSelectionIndicator` and `useSelectionGroup`), the `activeValues` option of
  `useSelectionIndicator`, the `onSelect` option of `useSelectionGroup`, and the
  constants `DEFAULT_INDICATOR_MAX_STRETCH` and `INDICATOR_RELEASE_AT_ARRIVAL`. The
  tokens `--tab-indicator-max-stretch` and `--eyeglass-span-max`, and the
  `data-eyeglass-wake` and `data-eyeglass-clamped` attributes, are gone; delete any
  declaration or selector that names them.

- **`--radius-pill` is `1rem`, and circles use the new `--radius-circle` (`50%`).** A
  box up to 32 px tall still looks like a full pill; a taller one shows 16 px corners.
  If you used `--radius-pill` (or `--radius-control`, `--radius-tab`, `--radius-badge`,
  `--radius-dock`) to draw a circle on a box taller than 32 px, switch to
  `--radius-circle`.

- **Wide or wrapping controls now take bar corners.** A `Button`, `ToggleGroupItem` or
  `SegmentedTabs` whose label wraps, that is taller than its size, or that is wider than
  20rem carries `data-shape="bar"` and the new `--radius-bar` (12 px). If your CSS keyed
  on such a control's round corner, select `[data-shape="bar"]` instead.

- **`DropdownMenu` is non-modal by default.** The page behind an open menu stays
  scrollable and clickable. Pass `modal` where a menu must make the page inert.

- **Modals hold the page on `<html>`, not `<body>`.** While a `Dialog`, `SheetContent`
  or `CommandDialog` is open, `<html>` carries `overflow: hidden` and `<body>` keeps its
  own overflow and padding. The `--scrollbar-width` property and the `padding-right` on
  `<body>` are gone; the root's `scrollbar-gutter: stable` keeps the layout still. To
  detect an open modal, read `document.documentElement.style.overflow` instead of
  `document.body.style.overflow`. `ExpandableContainer` locks `<html>` too.

- **`SelectContent` sits 4 px from its trigger through `sideOffset`.** The old
  translate nudge by side is gone; drop any CSS that offset
  `[data-slot="select-content"]` by `data-side`. Below 30rem a select opens as a bottom
  sheet at full width (`data-form="sheet"`).

- **Component styles load with their component, and `dist/glass-ui.css` is removed.**
  Each component's script imports its own stylesheet, so a bundler loads it with the
  component and `@mkbabb/glass-ui/styles` carries only the shared layer. A bundled app
  needs no change. Two cases do:
  - Markup that uses glass class names without rendering the component (copied markup,
    server-rendered HTML) loses those rules. Render the component or import its module.
  - Code run in plain Node that imports a component subpath or the root now meets a
    `.css` import. Let your test runner transform glass-ui (in vitest, set
    `server.deps.inline: [/@mkbabb\/glass-ui/]`) or register a loader that maps `.css`
    to an empty module. Composable and utility subpaths are unaffected.

  `./styles.css` now holds only the three shared track registers, and
  `components/_shared/field/control.css` is no longer published (its rules ship with
  the field components).

- **The aurora's still ground follows the palette, not the nuclei.** Moving nuclei
  moves the live field only; to change the still ground, change the palette or the
  field's shape. `.aurora-placeholder` is now two layers that cross-fade; select
  `[data-aurora-ground-active]` for the visible one.

### New

- **`GlassDock` can serve one dock per figure.** With `expandOn="press"` the dock opens
  only on a press or Enter/Space on its summary, and Escape, a press outside or focus
  leaving it closes it again. `anchor="start"` or `anchor="end"` writes `data-anchor` to
  the root so your own CSS can key on it, and it does nothing more. It does not move the
  dock or change how it opens. The dock always grows from the edge your layout places it
  at, so to keep its end edge still, place it at the end of its row with a wrapper sized
  to its content. A dock your layout centres grows on both sides, whatever `anchor` says.
  `collapsedLabel` names the summary for screen readers, for example "Tools for Fund
  balance by year". The new types `DockExpandOn` and `DockAnchor` describe the first two.
- **`Card` and `Surface` take a `backdropMode` prop.** Set it to `"static"` for a plate
  that sits over a still background: the plate keeps its colour, edge and rim and skips
  the backdrop blur. The default, `"live"`, behaves as before.
- **`@mkbabb/glass-ui/aurora` exports `STILL_FIELD`.** Spread it last over a field
  config to stop the drift and the moving grain, and the field paints once and rests.
- **The aurora module also exports `auroraGroundKey(config)`,** and the GPU substrate
  options accept an optional `prepare(backend)` callback.
- **A new token, `--hover-ink-mix` (45%), sets how far an inactive label moves toward
  the foreground colour on hover.**

### Fixes

- A closed dock with a control beside its summary keeps the rounded-bar corner instead
  of drawing an oval; a one-cell closed dock stays a circle.
- A collapsed dock's scroll progress rim fills the pill again.
- Clicking the active tab no longer throws the tab indicator across the strip, a drag
  follows the pointer exactly, and a drag released where it started finishes cleanly.
- A long command palette keeps every group's height and scrolls the list.
- A dock menu or select at phone width opens as an opaque sheet, so the page no longer
  shows through its rows.
- A closed sheet lets go of the page the moment it leaves the screen, so the next tap
  or scroll works at once.
- Closing a sheet or dialog returns focus without scrolling the page.
- A side sheet stays fixed to the viewport inside a consumer cascade layer, and a select
  list is as tall as the room it opened into.
- A dock opened by its owner, by a press inside it, or by touch takes taps while it
  grows; a vertical dock's controls are clickable from the first frame of its expand,
  and a wheel at the end of an expanded dock no longer scrolls the page in Firefox.
- Toggle groups, chips and tabs no longer scale on hover or press.

### Smaller and faster pages

- The aurora loads its WebGPU or WebGL engine only when that backend starts:
  `aurora.js` drops from about 204 KB to 27 KB.
- The aurora's still ground is encoded once per palette instead of on every change.
- A dock's live backdrop sampling runs only when something behind it changes, not on
  every frame.
- A button at rest reads no computed style, which trims load time on pages with many
  controls.
- A dock mounts without a forced layout, and a changing dock label measures on the next
  frame instead of mid-update.
- With styles split by component, a typical Tailwind entry's CSS is about 70 KB smaller
  before compression (353 KB to 283 KB), and
  the utility sheet now carries glass's own utilities (`shadow-cartoon`, `glass-plate`
  and the rest) so they no longer depend on a source scan.
- Installed TypeScript consumers no longer see stylesheet imports in the declarations.

## 10.1.5 — 2026-11-12

A patch for five paint defects value.js reported from color.babb.dev, keyframes.babb.dev
and fourier.babb.dev on 10.1.4 (records: `docs/tranches/BL/audit/INBOUND.md` O-129 rows
1, 2, 5, 6 and 7; `docs/release-10.1.5/implement.md`). No public API is removed or
renamed. Five token values move, each because the token is the cure: `--dock-cap-rest`
on the pill (`50%` to half the plate's measured cross extent); under
`(pointer: coarse)`, `--control-text`/`--control-text-sm` (the 1.5x comfort scale to the
16 px floor and to 6/7 of it); the dark arm's `--shadow-color` (the foreground to
the page ground deepened, O-182); the Slider's default `--liquid-fill-tint` in dark
(`--glass-capsule-warm` to the foreground at 22%, O-167); and `--glass-level` on a
static-backdrop dock's plate (the root's inherited 0 to 1, O-157). Two tokens are new, `--icon-label-gap` (0.25rem) and
`--field-text-floor` (0 px, 16 px under a coarse pointer). The dock publishes on its root four new
measured properties, `--dock-plate-cross-px`, `--dock-seat-max-inline-px`,
`--dock-seat-max-block-px` and `--dock-run-room-block`, and a `data-run-fits` attribute
(`.glass-dock[data-run-fits]`).

- **The dock pill's corner is a circle at rest (O-129 r1).** The cut-cap keyframes
  rested at `--dock-cap-rest: 50%`. A percentage radius resolves per axis, so whenever
  the scroll timeline was active a 188x60 plate painted 94x30 px corners, an ellipse
  inside the ring. The rest is now a length, half the plate's cross extent, which
  `useDockExpandedSize` publishes as `--dock-plate-cross-px` from the plate's own
  ResizeObserver border box (block size on a horizontal dock, inline size on a vertical
  one). The stadium plate also rests at that length when nothing scrolls. The timeline
  was armed by 2 px of reach that was not there: a hovered seat's `scale: 1.1` grows its
  box 2.2 px past its layout box, and the run counted that as scrollable overflow. The
  run's content-box reserve, already on the block axis, is now on both axes and covers
  the hover ink plus the ring, which scales with the seat (6.6 px), so a keyboard-focused
  seat under the pointer keeps its whole ring. Its scroll padding adds the reserve back, so
  every snap rest and reach anchor keeps its offset. A run that hides nothing now has
  nothing to scroll.

- **A collapsed dock is a circle (O-129 r2).** The collapsed dock's full pane stays laid
  out behind the summary and still scrolls, so the cap timeline cut the collapsed
  plate's trailing corners to 16 px (`50% 16px 16px 50%`). A collapsed dock's run is
  not the visible run and hides nothing, so under `.collapsed` the plate's and the run's
  cut-cap animations are off (as they are on any run whose seats fit) and the plate
  paints its rest corner. An inactive timeline alone did not do it: it holds what it
  last resolved, so a collapse from a scrolled run sealed lopsided. The idle full pane
  is also no longer a scroll container (`overflow: clip` while it is neither active nor
  leaving), and a layer group's idle face (neither active nor leaving) clips its own
  overflow, so a wider hidden face no longer gives a fitting run a scroll range
  (O-205). The leaving face is not clipped, so its crossfade paints as before.

- **A keyboard-focused seat keeps its ring at the fit edge (O-201).** The run's
  reserves yield to the room its seats leave, so a dock a few pixels short of its
  content has nothing to cut. They yielded down to zero, which cut a focused first or
  last seat's ring by up to 4 px at the fit edge. On a horizontal run the two reserve
  boxes now yield down to `--dock-ring-reserve`: `data-run-fits` means only that the
  seats' span fits the port, so a run whose seats show rests round, and with less than
  a ring's room at each end it scrolls at most the difference, which reach uses to
  bring a focused end seat's whole ring into view. A vertical run keeps its padding
  yield (each end's reserve is the smaller of the reserve and half the room the seats
  leave, `--dock-run-room-block`), so in the 8 px above its fit edge a focused end
  seat's ring is still cut by up to 4 px; 10.1.4 cut 4 px at every height under that
  edge. Reach now measures a seat inside a `DockLayerGroup` by its own box, not the
  group's, so a focused seat at a face's end is brought into view on a run that does
  not fit; and a reach that needs no travel stops a glide still running toward an
  earlier seat. No token value moves.

- **A collapsing dock's seats hold still in WebKit.** Between the posture swap and the
  morph's first frame the dock lays out once without its reserved box, so a run that
  does not fit grew and shrank back, and WebKit re-snapped it to its scroll end on that
  return: in about one collapse in five on a coarse pointer, every seat jumped by the
  run's whole scroll range as the collapse began. The morph now reads the run's scroll
  before the swap and gives it back to the leaving run once the first frame's layout
  is set.

- **A static dock's plate takes the consumer's veil (O-157).** Under
  `backdrop-mode="static"` the plate inherited the dock root's `--glass-level: 0`, so
  the veil recipe resolved to bare `--card` and the consumer's `--glass-veil-ink` never
  reached it. The plate now declares `--glass-level: 1` and paints the live plate's veil
  over an opaque `--card` ground, so the ink reaches it and nothing behind the dock
  shows through. The root keeps `--glass-level: 0`, so every other glass surface in the
  dock stays at its solid endpoint.

- **A disclosure trigger's keyboard ring is the house outline (O-207).** The
  CollapsibleTrigger and AccordionTrigger focus rule set `outline: none` and painted the
  30% `--focus-ring-shadow`, about 2:1, and took the ring off a trigger that also
  carries `.focus-ring`. It now paints the `.focus-ring` outline (2 px, the perimeter
  ink, about 3:1).

- **A tap leaves no hover behind (O-161).** On touch, `:hover` sticks to the tapped
  element, so a dock seat kept its hover fill and lift after a tap, and the
  DarkModeToggle its hover tint. The hover arms of the dock's icon, tab, trigger and
  switcher seats and of the DarkModeToggle now sit under `@media (hover: hover)`.

- **The folded dock's keyboard ring follows the pill (O-162).** The summary face painted
  the browser's square focus ring inside the round plate. It now takes the dock seats'
  ring on the plate's rest corner.

- **Tab onto a folded dock opens it (O-177).** Keyboard focus reaching the summary
  expands the dock, as focus anywhere in it does, and hands focus to the first seat, as
  Enter does. The collapse's own focus hand-off and a pointer press on the summary do not
  count as a reach.

- **A press aimed at the opening dock activates (O-177).** The guard against a press
  racing the expand swallowed every press while the morph ran. A press made by a click on
  the folded face, or one the pointer travelled more than 6 px from its position at the
  expand to make, was aimed at the new layout, and now activates its seat once.

- **A dock that mounts open idles (O-176).** `collapse="open"` armed the idle window only
  when the pointer or focus left, so an untouched dock never folded. It now arms the
  window at mount.

- **The Slider's thumb shows at min and max (O-129 r5).** The scrubber painted no thumb
  and a fill of `value x track`, so at the minimum there was a bare track and at the
  maximum an inert full bar. The thumb is now a disc of `--slider-thumb-size`, inscribed
  in the track (the size rungs still take `min(thumb, track)`), painted like the switch
  thumb. The fill rides a lane one thumb diameter shorter than the track and reaches one
  diameter past it, so it is `thumb + value x (track - thumb)` wide: one thumb at min,
  the whole track at max, and the thumb always sits in its leading end, inverted and
  vertical included. Value marks and the loupe's value point sit on the thumb's centre
  at their value, and a disabled scrubber dims its thumb with its fill. The spectrum
  variant is unchanged. The fill is now wrapped in a `.slider-lane` element inside the
  track.

- **The dark Slider's fill is neutral (O-167).** In dark, every Slider and loupe filled
  with `--glass-capsule-warm` (`oklch(0.42 0.06 75)`), a floor colour that read as a
  brown stain on a dark dock plate. The default fill is now `--slider-fill-ink`, which
  stays `--glass-capsule-warm` in light and is the foreground at 22% in dark, quieter
  than the thumb. A consumer's `--slider-range-bg` still wins in both themes.

- **Touch keeps control type at 16 px (O-129 r6).** The coarse-pointer arm set
  `--ui-scale: 1.5`, and `--control-text` multiplied it into the type, so the
  `.input-bar` field and the picker rows painted 21 px in a 54 px bar at 390 px. Under
  `(pointer: coarse)` `--control-text` is now `max(fluid base, 1rem)`, with the comfort
  scale left on the box, whose heights are unchanged, and `--control-text-sm` is
  `max(fluid base, 1rem x 6/7)`, so menu labels, shortcuts and small buttons stay the
  quieter rung on touch. The iOS no-zoom floor binds text fields: `.input-pill`,
  `.input-bar-field` and `.field-control` (Input, Textarea, NumberField) read the new
  `--field-text-floor`, 16 px under a coarse pointer, so a small field still paints 16 px.

- **A menu item's icon stands off its label (O-129 r7).** `.menu__item` and
  `.menu__sub-trigger` had no gap, so a bare icon component sat flush against its label.
  Both now take `gap: var(--icon-label-gap)`, the 4 px the dock trigger family already
  painted. The dock trigger reads the same token as its fallback.

- **No light halo around glass in dark (O-182).** The root's `--shadow-color` is the
  foreground, which under `.dark` is a light ink, so every elevation shadow cast light
  on the night ground. The dark arm's `--shadow-color` is now the page ground deepened,
  never lighter than the ground it falls on. Light mode is unchanged.

## 10.1.4 — 2026-11-04

A patch for two defects sci-report reported live from the Gregg Museum dashboard on
10.1.3 (records: `docs/tranches/BL/audit/INBOUND.md` O-119, items (g) and the `@page`
half of (f); `docs/release-10.1.4/implement.md`). Each cure is small and internal. No public
API is removed or renamed, no token value moves, and a consumer has nothing to change.
Gregg can delete both workarounds.

- **`useResizeObserver` dispatches the platform's first observation, so a responsive
  `DataTable` learns its width on mount (O-119 g).** `observe()` seeded the last
  width and height from a synchronous `getBoundingClientRect()` right after
  `ResizeObserver.observe`. The platform's initial observation, delivered after
  layout, then read the same size and fell under the threshold, so it was dropped. A
  caller heard nothing until the element's size changed. `DataTable` took its card
  projection from that callback, so a phone loaded the wide table. Gregg nudged its
  table's width by 1 px after mount to force a second observation. The seed is
  deleted. The last width and height start at `NaN`, which no reading equals, and
  return to it on `disconnect`, so the first observation of each element always
  dispatches, through the rAF batch as before. `DataTable` keeps its `width > 0`
  guard, so an unlaid-out root still projects nothing. The other callers (the glass
  backdrop sampler, the fading-scroll measure, the pager worm's seat, the dock
  crossfade's peak, the demo's virtual window) recompute idempotently, and each
  already measures on mount, so the extra dispatch repeats that measure.
  `DataTable` now also settles in a content-sized host (an inline-block, a flex item,
  an `auto` grid track, `fit-content`). There its root is as wide as the projection it
  renders. With a long column label and long values the table is narrower than
  `cardBreakpoint` and the cards wider, so each projection's width asked for the other
  and the two alternated every frame, from mount (at 10.1.3, from the first size change
  after mount, such as rows arriving). A projection change now measures the root it
  rendered, and a width that would take the projection straight back is held. Only a
  different width decides again, so each size change from outside swaps the projection
  at most once.

- **Only a deck prints at slide geometry (O-119 f, the `@page` half).** The deck's
  print block in `capture.css` declared an unnamed `@page { size: 1280px 720px;
  margin: 0 }` and reset `html`, `body` and `#app` with `print-color-adjust: exact`.
  That stylesheet reaches every importer of the library's styles, so any page that
  printed came out on 1280x720 sheets with its margins zeroed. The page is now named,
  `@page deck`, and only a page with a deck takes it: `[data-slot="deck-stage"]`,
  `html` and `<body>` take `page: deck`, and the document resets apply, only under
  `:root:has([data-slot="deck-stage"])`. A page without a deck prints on the reader's
  own paper with its own margins. The document takes the page as well as the stage
  because a named page starts a sheet only from a box in normal flow. A stage inside
  a modal `<dialog>`, the library's own `Dialog` (a fixed plate), or any fixed or
  absolute overlay is not one, and it still prints at slide geometry. As at 10.1.3,
  every sheet of a deck page is a slide sheet, prose before the deck included. A
  consumer's own `@page` (Gregg's print margin) sets the paper of its pages without a
  deck and no longer reaches a deck's sheets. At 10.1.3 it resized and re-margined them.
  The `size` and `margin` of `@page deck` are `!important`. A normal declaration
  there would lose to an unlayered `@page`, because the rule sits in a cascade layer,
  and Chromium lets a later sheet's `@page` size beat the named page's specificity. As at 10.1.3, an
  out-of-flow deck prints only the slides on its first sheet. That is the glass print
  arm's (F-80) work. The arm is not in this patch; it is W-E.13 (11.0.0).

## 10.1.3 — 2026-10-29

A patch for value.js O-110 (records: `docs/tranches/BL/audit/INBOUND.md` O-110;
`docs/release-10.1.3/implement.md`), a regression in 10.1.2. No public API is removed
or renamed, and a consumer has nothing to change.

- **An edge-anchored dock grows from its anchored edge from the first morph frame
  (O-110).** The morph reserves the expanded box from its first frame (10.1.2, O-101) and
  paints the visible box with `scale`. The scale's `transform-origin` was a fixed
  `center`, and the persistent regions and the layers carried the inverse scale about
  their own centres. For a dock pinned to its host's edge by that edge alone (fourier's
  canvas dock: `position: absolute; right: 0.5rem`, its box the dock's width), the
  reserved box grows away from the edge, so the first frame painted the collapsed box
  centred in it and its controls with it. A press on the persistent "Edit contour"
  focuses it, the focus expands the dock, and the morph arms before pointerup: the seat
  moved (326 -> 225 at 390 in the glass-side port; 317 -> 215 in fourier) and the click
  went to the common ancestor, so the editor never opened. 10.1.1 escaped because a
  first expand there reserved about the collapsed width (its unmeasured endpoint, the
  O-101 defect), so nothing scaled.

  Each origin is now measured when the morph arms. The orchestrator has
  `useDockExpandedSize` read the boxes painted before the posture patch (`first`) and,
  once `[data-morphing]` and the start scalar are set, write `--dock-morph-origin` on the
  root, each persistent region and the layers (`anchor`; cleared at settle by
  `release`). The root's origin is the fixed point of the map from the painted box to
  the reserved one, so the first frame paints exactly the collapsed box and each edge
  moves linearly to rest: the anchored edge of an edge-anchored dock, the centre of a
  centred one (unchanged there), read from the layout. A persistent region's origin
  holds the box it painted, so a seat on the anchored side stays under the pointer and
  one on the open side rides the growing edge. The layers take the root's origin, so the
  two scales cancel and the pane lays out where it rests, inside the reserved box (no
  frame overflows it, as before). The leaving pane is shifted back to the box it painted
  and fades there. `--dock-morph-origin` is a registered, non-inheriting
  `<length-percentage>` whose initial value is `50%`.

  The click guard needed no change, and none is made: it never saw fourier's click. The
  pointerup landed off the moved seat, so the engine dispatched the click to the common
  ancestor, outside the dock. With the seat held, a press at rest and a press mid-expand
  on a persistent seat both pass the guard on identity, as its persistent arm provides.

  Witnesses: unit `tests/components/custom/dock/dockMorphMeasure.test.ts` "the morph's
  origins (O-110)" (right-anchored, left-anchored, centred). Engine
  `tests-visual/release-10-1-3.spec.ts`, scene `edge-anchor` (fourier's canvas dock,
  right-anchored, and its left-anchored mirror), at 360/390/430 (fourier `f-w14v-au2`
  L2-15) and 1440 (fourier `f-w14-control-row` G-h): Playwright's click on the collapsed
  dock's seat reaches it; the hover expand read per frame (first frame = the collapsed
  box, the anchored edge holds, the pointer stays on the seat, no frame widens the
  document or leaves the viewport); a press mid-expand is kept. Chromium 24/24 GREEN,
  24/24 RED on v10.1.2; WebKit 2287 24/24 GREEN, 16/24 RED on v10.1.2 (the click cell is
  Chromium's: WebKit does not focus a button on press). The 10.1.1 and 10.1.2 release
  specs, the O-101 no-overflow cells among them, stay 77/77 per engine.

- **A press holds the dock's posture until it resolves (O-110, ask 2; critique-1
  D-1).** A seat on the open side of an edge-anchored dock (the side the expand grows
  toward) has to move with the expand, so holding the origin cannot keep it under a
  press. In Chromium the press focused it (on mousedown, or on a tap's compatibility
  mousedown), the focus-in expanded the dock before the release was hit-tested, and the
  engine sent the click to the common ancestor: lost by pointer and by touch on 10.1.2
  (it landed on 10.1.1, where nothing scaled). `useDockState` now holds an
  environmental expand (a focus-in, a hover-intent dwell) that lands while a press on
  the dock is in flight, and runs it when the press resolves: at the press's `click`
  (already hit-tested), at its `pointercancel`, or, for a mouse or pen press that
  produces no click, when its `pointerup` task ends. A touch press holds while the
  finger is down and again through its tap's compatibility mouse dispatch (from the
  `mousedown` that focuses to the `click`), and not between them: a touch gesture need
  not tap, and a swipe the run's `touch-action: pan-x` refuses ends in a `pointerup`
  with no click and no cancel (critique-2 D-1; the round-1 hold kept such a press in
  flight, so a later keyboard focus or hover no longer expanded the collapsed dock until
  some click anywhere). A press also ends where the engine ends it with no release and
  no click: at `dragstart` and at `contextmenu` (critique-6 D-1; in WebKit a link
  dragged out of the dock and a right-click on a seat sent neither a `pointerup` nor a
  `pointercancel`, so the hold stayed armed and a later hover or keyboard focus no
  longer expanded the collapsed dock). An unresolved press of any pointer is dropped,
  with what it deferred, by the next primary `pointerdown`. The expand runs only if the focus is still inside or the
  pointer has not left. A keyboard focus still expands at once. The click guard is
  unchanged.

- **A collapse shrinks toward the anchored edge and settles without a snap (critique-1
  D-2).** A collapse starts unscaled (its reserved box is the box it painted), where
  every origin is a fixed point, so the origins fell back to the centre: an
  edge-anchored dock shrank toward the reserved box's centre and snapped 121 px at
  settle, its persistent seat painting outside the plate. This was true of 10.1.1 and
  10.1.2 too. `anchor` now takes a collapse's origins from its END box (the root laid out
  at rest in the collapsed posture, read in the same task with the reservation lifted
  and the scalar at its end), so the root, each persistent region and the entering pane
  (`--dock-pane-shift`, which replaces the unreleased `--dock-leave-shift` and also
  carries the leaving pane) hold their rest.

  Witnesses (critique-1): unit `GlassDock.press-posture.test.ts` (a focus-in during a
  press waits for its click; a touch press past its pointerup; a mouse press with no
  click; a focus that leaves first; a keyboard focus at once) and the collapse cell in
  `dockMorphMeasure.test.ts`, RED before the cure. Engine `release-10-1-3.spec.ts`, scene
  `edge-anchor` with `?seat=open` and `?anchor=bottom`: the click on an open-side seat
  (right 390/1440, left 390, bottom-anchored vertical 390) and the touch tap on one
  (360/390/430) reach it; the collapse per frame (right, left, bottom at 390) holds the
  anchored edge, ends on the settled box and keeps the seat inside the plate; under a
  real `prefers-reduced-motion: reduce` the expand paints no box between the two rests.

  Witnesses (critique-2 D-1): unit `GlassDock.press-posture.test.ts` (a touch press with
  no tap, then a focus, then a hover dwell, each expands; an unresolved touch press is
  dropped with its deferral by the next pointerdown), RED on the round-1 cure. Engine
  `release-10-1-3.spec.ts`: a CDP touch swipe across the expanded run, Escape, then a
  focus or a hover expands the collapsed dock (Chromium); a script-dispatched touch
  `pointerdown` and `pointerup` with no click, then a focus, expands it (both engines).

- **A collapse that reverses an expand keeps the summary inside the plate (critique-3
  D-1).** A collapse called mid-expand starts scaled, so `anchor` read the rest boxes only
  for an unscaled start, and the entering summary got no shift. It laid out at the
  reserved box's start, outside the shrinking plate, fully opaque, and jumped about 245 px
  at settle (right-anchored at 390; 253 px bottom-anchored). 10.1.2 did the same (228 px).
  `anchor` now reads the rest for every collapse. Separately, the root's padding
  interpolates on the scalar and moves the layers under their origin. So the entering
  pane's shift is read where it paints at the end scalar, with the origins written, not
  from its laid box at the start. The settle is now exact for every collapse; an unscaled
  collapse left the summary 3 to 7 px short of its rest before.

  Witnesses: unit `dockMorphMeasure.test.ts` (a right-anchored collapse that reverses an
  expand shifts the entering summary to its rest at the end scalar), RED on the round-2
  cure. Engine `release-10-1-3.spec.ts`: `collapse()` 120 ms into a hover expand, right,
  left and bottom at 390. The summary glyph paints inside the plate on every frame after
  it and its last morph frame is its rest. RED on 10.1.2 in Chromium and Playwright
  WebKit 2287, and on the round-2 cure in Chromium; GREEN on the branch in both engines.

- **The morph clips its content to the plate (critique-4 D-1).** The layers lay out where
  they rest and the plate grows over them from the measured origin, so a pane's controls
  past the plate's moving edge painted on the bare stage: ahead of the plate on an
  expand, behind it on a collapse. On 10.1.2 the centred origin split that spill between
  both ends; with the anchored origin all of it sits on the open side (right-anchored at
  390, expand frame 6: "View layers" and "Publish" opaque left of the plate). While
  `[data-morphing]` is set, the dock box now clips on the morph axis with `overflow:
  clip`. The plate is the box's padding box, and the clip is drawn in the box's own
  coordinates, so the morph's `scale` carries it with the plate on every frame. It is
  not `clip-path`, which forms a backdrop root and would flatten an active
  `.glass-capsule` lens mid-morph. The cross axis stays visible, nothing clips at rest,
  and a press the click guard keeps alive across a collapse (`.is-press-keepalive`)
  suspends the clip so its control stays painted and hit-testable under the pointer.

  Witnesses, engine `release-10-1-3.spec.ts`: per frame, every witnessed control with
  painted opacity above 0.1 lies inside the plate once cut by its clipping ancestors, on
  the hover expand and the click-away collapse (right, left, bottom at 390; right at
  1440) and through a double reversal (right, bottom at 390); and in paint, a frame
  frozen mid-morph (at 40 % of the expand's travel and 30 % of the collapse's, right at
  390) puts no control ink on the stage beside the plate. RED on the round-3 branch and
  on 10.1.2, in Chromium and WebKit 2287.

- **A vertical dock's collapse settles without a snap (critique-4 D-2).** The vertical
  root kept a `scale var(--dock-motion-resize)` transition leg, held off only under
  `[data-morphing]`. Its at-rest writer, the collapsed hover pre-scale, was struck at BK
  #47 W7, so its one remaining input was the morph's own release: at settle the
  attribute cleared, the morph's `scale: 1 0.32` dropped to `none` with the leg re-armed
  in the same style change, and the collapsed box eased back from a third of its height
  (the anchored edge jumped about 36 px, then re-grew over about 200 ms). The same on
  10.1.2. The leg and its `[data-morphing]` override are deleted; the morph is `scale`'s
  only owner.

  Witness: the D-2 collapse cells now read every frame after the morph settles, and run
  top- and bottom-anchored as well as right and left. The top and bottom cells are RED
  on the round-3 branch (Chromium: bottom 35.9 px, top 37.3 px; WebKit: 31.0, 29.6) and
  GREEN with the leg removed.

- **Under an ancestor CSS `zoom`, each pane paints its box through the morph in WebKit
  (critique-7 D-1).** `anchor` wrote `--dock-pane-shift` as a `px` length. WebKit 2287
  zooms a registered length custom property where it computes and again where
  `translate` uses it, so under `zoom: 1.25` a pane moved 1.25 times its shift (a probe:
  `translate: var(--x)` with `--x: 100px` paints 156.25 px in WebKit and 125 px in
  Chromium; a direct `100px`, an unregistered property and a percentage paint 125 px in
  both). The leaving summary of a right-anchored expand at 390 jumped 60.9 px on the first
  morph frame at full opacity, and the entering summary of a collapse arrived 62 px off
  its rest and snapped at settle. The shift is now written as a percentage of the pane's
  own box, as the origins already were, and `--dock-pane-shift` is registered as
  `<length-percentage>`. The plate, the seats and the click were not affected. 10.1.2
  jumped the same glyph 227 px in both engines, so this was not a regression.

  Witness: `release-10-1-3.spec.ts`, scene `edge-anchor` with `?zoom=1.25` on the stage,
  right-, left- and bottom-anchored at 390. The summary glyph is read per frame with its
  painted opacity. On the expand the leaving glyph paints its rest on the first morph
  frame. On the collapse the entering glyph's last morph frame is its rest. On both, no
  visible frame steps more than 2 or 3 px. RED in WebKit 2287 on the round-6 branch (3/3:
  60.9 px, 70.6 px, and 1.25 px at the left collapse's settle), GREEN in Chromium there,
  and GREEN in both engines after the cure.

## 10.1.2 — 2026-10-27

Two changes. Atlas G-4, arm (b-ii), the declared seat marker, by owner-delegate ruling
(records: `docs/tranches/BL/audit/INBOUND.md` O-102d;
`docs/tranches/BK/coordination/ATLAS-TO-GLASS-2026-10-17-U-BATCH.md` G-3/G-4 and its
addendum 1). And value.js O-101, the dock's stale expanded endpoint (records: INBOUND
O-101, O-101a; `docs/tranches/BK/coordination/valuejs-outbound-2026-10-19-dock-stale-expanded-endpoint.md`).
`MIGRATION.md` §10.1.2 says what a consumer with its own dock seats must do.

- **A morph reserves the box it settles at, whenever the pane changes (O-101).** The
  expanded endpoint (`--dock-expanded-px`, which `[data-morphing]` reserves as the dock's
  inline size, or block size on a vertical dock) was latched while the dock was
  expanded. A consumer breakpoint that changed the full pane while the dock was collapsed
  left it at the old pane's span, and the next expand reserved that. value.js measured a
  508px dock at a 390px viewport, with the document scrolling for 51 to 386 frames until
  the morph settled and snapped to 188. A pane that changed while a morph was in flight
  did the same: the measure skipped every capture under `[data-morphing]`.

  Now neither endpoint is latched. Each is the root's box at rest in its posture, read
  from the live layout on every capture: `useDockExpandedSize` lays the root out with
  that posture's pane in flow and the other pane out of flow, with the morph's
  reservation lifted (`--dock-expanded-px` made invalid inline, so the `[data-morphing]`
  size rule computes to `auto`), reads it, and restores everything in the same task. So
  whatever constrains or stretches the root at rest (the host's width, a consumer's
  width) applies to the endpoint, mid-morph included. The one thing kept is each
  posture's chrome (the root less its pane: padding, border, gaps, persistent regions),
  read from a root at rest in that posture. Where the current DOM's chrome differs (the
  padding interpolates mid-morph, and `.collapsed` rules apply while the expanded
  endpoint is read from a collapsed dock), the difference goes on the pane's end margin
  and the root is read again, so a content-sized root takes it and a host-bound one does
  not. The expanded endpoint is read in both postures, since a morph reserves it in both
  directions. The collapsed endpoint is read while collapsed and kept while expanded,
  and every collapse re-reads it when it arms. The run's scroll offset is restored after
  a read that moved it, since WebKit clamps it in the forced layout and keeps the clamped
  value. At rest expanded the read changes no layout at all.

  The capture runs on a ResizeObserver hit on the root, its parent (a morphing root is
  held at its reservation, so only the host moves), the layers, both panes and every
  pane's direct child; on a MutationObserver record in either pane; on a window resize,
  in the resize step before the frame lays out; when fonts are ready; and when the morph
  arms, after the patch. The posture is the DOM's (the full pane's `.is-active`), not the
  posture ref, so the W7 guard holds by construction: no endpoint is read from a box laid
  out in the other posture, and the pre-flush posture flip is not a capture. Nothing is
  clipped, no overflow is hidden, and nothing is overridden.

  Witnesses: unit `tests/components/custom/dock/dockMorphMeasure.test.ts`, on a layout
  model that obeys the overrides the measure sets: "the morph reserves the expanded box
  of the pane patched in with the expand", "re-reads the expanded endpoint when the pane
  changes while collapsed", "retargets the reserved endpoint when the pane changes
  mid-morph", "a reversed morph reserves the expanded box of the pane it opens onto",
  "follows a host that narrows while the dock is {expanding, collapsing}", "reads the
  expanded endpoint with the expanded posture's chrome while collapsed" and "a capture
  keeps the run's scroll position". Engine:
  `tests-visual/release-10-1-2.spec.ts` "O-101 · {horizontal, vertical} · {pinned,
  collapsed, reversal, mid-expand}" (scene `stale-endpoint`: 12 seats at 768px and above,
  3 below, the dock in flow; `?axis=vertical` for the vertical dock), each at 1440->390
  and 390->1440, 16 cells per engine. `pinned` and `collapsed` change the pane while the
  dock is collapsed and expand in the breakpoint's render or after it. They assert that
  `--dock-expanded-px` on the first morphing frame equals the settled size (+-1 px).
  `reversal` changes the pane 60 ms into a collapse and expands again. `mid-expand`
  changes it 60 ms into an expand. They assert that every morphing frame after the change
  reserves the settled size (+-1 px). Every cell asserts that no sampled frame has the
  document scrolling on the morph axis. In Chromium and Playwright WebKit 2287 all 16 are
  RED on 10.1.1: 592px reserved for a 160px dock at 1440->390, with the document at
  `scrollWidth` 491 for `clientWidth` 390, 160 reserved for 592 at 390->1440, and 584
  for 152 (and back) on the vertical dock. The `reversal` and `mid-expand` cells are RED
  on the first 10.1.2 cure, which measured only when a morph armed with none in flight.

  "O-101a · a host change during the morph · {collapsed, reversal, mid-expand}" (scene
  `overflow`: a constant 20-seat pane with a natural span of 960px, so the run scrolls at
  390 and fits at 1440) changes the HOST, not the pane, at 1440->390 and 390->1440: 6
  cells per engine, the same assertions. All 6 are RED on 10.1.1 in Chromium, and the
  4 `reversal` and `mid-expand` cells are RED on the round-1 cure (per-posture frames,
  `74a679351`) in Chromium and WebKit 2287: 976 reserved for 390 with the document at
  `scrollWidth` 683 for 390 (49 to 56 frames), and 390 reserved for 976, then a 586 px
  snap at settle. A frame counts as reserving the settled size only when its reservation
  is a length within 1px of it, so a missing reservation fails.
  "O-101 · a capture keeps a scrolled run's scroll position (390, 1440)" (scene
  `scroll`: an always-open dock whose run scrolls) scrolls the run to an interior rest,
  then changes one seat's text and widens another: the offset stays, and the resize moves
  it only by the engine's own re-snap. It is GREEN on 10.1.1 and RED on the round-1 cure
  in WebKit 2287, whose `max-content` read reset the run from 312 to 72 at 390 and to 0
  at 1440. On 10.1.2 all 22 O-101 and O-101a cells, both scroll cells and the 10.1.1
  spec are GREEN in Chromium and WebKit 2287 (77 of 77 per engine, the two disabled
  trigger cells and the four disabled-paint cells below included).

- **The dock run roves only declared seats.** A direct child of the run is a seat when it
  carries `data-glass-dock-seat`. `DockControl` and `DockTrigger` set it, and so does
  `DockBackgroundToggle`, which renders a `DockControl`. The run writes `tabIndex` only
  into declared seats and claims Arrow/Home/End only when they are pressed inside one.
  Every other child keeps its natural tab stop and its own keys. 10.1.1 inferred a seat
  from focusability (`isRovedSeat` in `useDockRun.ts`). That inference is deleted, with no
  alias. It had written `-1` onto atlas's filter trigger, gear, provenance handle, year range
  and dark toggle, which dropped them from the Tab order.
- **A declared seat stays focusable.** A disabled `DockTrigger` (its own `disabled`, or a
  disabled `Select` root's) renders `aria-disabled="true"` and blocks its own activation,
  as `DockControl` always has, never the native `disabled` attribute. A native-disabled
  seat cannot take focus, so one holding the run's stop took every declared seat out of
  the Tab order, and one mid-run stopped the arrow keys at it. 10.1.1 skipped a
  native-disabled trigger through the focusability inference this release deletes. On
  10.1.2 a disabled trigger is a present-but-disabled stop, reachable by Tab and arrows
  and announced as disabled, like a disabled `DockControl`. It paints disabled as one
  too: the dock's disabled paint and the trigger hover and press rules key on
  `.dock-trigger[aria-disabled="true"]`, so it reads `opacity: var(--opacity-disabled)`
  and `cursor: not-allowed`, and a hover or press leaves its fill and scale at rest.
- **`role="toolbar"` only over an all-declared run.** The run claims `role="toolbar"` and
  `aria-orientation` only while every direct child is a declared seat. Glass's own
  `<DockSeparator>` (class `dock-separator`) does not void the claim, since a toolbar may
  hold separators (APG), and neither does reka's form `<select>`, by its exact shape
  `select[aria-hidden="true"][tabindex="-1"]`, the native `<select>` reka renders beside a
  `DockTrigger for="select"` whose `Select` has a `name` inside a `<form>`, which no user
  reaches. Any other child is undeclared, a consumer's focusable `role="separator"`
  splitter and an `aria-hidden` control or wrapper that still holds a Tab stop included. A
  run with any undeclared child claims no role. Its declared seats still share one stop
  and rove by arrow. The claim is re-derived when children, markers, `aria-current`, or a
  direct undeclared child's `aria-hidden` or `tabindex` change.
- **The contract**, for consumers that measure it (atlas: 8 routes x 390/1440 x 3 engines;
  value.js and the other siblings marking their own seats):
  1. A seat is a direct child of `.dock-run` with the attribute `data-glass-dock-seat`
     (any value; glass writes `""`). It has no other test. A declared seat must stay
     focusable: a disabled seat carries `aria-disabled="true"` and blocks its own
     activation, never the native `disabled` attribute, which would leave the run's stop
     on an element that cannot take focus.
  2. Declared seats share one tab stop: the focused seat, else the `aria-current` seat,
     else the first. Arrow keys (Left/Right horizontal, Up/Down vertical), Home and End
     move between declared seats only, with no wrap.
  3. The run writes nothing into an undeclared child and claims no key pressed inside
     one. A plain button, a trigger, a `[role=button][tabindex]` handle, an input, a
     composite (RadioGroup, ToggleGroup) seated directly, or a container holding any of
     these keeps its own tab stop and its own arrows. A child that drops the attribute
     while mounted gets back the `tabindex` it carried before the run first wrote to it
     (none, or its authored value).
  4. `.dock-run` carries `role="toolbar"` (and `aria-orientation`) when it has at least
     one declared seat and every child is declared, except glass's `<DockSeparator>` (a
     child with class `dock-separator`) and reka's form `<select>` (a child matching
     `select[aria-hidden="true"][tabindex="-1"]`, beside a named `Select`'s trigger).
     Otherwise it carries no role.
- **Build path.** Branch `release/10.1.2` (worktree `.claude/worktrees/release-10.1.2`).
  `npm ci && npm run build` writes `dist/`, and `npm pack` writes
  `mkbabb-glass-ui-10.1.2.tgz` for a consumer install before the registry carries 10.1.2.
- **Witnesses.** Unit: `tests/components/custom/dock/g-dock-seat-rule.test.ts` and
  `crit-seat-cx.test.ts`, on the (b-ii) contract, 13 of 19 RED on 10.1.1 and 19 of 19 GREEN.
  The 6 that pass on both are regression arms: the declared crit arm, the all-declared toolbar,
  the form-seated select trigger (10.1.1 claimed the role over every run) and the three
  composites. Seven more pin a disabled `DockTrigger` as a focusable seat (each arm:
  a disabled `Select` root, a disabled select, dropdown and popover trigger; the arrows
  passing a disabled trigger mid-run; a disabled popover trigger not opening; an enabled
  trigger carrying neither state). 5 of the 7 are RED on the round-2 cut `53c68dab7`, which
  rendered the native `disabled`; the last two are regression arms. Engine: `tests-visual/release-10-1-2.spec.ts` (harness
  `tests-visual/release-10-1-2/`) at 1440 and 390, in Chromium (`chromium-headless-new`)
  and Playwright WebKit 2287 (`tests-visual/webkit-2287.config.ts`): "the atlas shapes
  seated in a run are all Tab-reachable", "arrows rove only the declared seats", "a run
  with an undeclared child claims no toolbar role", "a focusable splitter is undeclared: its
  own stop, no toolbar role", "an aria-hidden wrapper around a Tab stop voids the toolbar
  claim", "a DockTrigger for=select in a form keeps an all-declared run's toolbar" (10.1.1
  roved ArrowRight onto reka's hidden `<select>`), "the toolbar claim follows a child's
  aria-hidden and tabindex in place", "a child that drops its declaration is Tab-reachable
  again", and two regression arms, "an all-declared run is one toolbar stop" and "a
  RadioGroup and a ToggleGroup seated directly keep their arrows". Two more pin the
  focusable disabled seat: "a disabled DockTrigger holding the stop keeps the run in the
  Tab order" (scene `disabled-first`: a disabled `Select`'s trigger ahead of two
  `DockControl`s; the walk is `seat-0, after`, and ArrowRight reaches `seat-1`) and "the
  arrows pass a disabled DockTrigger mid-run" (scene `disabled-mid`: a disabled dropdown
  trigger between two `DockControl`s; `seat-0 -> seat-1 -> seat-2`). Both are RED on
  `53c68dab7` in Chromium and WebKit 2287 at both widths: the walk skipped the dock
  (`after`, then `BODY`) and the arrows stayed on `seat-0`. Four more read the disabled
  trigger's paint, at 1440 and 390 in light and dark: "a disabled DockTrigger paints
  disabled and takes no hover or press fill" (scene `disabled-paint`: a disabled select,
  dropdown and popover trigger, and an enabled trigger whose hover fill shows the pointer
  reaches the run). All four are RED on `abd829944` in Chromium and WebKit 2287, where the
  paint keyed on `:disabled`: opacity 1 for 0.5, cursor `pointer`, and the enabled hover
  and press fills. Every atlas shape, the year-range input
  pair included, is seated directly in the run, the shape 10.1.1 broke. The lattice roving tests and the toolbar test now seat
  declared controls.

## 10.1.1 — 2026-10-19

Four cures, one guarded row and one owner-ruled addition. Asked by the atlas consumer (U batch
G-1 to G-3, `docs/tranches/BK/coordination/ATLAS-TO-GLASS-2026-10-17-U-BATCH.md` and its
addendum) and by the owner through value.js (records: `docs/tranches/BL/audit/INBOUND.md`
O-99, O-99a, O-102, O-102b, O-102c). `MIGRATION.md` §10.1.1 lists the behaviour a consumer may
notice. Each witness below fails on the 10.1.0 bytes and passes on these, with two
exceptions. The O-102 (6) guard's non-menu cells pass on both; its menu cells fail on 10.1.0,
because the menu had no z rung there (G-2). The O-102 (3) `#persistent` boundary passes on
both, because 10.1.0 closed nothing on a collapse. The engine
witnesses are `tests-visual/release-10-1-1.spec.ts` (harness `tests-visual/release-10-1-1/`),
run in Chromium (desk and coarse projects) and Playwright WebKit 2287
(`tests-visual/webkit-2287.config.ts`; 2311 crashes on any dock page, atlas N-1), at 1440
and 390 where width matters.

- **Sheet renders fixed, not in document flow (G-1).** `.glass-floating` sets
  `position: relative` at 0,1,0, and the sheet's `position: fixed` sat in a `:where()` rule
  at 0,0,0 in the same layer, so every sheet opened at the end of the page. `SheetContent`
  now carries the `fixed` utility, as `DialogContent` does, and the `:where()` rule no
  longer declares a position. Witness: `tests/components/sheet/sheet-position.test.ts`;
  engine: "G-1 · an open sheet is fixed and inside the viewport".
- **Menus and submenus paint above the dock (G-2).** The z rung is now a fact of the overlay
  role, written once in `overlayContentAttrs` (`menu` and `panel` → `z-popover`, `hint` →
  `z-tooltip`). Menus and submenus had none and opened under `--z-dock`; Popover and Tooltip
  no longer spell their own. Witness: `tests/components/menu/menu-z-rung.test.ts`; engine:
  "G-2 · a menu and its submenu paint above the dock's rung" (5 of 5 hit points on each).
- **A composite in a dock seat keeps its tab stop and its arrows (G-3).** The run roves a
  seat only when the seat is its own control: sequentially focusable or carrying a
  `tabindex`, and holding no control of its own. It writes into nothing else. It used to
  write `tabIndex` onto a container seat's first focusable descendant and claim arrows
  pressed inside it, so a nested ToggleGroup had no tab stop and lost ArrowRight to the
  next seat; a composite root seated directly (RadioGroup, whose reka root renders its own
  `tabindex`) lost its arrows the same way. A container seat's accessible name is still
  read from its first control. The `role="toolbar"` shape (G-4) is unchanged and left to
  the owner; both of its arms extend this predicate. Witnesses:
  `tests/components/custom/dock/g-dock-seat-rule.test.ts`, `crit-seat-cx.test.ts`; engine:
  "G-3 · a composite in a container seat keeps its tab stop and its arrows" and "G-3 · a
  composite seated directly in the run keeps its arrows".
- **Collapsing the dock closes the dropdowns and popovers its seats opened (O-102 (3)).**
  The dock context publishes its posture (`expanded`), and `useDockParticipation` takes a
  `close`: on the collapse edge each overlay that states one closes. Three do: Popover at
  its root, the menu and the Select through their reka root contexts. A hint (Tooltip),
  a submenu (closed with its menu) and the command list state none. One path, no timer,
  and an expand opens nothing back. Focus held in the expanded face or in a closed
  overlay moves to the dock's summary on the same edge, as the Escape path always did
  (the overlay's own return aims at its trigger, inert in the collapsed face, and fell
  to `<body>`); the Escape path now rides that one hand-off. Only the face's overlays
  close: the dock renders its default slot inside a `DockFace` scope (no DOM), and an
  overlay states `close` only under it. A popover opened from `#persistent` or
  `#persistent-end`, whose trigger stays painted and live when collapsed, stays open and
  keeps its focus, and the dock stays collapsed. Witness:
  `tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts`; engine:
  "O-102(3) · a dropdown / a popover / a select opened from a seat closes when the dock
  collapses", "O-102(3) · a collapse-closed menu hands focus to the summary" and "O-102(3)
  · a popover opened from #persistent outlives the collapse, and the dock stays collapsed".
- **Skeleton `shimmer` (owner ruling, O-102b (3)).** One prop. A sheen of one fixed period
  travels across the shape in place of the breathe, on the shared `--duration-shimmer-fast`
  clock, `linear`, compositor-only. Its profile has no transparent run, so a narrow tile
  carries moving ink for the whole cycle. Ink only: the foreground at the `--ink-seam` rung, no
  hue. Static under `prefers-reduced-motion`, paused while the tile is off-screen or the
  document is hidden, absent under forced colors. The sheen layer is anchored and sized on the same physical axis
  it travels, so under `dir="rtl"` it covers the tile through the whole cycle, with no seam
  and no flat chip. The A-9 decline note in `Skeleton.vue` now
  records the ruling. Demo: Feedback › Skeleton › shimmer. Engine: "Skeleton · shimmer
  travels…", "…the shimmer layer covers the tile through its whole cycle (ltr, rtl)" and
  "…holds still under reduced motion".
- **Floats opened from a dock seat portal out of the run (O-102 (6), a guard).** The plate
  clipped in frame 12.51.30 was fourier's timeline caret, an absolutely positioned float
  inside the dock run. The run is a scroll port (`dock/styles/run.css`) and clips its
  cross axis, so a consumer's own float inside it is cut. Fourier cured its caret by
  moving it to glass's portalled Tooltip (976a704). The owner-delegate closed the row on
  that cure (O-102c), on condition that every glass float a seat may host portals by
  default, outside the run. Each already portals, so this row changes no source. 10.1.1
  ships the guard for that condition. On 10.1.0 its non-menu cells pass and its menu cells
  fail at both widths in every engine project: the portalled menu's lower corners sat under
  the dock, because the menu had no z rung (G-2). Tooltip, Popover, its
  hover arm (HoverCard), DropdownMenu and its submenu, and the Select content are each
  opened from a seat with no portal prop. Each lands outside `.dock-run`, unclipped at 390
  and 1440, and so does Popover with `portal: false`. Guard:
  `tests/components/custom/dock/GlassDock.seat-floats-portal.test.ts`; engine: "O-102(6)
  · a … opened from a seat is portalled out of the run and not clipped". A run that
  stops clipping overhang is the dock-run geometry of 10.2.0 (D2).

## 10.1.0 — 2026-09-24

Two additive Configurator features, no break; `MIGRATION.md` is untouched. Both were asked for
by the value.js consumer (records: `docs/tranches/BL/audit/INBOUND.md` O-68, O-75).

- **`<ConfiguratorLayer>` — an `#actions` header slot (O-68).** The header is now a row:
  label | actions | chevron. A button may not hold interactive content, so the actions sit
  beside the toggle, not inside it: the toggle spans the whole row as a subgrid and the actions
  take the middle track above it. A click on an action never toggles the layer, and tab order
  is toggle, then actions. The slot receives `{ open }`. The new `actionsWhen` prop
  (`"open"` default, or `"always"`) decides whether the actions show on a collapsed layer.
- **`<Configurator layout="detached">` (O-75).** The default, `"attached"`, is unchanged: one
  glass shell holds gallery, stage and controls. `"detached"` drops the shell's plate, border
  and clip, and gives each region its own `glass-floating` card at `--radius-card`, separated by
  the new `--configurator-detached-gap` (default `--space-body`). Layers inside the controls
  card derive their corners from the card. `ConfiguratorLayout` is exported.
- The configurator story uses both: a reset action on the Field layer and a Detached switch.

## 10.0.1 — 2026-09-22

A geometry cure, no API change; `MIGRATION.md` is untouched. Reported by the chicago
consumer against 10.0.0 (record: `docs/tranches/BK/coordination/chicago-inbound-2026-09-22-button-stadium-pad.md`).

- **Button — the stadium pad is derived from the control rung.** `size="xs"`/`"sm"` padded
  inline with `--space-atom` (8px) and the base with `--space-body` (12px), rank rungs the one
  width query transposes to 4/8px under 768px, while the corner is half the control rung
  (14/18/20/22px) and never transposes; at a 420px viewport a `sm` command computed to
  `padding-inline: 4px` against an 18px radius and the leading glyph sat inside the curve.
  The pad is now the register's own pairing law (`pad = r − 4`) applied to the stadium — ONE
  declaration on `.button`, `calc(var(--button-size) / 2 - var(--space-residue))`, the xs/sm
  overrides deleted. Per rung xs/sm/md/lg: 8/8/12/12 → 10/14/16/18 at desktop (4/4/8/8 → the
  same 10/14/16/18 under 768px); 18 for every rung under the 44px coarse floor. The text arm
  keeps `--space-residue`; icon-only keeps `padding: 0`. Nothing minted: the inbound's 0.375
  coefficient and a leading-glyph optical trim were both refused for the derivation the
  register already states.
- **Gate re-ruled.** `tests/components/button/Button.test.ts` — the `padding-inline: calc(`
  ban admits exactly one spelling, the pairing-law derivation on `.button`; a born-RED
  four-rung witness (28/36/40/44 → 10/14/16/18, each above the residue floor and the standing
  desktop pad) fails on the 10.0.0 bytes.
- `src/styles/tokens/sizing.css` rank-series table: the atom/body "control" cells struck to
  what still pads with those rungs; the pairing-law paragraph gains the stadium line.

## 10.0.0 — 2026-09-22

`MIGRATION.md` §10.0.0 is the complete break list, and from this release it ships in
the package.

Every figure below is measured against the published 9.0.0 bytes (`npm pack
@mkbabb/glass-ui@9.0.0`) and a fresh build of the tree, not recalled. The entry covers
everything since 9.0.0: the 2026-09-22 register wave, which makes this a major, and the
O-20 and O-26 cure waves, which landed on `master` after the 9.0.0 publish.
[2026-09-22 · O-23/O-32 R2 — and the O-23/O-32 cure wave, which landed after the register
wave and adds four breaks of its own, the fourth type-level; its entries are the four
sections before _Changed — the package_.]

### Changed — every library style rule sits in `@layer components`

466 top-level rules in 48 files, `.css` files and SFC `<style>` blocks alike, left the
unlayered cascade — 461 in 47 files into `@layer components`, `paper.css`'s five into
its two `@utility` definitions — and `./styles.css` now opens with `@layer theme, base,
components, utilities;`. A consumer rule, unlayered or in `@layer utilities`, now beats
a library rule at any specificity; a library `!important` now beats a consumer
`!important` outside a layer ordered before `components` (47 of them moved). Token
roots, the `@utility`/`@theme`/`@property`/`@font-face`/`@keyframes` at-rules and the
slider's stylesheet stay outside the layer. Inside the library, the template utilities
that fought a stylesheet rule once both were layered were removed (on `Aurora`,
`Configurator`, `ConfiguratorLayer`, `ConfiguratorRow`) and `TableHead`'s alignment
reads `data-align`; the stylesheet is each declaration's one source, and the demo shows
no paint delta on those elements.

### Removed — `ColorResolver`, `defaultBlobColorResolver`, `ringsAt`

`./color` goes from 16 published names to 14: `ColorResolver` and
`defaultBlobColorResolver` are deleted (call `oklchToGammaRgb(cssToOklch(css))`, which
was the whole body). `ringsAt` leaves the `./fourier-field` barrel and stays internal; it
had no readers. None of the three was on the root barrel. `exports` stays at 68 keys.

### Changed — `AuroraAtoms` admits `interactivity.light` only on the impasto media

A `light` on any medium other than `oil`/`vangogh` is now a type error (`light?: never`).
It never painted: the light direction's only reader is multiplied by the impasto amount,
which only those two media write. `configToAtoms` stops projecting it there.

### Changed — `text-caption` is upright

The utility drops `font-style: italic`; `text-math`, `text-math-body` and `fourier-f`
keep theirs. `class="text-caption italic"` restores the old paint. `Chip`'s `sm` rung
reads `text-caption` and paints upright with it.

### Changed — `darkModeSyncScript()` survives an unreadable store, and re-hashes

A throwing `localStorage` accessor or `getItem` now counts as an absent store, so the
page gets its fallback stamp instead of none. Every emission grows 13 bytes and every CSP
hash moves: the default goes 300 → 313 bytes,
`sha256-VTba/T+6rX/y5+Gk2oyLaaYBdLf4xSZtXnc7kMYziI8=` →
`sha256-MOGEZdbxrYiPCsQApEdoFKYoqnbmCxzBPrGPG/EbfJk=`; the published 9.0.0
`{ normalize: true }` hash `Xtel8uEY…` becomes `ELJDzNkF…`. All six pairs are in
`MIGRATION.md`.

### Changed — `--success` and `--warning` darken in light mode

`StatusDot`'s text-free marks carry state by colour alone, so both tokens now clear
WCAG 1.4.11's 3:1 on `--card`: `--success` L 0.720 → 0.600 (2.13 → 3.30), `--warning`
L 0.770 → 0.635 (1.98 → 3.27); hue, chroma and the dark arm are unchanged. The ramp's
light stops 4, 6, 10 and 11 drop L the same way (the O-20 cure), so all thirteen clear
4.5:1 as text on `--card`; stop 11 had been 3.51.

### Added — carried from the cure waves

- `./keyboard`: `suspendShortcuts()`, `formatComboLabel()`, `LabeledShortcut`. The
  registry skips a keydown another layer already consumed (`defaultPrevented`), and a
  modal overlay quiets the app's bindings while it is open; Escape keeps its LIFO walk.
- `./timeline`: `accentFor`, `HUE_OFFSET`, `HUE_STRIDE`, `HUE_STOPS`, `TimelineSpan` —
  the hue-wrap law, published.
- Type doors: `GpuBackend` and `RendererStatus` on the root, `FourierSource` on
  `./fourier-field`.
- `Chip` gains an `xs` size.
- `darkModeSyncScript()`'s `defaultDark` takes `{ absent, auto }` to answer the two
  cases separately, and `normalize` writes after the stamp, so a storage that throws on
  write no longer costs the whole stamp.

In all, the published entries carry 1279 names, up from 1271.

### Fixed — carried from the cure waves

- The Alert glyph paints its tone (the base `[&>svg]:text-current` is gone).
- The tooltip plate gets a block ceiling off `--reka-popper-available-height` and
  scrolls past it.
- The Slider speaks the house drag cursors (`grab` / `grabbing` / `not-allowed`).
- The configurator's hover is a `color-mix` on `--fill-hover` inside
  `@media (hover: hover)`, not a generated utility whose fallback painted 1.00:1 on
  older engines.
- `Collapsible`'s `open`, `Chip`'s `modelValue` and `LabeledSwitch`'s `modelValue`
  default to `undefined`, so an uncontrolled seed reaches reka instead of a cast `false`.
- `Aurora` gains forced-colors and reduced-transparency arms, and reduced motion guards
  its three cursor wake paths.

### Changed — four breaks from the O-23/O-32 cure wave

- `cm-serif` is removed; write `font-serif-math`. The old utility read a name the
  package never declared, so it painted `serif` unless a consumer declared
  `--font-serif-math`. The package now declares `--font-serif-math: serif` in its plain
  `@theme` and Tailwind mints `font-serif-math` from it; a consumer's own `@theme`
  re-declaration keeps winning. No alias.
- `useSidebarFollow` (`./sidebar`) exempts a pointerdown inside `[data-toc-id]` or
  `[data-sidebar-follow-exempt]` and matches no class: a `.sidebar-top-btn` press now
  suspends following. Mark the control `data-sidebar-follow-exempt`.
- `buildTreeIndex` / `useTreeIndex` (`./sidebar`) write `parentId` as the direct parent,
  `null` at the roots; it was the root's id at every depth. `rootId` is unchanged, and
  `useScrollTracker`'s `activeRootId` reads it.
- `SegmentedTabs` is generic (`T extends string = string`), `T` inferred from `options`
  and `v-model`; its option, responsive and props types take a defaulted
  `<V extends string = string>`, and a literal-union model needs no `$event as …`.
  Type-level, runtime unchanged: a generic SFC's default export is a function type, so
  `InstanceType<typeof SegmentedTabs>` no longer compiles (TS2344) — type a template ref
  to it as `ComponentPublicInstance` from `vue`; in tests,
  `findComponent(SegmentedTabs)` becomes `findComponent({ name: "SegmentedTabs" })`.

### Added — the O-23/O-32 cure wave

- Six Slider size tokens in the token `:root`: `--slider-track-height-{sm,md,lg}` and
  `--slider-thumb-size-{sm,md,lg}`. The rungs read them, with the thumb held at
  `min(thumb, track)`; defaults paint unchanged.
- `--font-serif-math` (`@theme`) and the `font-serif-math` utility it mints.
- `CoalesceMetricOptions.signed?: boolean` on `./metric`: a positive number takes a
  leading `+` on both the plain and the compact path.
- `data-sidebar-follow-exempt`, the attribute `useSidebarFollow` reads.
- `playwright` 1.61.1 is a root devDependency, and CI's `verify` job and `release.yml`
  each install the bundled Chromium (`npx playwright install --with-deps chromium`)
  after `npm ci`, because two tests resolve layered CSS in a real engine.

### Removed — recorded late

- `--dock-max-inline-size`: its last reader left at 9.0.0 with the per-instance inline
  cap, and its declaration leaves `tokens/offsets.css` now. Setting it has done nothing
  since 9.0.0. `MIGRATION.md` records it under §9.0.0.

### Fixed — the O-23/O-32 cure wave

- `<InfiniteScroll>` observes its sentinel against the viewport, with `threshold` as both
  `rootMargin` and `scrollMargin`, so a list inside an ancestor scroll port no longer
  loads every page on mount. An engine without `scrollMargin` loads when the sentinel
  becomes visible.
- The dock's reveal stagger counts controls only and is bounded from both ends: onset
  `--dock-stagger-step × min(distance from the nearer edge, 3)`, edges first, at every row
  length (a 3-control row painted `2 1 2`).
- `cn()` buckets every published `text-*` and `shadow-*` name by the property it writes,
  so a size no longer evicts a colour or the reverse; a type-hinted arbitrary value keeps
  its hint's family. Output changes only where a class was wrongly dropped.
- `DialogContent` and `SheetContent` stamp `aria-modal="true"` while the root is modal.
- GlassDock's click-integrity guard passes a same-control press inside
  `#persistent`/`#persistent-end` that begins mid-morph; arriving-layer presses still
  defer until settle. Known bound: a press within 4 px of a persistent control's inline
  edge during the hover morph activates the control it visibly hovers.
- `SegmentedTabs` pill: the inactive label on `.glass-capsule-track` reads
  `--on-glass-muted-strong`, 3.48 → 5.34:1 light on the quiet track over `--card`.
- `SegmentedTabs variant="underline"`: the inactive label paints plain
  `--muted-foreground`, 4.36 / 4.20 → 5.22 / 5.02:1 light on `--background` / `--card`;
  active and hover are unchanged.
- `<Metric>`'s delta paints `--foreground` at every polarity instead of `--success` /
  `--destructive` / `--muted-foreground`, and a numeric rise renders signed (`+3`,
  compact `+12.4K`). Rendered text and paint, not breaking; `data-polarity` stays for a
  consumer's own mark.
- `ConfiguratorRow`'s name and description and `ConfiguratorLayer`'s sub drop their
  alpha: 2.82 / 3.38 → 5.01:1 on `--card`.
- The tooltip chip pairs `--tooltip-text` with `--type-leading-caption` (1.3) instead of
  inheriting body's 1.5.
- `solveAccentInk` / `useAccentTone` with no `surface` seed the band solve from the
  shipped light `--card`, `hsl(30 85% 96%)`, instead of the retired `hsl(36 48% 97%)`;
  `use-accent-tone.test.ts` binds the default to the token file (O-32 CT2).

### Changed — the package

`files` is `["dist", "MIGRATION.md"]`. Peers are unchanged (nine), and so is the
published CSS name set (242 `@theme` tokens, 47 `@utility` classes). The tarball goes
from 837 entries to 840 and its unpacked content from 2,549,378 to 2,890,330 bytes;
`MIGRATION.md` is 327,286 bytes of the 340,952 growth.
[2026-09-22 · O-23/O-32 R2 — the CSS name set moves after all: `cm-serif` leaves and
`--font-serif-math` arrives, so 243 `@theme` tokens and 46 `@utility` classes. The
tarball figures predate the O-23/O-32 wave; the close re-measures them with the bundle
ratchet.]

## 9.0.0 — 2026-08-29

`MIGRATION.md` §9.0.0 is the complete break list.

This entry was written at the O-20 cure wave, 2026-09-17, after the publish: the tag
`v9.0.0` (`d4f7b24f`) was cut 2026-08-29 and published 2026-09-17 by `release.yml` run
33273556530 with npm provenance, and the cut shipped with no changelog section at all.
Every figure below is measured against the published bytes of 8.0.0 and 9.0.0, not
recalled.

### Removed — `./canvas`, a door with no room behind it

`exports` 70 → 68 keys. Both departures are removals; 9.0.0 adds no subpath and renames
none. `./canvas` published six names — `useCanvas2D`, `resolveCanvasColor`, and the types
`Canvas2DFrame`, `Canvas2DHandle`, `Canvas2DOptions`, `Canvas2DSuspendReason` — and the
root barrel already published all six, so import the same six from `@mkbabb/glass-ui`.
`canvas2d` remains the internal substrate it always was: no file moved, no symbol was
renamed, and nothing was deprecated first. A whole-repo walk over the fifteen generated
sibling roots found no importer of the specifier, in code or in CSS.

### Removed — `./search`, and this one takes the room with the door

`SearchBar` is deleted with its `searchFieldVariants` CVA (the `searchVariants` module;
`SearchVariants` was its options type), and nothing republishes its names.
No replacement component ships: the `.input-bar` recipe — on `./styles`, which survives
untouched — was always the paint, and the chrome was 79 lines over it. The fuzzy engine is
engine-internal (`src/composables/search/`), serving the library's own dock search.
`FuzzySearchState`, `SearchableItem`, `SearchIndex`, `SearchResult`, `SearchVariant`,
`SearchVariants`, `UseFuzzySearchOptions` and every other `/search` type die with the
door; type your own items. The root barrel never carried `SearchBar` or any fuzzy name,
so `./search` was the only door and the cut is total, not a narrowing. Landed
`76b594c8`. Five consumer edges existed at the cut — four in value.js's own demo tree,
none in anything it ships, and a fifth in `bbnf-lang`'s playground — each one import
statement whose component no longer exists, and each carries a marked relay addendum
rather than a silent break.

### Removed — `<FourierField :color-resolver>`

Drop the binding and keep the `color` you already pass; the component resolves that value
itself. The published `FourierField.vue.d.ts` declares seven props at 9.0.0 — `config`,
`spectrum`, `getPalette`, `color`, `seed`, `freeze`, `interactive` — where the published
8.0.0 declared `colorResolver` and no `interactive`. Landed `4a86570b` (2026-08-12), and
9.0.0 is its first carrier. `ColorResolver` and `defaultBlobColorResolver` are untouched
and still ship on `./color`; what left is the prop that consumed them. [2026-09-22 ·
register wave 10-3] Both leave `./color` at 10.0.0. The exposed handle
moves in the same cut: `renderAt(timeSec)` is gone, `headT` (a readonly ref) and
`flick(turnsPerSec)` arrive. A consumer still writing `variant="hero"` or
`variant="final"` on this component is writing an inert attribute and has been since
4.1.0 (`cb1e09fd`, 2026-06-19) — the prop is absent from the 8.0.0 published types too,
so that removal is not this cut's.

### Added — `darkModeSyncScript()` gains `defaultDark`, `queryOverride` and `normalize`

9.0.0 is the first release to carry them; the published 8.0.0 `DarkModeSyncScriptOptions`
declared `storageKey` alone. `defaultDark?: boolean | "os"` (default `"os"`) decides what
an ABSENT or `"auto"` stored mode resolves to — a boolean resolves deterministically and
the emitted script then asks the platform nothing, which is what a briefing or a capture
target wants. `queryOverride?: boolean` honours `?light` / `?dark` above storage and above
the default. `normalize?: boolean` writes the resolved mode back to storage, so an absent
or `"auto"` value becomes concrete at first paint. Precedence is query > storage >
default, in that order and no other. No export name is added or moved, and the default
emission is **byte-identical** — 300 bytes,
`sha256-VTba/T+6rX/y5+Gk2oyLaaYBdLf4xSZtXnc7kMYziI8=`, the same string 8.0.0 emitted — so
a `script-src 'sha256-…'` CSP that pins the default needs nothing. Only an opt-in arm
moves the emitted bytes. [2026-09-22 · register wave N-3] True of 9.0.0; at 10.0.0 every
emission moves, the default to 313 bytes.

### Changed — `@mkbabb/pencil-boil` leaves `peerDependencies`

Ten declared peers become nine. The optional `@mkbabb/pencil-boil` peer is gone from the
manifest entirely, as it is from `src/` and `demo/`; HandMark is self-contained and a
9.0.0 consumer installs nothing for it. The surviving nine are enumerated in the bracket
on the 6.0.0 entry below. No other peer name or range moves.

### Changed — nothing left the published CSS, and two earlier majors' silences are closed

9.0.0 removed no `@theme` token and no `@utility` class: the `@theme` name set and the
`@utility` name set of the published `./styles` closure are identical between 8.0.0 and
9.0.0 — 242 and 47 on both. Two earlier cuts were less tidy. Thirteen `@theme` tokens and
three `@utility` classes left the published CSS at 8.0.0, and one class at 7.0.0, none of
them with a migration row at the time; the rows were written afterwards, at the
2026-09-17 cure wave, into `MIGRATION.md` §8.0.0 (_Theme tokens removed_ · _Classes and
utilities removed_) and §7.0.0 (_`.paper-texture` is removed_) — under the major that
actually shipped without each name, not under this one.

### Changed — `GlassDock`'s props fold onto `collapse`, and eight `./handmark` types leave
[2026-09-22 · O-32 §1.1 + O-23 L-5 — both shipped in 9.0.0 with no entry; written now,
measured off the source at `v8.0.0` and `v9.0.0`]

`GlassDock` goes from fourteen props to six (`ac471032`, 2026-08-24): `startCollapsed`
and `alwaysExpanded` fold into `collapse` (`"closed"`, the default, mounts collapsed;
`"open"` mounts expanded; `false` never collapses), and `interaction`, `layout`,
`overflow`, `collapseDelay`, `search`, `position` and `size` are removed. `./dock` loses
the `DockInteraction` and `DockLayout` types and gains `DockCollapse` and `DockProps`.
The same cut deleted the last reader of `--dock-max-inline-size` (`964535cb`), so the
token did nothing from 9.0.0; its declaration leaves at 10.0.0.

`./handmark` loses `Brush`, `BrushName`, `BlendMode`, `TaperSpec`, `InkPath`,
`HandMarkProps`, `HandAnimation` and `MarkBox` (`5a69ed9f`, 2026-08-25), with 25 other
barrel names, and gains the `stroke` surface (`strokeRibbon`, `handLine`, `handBand`,
`handRing`, `SHAPES`, `markDuration`, `minJerk`, `Frame`, `Point`). None of the removed
names has a successor. `MIGRATION.md` §9.0.0 has the tables.

## 8.0.0 — 2026-08-09

`MIGRATION.md` §8.0.0 is the complete break list.

### Changed — the export surface is re-cut, once, whole

`exports` 66 → 70 keys. `./dropdown-menu` → `./menu` (the fourteen `DropdownMenu*` SFC
names are unchanged); `./forms` retires into `./input` · `./textarea` · `./checkbox` ·
`./radio-group`; `./sheet` mints, repairing a specifier that already had importers and
resolved to nothing. One subpath per public component, in both directions. The
`.dropdown-menu__*` classes and the `data-slot` values renamed with the family.

### Removed — `TagsInput`

The whole family, its directory, story and contract test. Never published on a subpath;
zero specifier and zero symbol edges across the 19-root consumer walk. No replacement.

### Fixed — the release path was RED and nobody had measured it

Two `release.yml` steps failed at the tag commit and no seat had run them: `npm run
typecheck`'s second arm (`vue-tsc -p tsconfig.test.json`) carried **43 type errors**, and
`npm run verify:package` failed its bundle ratchet. Both are green here. The type errors
were real contract rot, not noise — retired props (`material`, `variant`, `specular`,
`surface`, `ariaLabel`, `onLoadingStatusChange`) still asserted as PRESENT by
`.test-d.ts` files, a required `dprPolicy` option never passed at 15 call sites, and a
duplicated object key. Every dead assertion was **inverted** rather than deleted, so a
re-minted prop turns them RED.

### Added — `vue-component-type-helpers` is a declared peer, because reka-ui does not declare it

`reka-ui@2.10.1`'s `dist/index3.d.ts` imports `ComponentProps` from
`vue-component-type-helpers` while listing that package in neither its `dependencies` nor
its `peerDependencies` — only in its own devDependencies, at `^3.0.3`. No consumer install
gets it from reka-ui, so any consumer typechecking glass-ui's published types with
`skipLibCheck: false` hit `TS2307` on an upstream packaging defect. glass-ui now declares
`vue-component-type-helpers: ^3.0.3` as a peer so the type closure is part of the contract
and a package manager resolves it. **If you already vendor it (via `vue-tsc`, for example)
nothing changes; if you type-check with `skipLibCheck: false` and did not, this is what was
breaking.** The declaration is a workaround for someone else's packaging and can be dropped
the day reka-ui ships it correctly.


### Changed — the dock's "rail" vocabulary is struck; the hairline is built

`rail` named a vertically-oriented dock throughout the dock band's identifiers, which is
the opposite of what a rail is: a hairline that sits inside a horizontal or vertical
dock. Three things get three names. A vertical dock is `orientation="vertical"`; the
in-dock tab strip is the **layer switcher** (`show-rail` → `show-switcher`,
`rail-position` → `switcher-position`, `.dock-layer-rail` → `.dock-layer-switcher`, the
seven `--dock-layer-rail-*` tokens → `--dock-layer-switcher-*`); the vertical dock's own
geometry tokens drop the noun (`--dock-rail-padding` → `--dock-vertical-padding`,
`--dock-rail-extend-length` → `--dock-vertical-extend-length`, `--dock-rail-accent-*` →
`--dock-vertical-accent-*`). No aliases.

### Added — `--dock-hairline`, and `<DockSeparator anchor>` finally does something

The dock painted two 1px rules from two different colours; it now paints both from one
`--dock-hairline` token (the switcher divider's paint moves onto the separator's
`--surface-tint-15` rung — the cut's only paint delta). And `anchor`, which until now
stamped a marker class and attribute that no stylesheet and no code read, promotes the
separator to `.dock-hairline`: one rule spanning the dock's cross extent, in a
horizontal or a vertical dock.

### Removed — the `.glass-lens` refraction, entire

`armGlassRefract` and `supportsBackdropRefract` are gone from the root barrel with no
replacement, and `src/styles/glass-refract.css` (the baked `#glass-refract`
`feDisplacementMap` data-URI, ~2.3 KB shipped to every consumer) is deleted from the
`/styles` cascade along with the `.glass-lens` class it declared. The composite
rasterized on Chromium alone, WebKit returned true to the `@supports` probe and then
dropped the whole value at paint, and the runtime latch that worked around that lie
required a per-app bootstrap call. Consumers delete the `armGlassRefract()` call and
drop `.glass-lens`; the `.glass-{rung}` blur+tint base is unchanged.

### Changed — the timeline family collapses 5 → 1, `GlassTimeline` → `Timeline`

The `scrubber` / `segmented` / `continuous` dispatcher and its four private children are
deleted; `./timeline` now exports one `<Timeline>` — a single normalized reporting axis,
`role="progressbar"` and never `role="slider"`. `variant="scrubber"` has no replacement
by design: the commanding playhead-with-ticks surface is `<Slider :marks>`. Props
`variant` / `modelValue` / `currentSegmentKey` / `ariaLabel` / `disablePopover` are gone,
`current` and `accent`/`at` arrive, `label` is repurposed from the scrubber's tooltip
caret to the bar's accessible name, `click` becomes `select`, `hoverEnd` folds into
`hover(null)`, and `TimelineSegmentGradient` is deleted while `TimelineProps` is
exported. The fourteen `--timeline-*` dot/seam/gradient tokens collapse to one
`--timeline-track-h`. `MIGRATION.md` §8.0.0 carries the full per-surface table.

### Removed — `LabeledSelect` leaves `./labeled-field` (the subpath stays)

`LabeledSelect` and `LabeledSelectProps` are gone from `@mkbabb/glass-ui/labeled-field`
with no drop-in: a select adapter needs an `items` array, an `items` array is a preset,
and that one import made the field subpath drag `./select` and the whole overlay chain
behind it. `LabeledField` + `<Select>` is the replacement and it is ~30 lines at the call
site. `LabeledField`, `LabeledInput`, `LabeledSlider`, and `LabeledSwitch` are unchanged.
`MIGRATION.md` §8.0.0 carries the worked composition.

### Changed — `<Card>` sheds 6 props, 3 types and 1 component; `selected` is the state

`cartoon` / `grid` / `metal` each wrote a class a caller can write (`cartoon-surface`,
`paper-grid`, `metal-{gold,silver,bronze}-border` — all three utilities survive
unchanged); `variant` / `dataHue` / `dataHueStrength` / `selected` were one state wearing
four props, and `selected` is now the whole signal by PRESENCE — present makes the card an
option (`role="option"`, tab stop, `aria-selected`, pointer, hover/selected fill, press,
focus ring), absent leaves it inert prose; `material` is severed because the card IS the
elevated role, which is Surface's own default. `CardTier`, `CardVariant` and `CardMetal`
leave `./card` (the key stays: `CardProps` / `CardSize` and the six components remain), and
`CardAction` is deleted with its `:has()` grid fork. The six-declaration √φ padding
generator is gone — `--card-pad-inline` / `--card-pad-block` / `--card-pad-section-gap` /
`--card-pad-footer` / `--card-pad-title-gap` collapse to one `--card-pad` on the space
series. `MIGRATION.md` §8.0.0 carries the per-prop table and the paint deltas.

### Fixed — the elevated card painted one shadow leg and no edge discrimination

`[data-material][data-shadow]` REPLACED the glass rung's whole `box-shadow` with the single
role leg, so the one plate in the library that declares itself elevated resolved one shadow
and zero white channels; the rung stack is now stated once as `--card-cast` and composes.
The plate edge painted foreground 4% whether the card was flush or raised — it is now
`--ink-seam` (0.08) flush and `--ink-edge` (0.16) elevated, and a card lifts one rung while
a descendant holds keyboard focus. The module carried zero hover and zero focus rules under
a comment asserting that `<Card>` "owns its own hover composition"; it owns one now. And
`.card-scroll-host` — which carries `overflow-y` and a trailing feather mask — belongs on an
element INSIDE the plate, never on the `<Card>`, where the mask dissolved the plate's own
bottom edge and clipped its cast.

## 7.0.0 (2026-07-17)

### Export-map delta (the authoritative 6.x → 7.0 migration surface)

11 keys removed, 3 added (82 → 74). Mirrors `MIGRATION.md` §7.0.0.

| 6.0.0 subpath | 7.0.0 disposition |
|---|---|
| `./controls` | → `./dark-mode-toggle` (import `DarkModeToggle` there; the collective alias is removed) |
| `./metric-badge` | consolidated → `./metric` (`Metric`) |
| `./metric-cell` | consolidated → `./metric` (`MetricCell` — icon-bearing cell) |
| `./metric-stack` | consolidated → `./metric` (`MetricStack`) |
| `./icon-tooltip` | removed — compose `./tooltip` over the trigger |
| `./icon-chip` | removed — compose `./chip` with an icon child |
| `./color-swatch` | removed — native color input; Aurora's swatch is demo-private |
| `./focus-scope` | removed — import `FocusScope` from `reka-ui` for a custom boundary |
| `./motion-curves` | removed — `CurveFn`/`MOTION_CURVES`/`motionCurve` gone; import callable easing from `@mkbabb/value.js/easing` |
| `./notification` | removed — use the retained `./toast` queue/presentation family |
| `./spa-view` | removed — compose Vue `KeepAlive` + `Transition` in the product shell |
| — | ADDED `./dark-mode-toggle`, `./metric`, `./styles/theme` (Tailwind `@theme` registration bridge) |

`InstrumentChassis` remains on `/instrument-chassis` but is no longer root-exported. The
7.0 peer line is `@mkbabb/keyframes.js@^6.0.0` + `@mkbabb/value.js@^4.0.0` (optional
`@mkbabb/pencil-boil@^0.9.2`); `perfect-freehand` is no longer a peer (vendored into
HandMark). See `MIGRATION.md` §7.0.0 for the per-prop rows.

[2026-09-17 · O-20 cure, residue lane 5A] True as 7.0.0 history, dead as a description of
today: the vendored copy left too. `src/components/handmark/freehand.ts`—the
perfect-freehand geometry core, MIT, vendored behind the HandMark L2 seam—was deleted at
`5a69ed9f`, and `perfect-freehand` now appears nowhere in `package.json`, `src/` or
`demo/`. `@mkbabb/pencil-boil` is not a peer at 9.0.0 either; the nine-name peer set is
listed in the bracket on the 6.0.0 entry below.

**Survivors (do not migrate):** `./labeled-field`, `./command`, and `./expandable-container`
are NOT removed — all three ship in 7.0.0 (verified present in the branch `exports`).
Repointing them would break working imports. But key-level survival does not imply
member-level survival: the `/command` KEY survives while its `MenuItemVariants` member is
removed — see the member-level removals below.

**Member-level removals from surviving keys.** Some 7.0.0 breaks drop exported members from
keys that still ship, so an `exports` keyset diff alone will not surface them. The complete
v6.0.0→branch member diff over the surviving subpaths (each verified exported by that key's
`v6.0.0` barrel and absent on the branch), grouped by subpath with a successor or `none`:

- `/motion-core` (the last three also rode the root barrel): `usePrioritizedTask` /
  `postTaskSafe` → `useYieldToMain` / `yieldToMain`; `vScrollRevealOnce` → `vReveal`;
  `NavigateOptions` → `ViewTransitionOptions`; `navigate` → `startViewTransition`;
  `supportsRouteTransitions` → `supportsViewTransitions`. The `usePrioritizedTask` companion
  types go with it: `UsePrioritizedTaskReturn` → `UseYieldToMainReturn`; `PostTaskOptions` /
  `TaskPriority` → none (`yieldToMain` / `useYieldToMain` take no options and expose no priority enum).
- `/surface`: `surfaceClass` / `decorationClass` → none (resolver internalized; compose `<Surface>`).
- `/card`: `CardSurface` → `CardVariant` + the `Surface` axis; `CardSpecular` → `SurfaceSpecular`
  (`/surface`); `ScrollCardProps` / `ScrollCardHeaderProps` (+ the `ScrollCard` components) →
  the ScrollCard family is retired.
- `/command`: `MenuItemVariants` → none (menu-row treatment internal). `/button`: `ButtonVariants`
  → `ButtonProps` / `ButtonEmphasis` / `ButtonSize`. `/toast`: `ToastType` → `ToastProps` /
  `ToastOptions`.
- `/drawer`: `DrawerClose` / `DrawerTrigger` → `DialogClose` / `DialogTrigger` (`/dialog`).
- `/instrument-chassis`: `InstrumentChassisVariant` → none (one material). `/blob`: `BlobVariant`
  → none (`BlobMerge` carries the smin-merge). `/carousel`: `CarouselNext` / `CarouselPrevious`
  → owner-local buttons from `useCarousel()` (`scrollNext`/`scrollPrev` + `canScroll*`).
- root `@mkbabb/glass-ui`: `METRIC_PLACEHOLDER` / `coalesceMetric` → none (coalescing is internal;
  pass `placeholder` on the `/metric` components). `MetricValue` / `MetricValueProps` are re-homed,
  not removed → import from `@mkbabb/glass-ui/metric`.

Completeness: the diff is complete once you also count the members already carried by a per-prop
row in `MIGRATION.md` §7.0.0 (`avatarVariants`/`AvatarVariants`, `toggleVariants`/`ToggleVariants`,
`sliderVariants`/`SliderVariants`, `ChassisDivider`, `InstrumentChassisPhase`→`InstrumentChassisState`,
`PaperBackdropFrequency`, `DockSection*`/`DockStack*`, `pagerWindow`/`PagerWindow`,
`SplitChars`/`useCharStagger`, and the goo/metaball facilities `useGooMorph`/`GooBarbellRefs`/`UseGooMorphParams`/`UseGooMorphReturn`,
`MORPH_SIGNATURES`/`MorphSignature`/`MorphSignatureName`/`MorphVector`, `GooFilter`, and
`useMetaballRenderer`/`UseMetaballRendererOptions` — all shipping through v6.0.0, removed at 7.0.0),
the §5.0.0 `/api` census (each `/api` member marked with its removal
version), and one mechanism-documented family excluded here — the
~67 `/motion` keyframes re-exports (`Easing`, `TimingFunction`, …). Whole-key drops are the export-map
delta above, not member removals.

**The recurrence rule:** the authoritative 6→7 migration surface is the export-map keyset
diff (`git show <tag>:package.json` exports), not this prose. Where the narrative and the
export keyset disagree, the keyset is load-bearing and wins.

- `HeaderRibbon` is persistent-only: one named toolbar on the shared functional glass
  surface and motion tokens. Its API is props `{ placement?, ariaLabel?, class }` plus a
  single `#items` slot. The collapsible mode, anchor button/slot, `anchorLabel`, and the
  reveal/pin/Escape machinery are removed (see docs/consumer-evidence/header-ribbon.md).
- `Progress` adds typed error and vertical states while retaining one numeric owner,
  one indicator, truthful indeterminate semantics, arbitrary maxima, and optional
  decorative marks.
- `Slider` replaces the public `sliderVariants` CVA with typed `variant`, `size`, and
  `invalid` props plus colocated CSS. Its Reka single/range, orientation, keyboard,
  touch, form, dock-hold, motion, and marks behavior is unchanged; coarse pointers use
  a real 44px root hit region without enlarging the visible rail.
- Dock removes the unconsumed `DockSection`, `DockStack`, and fisheye surfaces. Semantic
  groups use ordinary DOM plus `DockSeparator`; compact facet menus compose the existing
  dropdown family. Native overflow scrolling remains.
- Label now owns typed required/optional and disabled states in colocated CSS. Avatar
  owns one accessible identity, fallback/loading behavior, geometry, and status placement
  without the public CVA. Skeleton is one decorative reserved-shape recipe whose shimmer
  is absent under reduced motion; Separator retains its semantic/decorative hairline.
- `DarkModeToggle` moves from the vague `/controls` entry to `/dark-mode-toggle` with no
  alias. The eclipse long-press fork is removed; one native pressed command uses the
  shared interruptible press response and snaps spatial motion under reduced motion.
- `PaperBackdrop` is now a thin mount over the shared paper content-field recipe. Its
  per-instance opacity and frequency material forks are removed.
- `ScrollProgressRim` now paints above the glass material pseudo-layer so its inset band
  remains continuous at corners and cardinal edges.

## 6.0.0

The BI consolidation cut: fewer public names and interaction owners, one truthful
renderer-status seam, and the stable focused `ScrollProgressRim` implementation.
`CompletionSeal`, `Deck`, `Dock`, and `HandMark` remain public. The exact export-key
delta from 5.0.0 is one removal, `./stacked-icons`; no key is added or renamed.

### Breaking

- **Root `Section` is removed.** Use an ordinary semantic `<section>` and compose the
  required surface (`Card`, `PaperBackdrop`, or `InstrumentChassis`) explicitly.
- **Owner-internal members leave their family barrels.** Removed: `GlassCarouselPager`,
  `DialogScrollContent`, `ComboboxCancel`, `ComboboxSeparator`, `ComboboxViewport`,
  `DataTablePagination`, `DrawerOverlay`, `DrawerPortal`, `DropdownMenuPortal`,
  `ProgressDefault`, `ProgressGradient`, `ProgressLiquid`,
  `SelectScrollUpButton`, and `SelectScrollDownButton`. Their surviving public parent
  components own those details.
- **The product-specific sectioned Progress branch is removed.** `variant="sectioned"`,
  `segments`, `currentSegmentKey`, `activeProgress`, `useProgressGeometry`,
  `ProgressSegment`, and `SectionedCell` no longer ship. Use numeric `marks` for
  decorative checkpoints or own colored lifecycle phases in the product composition.
- **Constellation has one Canvas2D lifecycle.** `ConstellationExpose.backend()` and
  `parseColorRGBA` are removed; read the new `rendererStatus` ref/event when renderer
  identity or failure attribution matters.
- **Blob interaction is explicit.** A decorative `<Blob>` mounts no hit surface or
  pointer listeners. Supply `pressLabel` to opt into its named native button; `disabled`
  disables that surface.
- **Deck motion helpers are removed.** `installDeckSpring`, `deckEase`, and `DECK_SPRING`
  no longer ship; `useDeck`, keyboard navigation, `DeckPager`, and the `/deck` subpath
  remain.
- **Typewriter is text, not a hidden glyph control.** `interactive` and
  `backspaceToPosition` are removed. Render an explicit button when text editing is the
  user action.
- **`InkMark` is removed; use `HandMark`.** The implementation and `/handmark` subpath
  remain. **`StackedIconGroup` and `/stacked-icons` are removed**; owner-local DOM should
  express each avatar/icon cluster's actual controls and overflow.

### Added and changed

- `Progress` and `Slider` accept optional numeric `marks` that remain decorative and do
  not change stepping or model values. Continuous Progress now normalizes fill, lifecycle,
  and crescendo against arbitrary `max` values and grows from logical inline-start in RTL.
- `SegmentedTabs` now applies `ariaLabel` to both desktop and responsive owners, always
  reports tablist orientation, and adds `semantics?: "toggle" | "tabs"` so material and
  ARIA roles are independent. The historical `pill`/`underline` mapping remains the
  default.
- `/scroll-progress-rim` remains the minimal `ScrollProgressRim` segment renderer for an
  aggregate value or explicit segments; the broader retired `BorderProgress` surface is
  not restored.
- Aurora, Blob, Constellation, FourierField, and LiquidGrid expose/emit
  `rendererStatus` (`phase`, `engine`, `adapter`, optional `error`) with attributed
  WebGPU/WebGL2/Canvas2D/CSS fallback state.
- FuzzySearch paints matches with ordinary escaped `<mark>` elements. The bundled named
  `::highlight()` rules and empty `styles/utilities/animate.css` artifact are gone;
  `useTextHighlight` remains a caller-styled low-level Custom Highlight API.
- `DataTable` adds native-table `role`, `ariaLabel`, and `ariaColCount`, alongside
  `ariaRowCount`, `getRowAttrs`, `rowRef`, and `tabbableRowId`, plus
  exported `DataTableRowAttrs` and `DataTableRowRef` types, for caller-owned windowing.
  Logical row ARIA stays on the native table projection; responsive cards retain generic
  attributes, mounted-row refs, and the sole roving tab stop. Grid headers are row 1;
  empty-state presentation does not inflate the logical row count.
- The optional `@mkbabb/pencil-boil` peer is now `^0.9.2`; development pins immutable
  `0.9.2`. The HandMark geometry and boil imports build and test against that artifact.
  Pencil 0.9.2 itself declares Node 24/npm 11; Glass core remains Node 22 compatible
  when that optional peer is not installed.
  [2026-09-17 · O-20 cure, residue lane 5A] Not true at 9.0.0: `@mkbabb/pencil-boil` is not
  a peer and is absent from `package.json` altogether, as it is from `src/` and `demo/`.
  `peerDependencies` is nine names—`@lucide/vue`, `@mkbabb/keyframes.js`,
  `@mkbabb/value.js`, `@vueuse/core`, `reka-ui`, `tailwindcss`, `tw-animate-css`, `vue`,
  `vue-component-type-helpers`—of which `peerDependenciesMeta` marks three optional
  (`@vueuse/core`, `@mkbabb/value.js`, `tw-animate-css`).
- Release validation is direct (`typecheck`, build, tests) and tag publication retains
  npm provenance; packaging no longer depends on terminal tranche metadata.

### Fixed

- WebGL visibility disposal cancels pending resize-settle and fallback reveal frames and
  prevents their callbacks from running after teardown.

## 5.0.0

The joint BG/BH cut — the BG visual-convergence redesign lands with the BH structural
reshape as one major release, one migration event.

### Breaking

- **The `./api` discovery subpath is folded.** Its symbols re-home onto their owning
  subpaths — a pure consumer import-path swap with zero symbol loss for every surviving
  symbol (the retired viz, `/virtual`, and `/border-progress` types have no re-home target;
  those subpaths are in the removed-key table above, not re-homed). Most re-homed symbols
  were already exported by the owning barrel; the `_shared` orphans — `Surface` → `/axes`,
  `MenuItemVariants` → `/command`, `ControlSize` → `/forms` — each gain a re-export on their
  owning subpath. `MIGRATION.md` `## 5.0.0` carries the authoritative per-symbol map; the
  `package.json:exports` keyset diff (`git show <tag>:package.json`) is the load-bearing
  migration surface, not this prose.
- **[CORRECTION 2026-07-17] The 5.0.0 export-map dropped 20 keys, not one.** The `./api`
  bullet above originally read "(the ONLY dropped export key)" — corrected 2026-07-17: the
  original entry understated the export-key delta. The authoritative surface is the
  v4.2.0→v5.0.0 `package.json:exports` diff (20 removed, 7 added). Removed keys and where
  each consumer repoints:

  | Removed subpath (5.0.0) | Disposition | Guidance |
  |---|---|---|
  | `./api` | folded into owning barrels | this section + `MIGRATION.md` §5.0.0 |
  | `./goo-blob` | renamed `./blob` | this section + `MIGRATION.md` §5.0.0 `goo-blob → blob` |
  | `./context-menu` | folds onto the Menu family (`trigger="context"`) | `MIGRATION.md` §5.0.0 `BI.W-MENU-TRIGGER` |
  | `./hover-card` | folds onto `<Popover>` | `MIGRATION.md` §5.0.0 `BI.W-OVERLAY-UNION` |
  | `./hover-popover` | folds onto `<Popover>` | `MIGRATION.md` §5.0.0 `BI.W-OVERLAY-UNION` |
  | `./sheet` | folds onto `<Dialog placement>` | `MIGRATION.md` §5.0.0 `BI.W-DIALOG-PLACEMENT` |
  | `./confirm-dialog` | becomes a Dialog preset | `MIGRATION.md` §5.0.0 `BI.W-DIALOG-PLACEMENT` |
  | `./toggle-chip` | folds onto one explicit `<Chip>` family | `MIGRATION.md` §5.0.0 `BI.W-CHIP-FOLD` |
  | `./selectable-chip` | folds onto one explicit `<Chip>` family | `MIGRATION.md` §5.0.0 `BI.W-CHIP-FOLD` |
  | `./glass-panel` | retires onto `Card` / `<Surface>` / `.glass-resting` | `MIGRATION.md` §5.0.0 `BI.W-GLASS-DEDUP` |
  | `./border-progress` | retired; `./scroll-progress-rim` is the minimal successor | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./concentric` | retired viz | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./dot-flow-field` | retired viz | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./dot-matrix` | retired viz | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./goo-dot-matrix` | retired viz (re-home `<Blob>`) | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./paper-grid` | renamed `./liquid-grid` | `MIGRATION.md` §5.0.0 `BG.W-GRID-AFFINE` |
  | `./scrolling-text` | retired; render accessible text | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./virtual` | demoted to demo-local; not a library surface | `MIGRATION.md` §5.0.0 (BG/BH retirements) |
  | `./styles/critical` | removed; split critical-layer CSS unified into `./styles` (`index.css`) / `./styles.css` | net-new row (this entry) |
  | `./styles/deferred` | removed; split deferred-layer CSS unified into `./styles` (`index.css`) / `./styles.css` | net-new row (this entry) |

  Added at 5.0.0: `./axes`, `./blob`, `./blob-config`, `./chip`, `./liquid-grid`,
  `./scroll-progress-rim`, `./surface`.
- **[CORRECTION 2026-07-17] Member-level: the dock control/trigger fold removed exported
  `/dock` members without a 5.0.0 Breaking row** — corrected 2026-07-17. `DockIconButton`
  and `DockTabButton` (exported members of `@mkbabb/glass-ui/dock` at 4.2.0) fold onto one
  `<DockControl>` at 5.0.0 — `shape="icon"` is the default; `<DockTabButton …>` →
  `<DockControl shape="tab" …>`. Clean break, no alias. The `./dock` export KEY is
  unchanged; the members are the break. `DockSelectTrigger` / `DockDropdownTrigger` /
  `DockPopoverTrigger` likewise fold onto `<DockTrigger for=…>`. Per-symbol guidance:
  `MIGRATION.md` §5.0.0 `BI.W-DOCK-FOLD`.
- **[CORRECTION 2026-07-17] The orphan-trio's `MenuItemVariants` → `/command` re-export did
  not survive to the branch.** The `./api` fold bullet above states the three `_shared` orphans
  (`Surface` → `/axes`, `MenuItemVariants` → `/command`, `ControlSize` → `/forms`) each gained a
  re-export on their owning subpath. That held at 5.0.0 and 6.0.0 for all three, and `Surface`
  (`/axes`) and `ControlSize` (`/forms`) still ship on the branch — but `MenuItemVariants` was
  removed at 7.0.0 (the `/command` KEY survives; the member does not; see §7.0.0). The full
  v4.2.0→branch accounting is the 203-symbol `/api` census in `MIGRATION.md` §5.0.0 (203 total,
  141 live on a branch subpath, 62 retired or renamed).
- **`--ring` → `--focus-ring-color`** — the focus-ring color token renames (clean break,
  no alias). Consumers rename the reference; a transition-window read is
  `var(--focus-ring-color, var(--ring))`.
- **`goo-blob` → `blob`** — the `<GooBlob>` component renames to `<Blob>` and the
  `@mkbabb/glass-ui/goo-blob` subpath renames to `@mkbabb/glass-ui/blob` (no alias). The
  `BLOB_CONFIG_*` keys were already `BLOB`-prefixed (stable).
- **`src/subpaths/` (79 mirror barrels) deleted + the curated flat `src/*.ts` barrels
  relocate under `src/entries/`** — both source-only and key-preserving (the same
  `dist/<name>.js` chunk set emits; every published key resolves identically).

### Changed

- **The BG visual-convergence band** — the warm / weighty / liquid iOS-27 redesign: the
  unified `.glass-capsule` register, the `--motion-weight` governing scalar, the deep-glass
  and lensing refraction tiers, the dark luminous-transmissive material, the warm-chroma
  floor, the metal-shimmer triad, and the procedural-viz WebGPU-first suite all land as a
  paint upgrade with no public-prop break beyond the rows above.
- **The four-boolean motion scatter → the ONE `motion` axis** — `draggable` / `pressable` /
  `spring` / `liquidDrag` collapse onto `motion?: "full" | "reduced" | "off"` (default
  `full`); see the `MIGRATION.md` `## 5.0.0` motion-axis row.

### Fixed

- **The external payload trim** (`7813a695`) — `@lucide/vue` is externalized (removed from
  the eager bundle graph) and the dead `lucide-vue-next` / `vaul-vue` import strings are
  deleted with no alias, dropping the root-barrel first-paint payload.
- **The value.js de-straddle** — the `@mkbabb/value.js` peer floor rides to the single
  version keyframes' own value dep pins (the broken-singleton identity — no `^0.13 || ^1`
  straddle survives); `@mkbabb/keyframes.js` moves to the `^5.1.0` floor the shipped
  `useDragMorph` `snap:` option needs.

## 4.2.0

### The BD greenfield hardening wave — the warm / weighty / liquid redesign

The §3 gray root cause is CURED: a warm colourful `.paper-field` is transmitted behind every
surface (live-π light C 0.075 @ H79° / dark C 0.053 @ H68°, tealFrac 0), and the ONE shared
`.glass-capsule` register (warm-floor fill + `--glass-capsule-fill` override + the real
`--specular-intensity` hover lift) is composed by tabs · buttons · cards · chips · select ·
the dock selected pill — no per-component glass fork. The 1/φ `--motion-weight` governing
scalar + the loud `--ease-cartoon-punch` anticipation→punch `linear()` + the inert
`.cartoon-cast` cel shadow give every motion real weight (driver `.liquid-stage`→1, observer
`[data-autoplay]`→0).

**Headline fixes (all live-π verified):**
- The year-old **dock width-seizure** — the unbounded `--dock-root-ratio`/`-scale` machinery
  replaced by a bounded `--dock-live = collapsed + (expanded−collapsed)·clamp(0,t,1)` convex
  blend of two RO-measured-once endpoints; `--dock-punch-stretch` is a separate channel.
- The unifying **`useMorphField` WELD + ONE `GooFilter`** retiring ~12 forked morph mechanisms
  (GlassGooFilter/DockGooFilter removed; the dock-fission-goo double-mount killed).
- **`/dock/morph-showcase`** — the `view-transition` crossfade dodge (`--dock-morph-t ≡ 0`) →
  a real continuous metaball teardrop with √φ overshoot.
- The **carousel/deck goo** — a real barbell that wells-then-pinches (was a sliding band).
- The **11 procedural vizzes** warmed + RE-INVENT registers (aurora vividness lift, goo-blob
  mercury-colony split, dot-flow aurora-current, paper-grid the face term, …), warm/no-teal.
- The **category landings** — gray placeholder cards → live warm specimens, one-GL-budget
  frozen stills (≤1 GL context per landing).
- The responsive **hero clamp** (no off-page overflow); the broken **scroll-choreography** page
  (dead CSS ScrollTimeline → keyframes.js SpringProgress); the dead **useLiquidReveal**.

`design.md` gains the 8/12 laws-applied-universally, the cartoon / 1940s-technicolor register,
aristotelian √φ proportion, the canonical ios27 demos, and the cross-engine (Chrome + Safari)
floor. NO legacy, NO backwards-compat shims — a clean union onto the shared registers.

**Peer requirement:** `@mkbabb/keyframes.js` is now `^5.0.0` (adopted the keyframes 5.x major;
glass-ui's `SpringProgress`/`SmoothProgress`/`Draggable` usage is verified against 5.1.0).
Consumers on keyframes 4.x must upgrade.

## 4.1.0

### The honest paint-verified cut — the BB source-green/visually-broken disease CURED

BC — the anti-disease tranche. The BB cut shipped source-green gates over a visually-broken surface;
4.1.0 makes the gate measure PAINT, not source-mechanism. Every surface's warmth is verified by pixels:
`proof:ba-gestalt` is a ci-blocking 16-surface PIXEL roster (it decodes each surface's captured PNG and
asserts the warm-cream luminance/chroma/alpha band — a grey/missing/wrong-hue capture cannot pass), and
every wave closed born-RED→GREEN with a captured paint delta on real Metal GPU. The 96-wave build is
paint-gated end to end.

### Minor (additive) — the new surface

- **The WebGPU-first procedural-viz suite.** A third canvas backend (`useGpuSubstrate` — WebGPU-first,
  WebGL2 fallback, over the ONE `createCanvasLifecycle` leaf) + new viz: `<PaperGrid>` (`/paper-grid`),
  `<DotMatrix>` (`/dot-matrix`), `<GooDotMatrix>` (`/goo-dot-matrix`), `<Concentric>` (`/concentric`),
  `<DotFlowField>` (`/dot-flow-field`). Aurora, GooBlob, FourierField, and Constellation re-homed onto the
  dual substrate (WGSL primary + the byte-fenced GL fallback). The aurora anisotropic-Kuwahara painterly
  medium + the divergence-free curl-noise warp. `usePointerVelocityField` (the shared viz-pointer physics).
- **New subpaths:** `/deck` (the keyboard-paged aria-live DeckPager), `/completion-seal`, `/selectable-chip`,
  `/border-progress` (progress AS the element's border), `/spa-view` (the bounded view-cache pane),
  `/easing` (the boundary-law curve editor), `/virtual` (the homecoming windowing leaf).
- **iOS-27 glass identity:** the warm-cream maximal-glass default, the opt-in deep-glass tier
  (`--glass-depth`), the squircle refractive `--glass-refract` lensing axis, the per-instance chromatic
  `--glass-accent` rim, the bloom-from-source `.glass-reveal` / `useLiquidReveal`, the brand-metal triad
  (gold·silver·bronze) + the gold catch-light.
- **The motion canon** (`docs/precepts/motion-canon.md`): the ONE interruptible coupled spring-press
  (`useSpringPress`/`useLiquidPress`), the per-spring settle clock, compositor-only keyframes enforced
  library-wide, the native scroll-choreography register (no Lenis/GSAP), `useDragMorph` (pull-to-morph).
- **The dock:** the repaired liquid morph engine (compositor-transform over a reserved footprint), the
  dock-as-fuzzy-search (`useDockSearch`), the cockpit preset, the CTA-receive seat.

### Clean breaks (the no-backwards-compat house rule; each in MIGRATION.md)

- `<Button variant="solid">` retired (the unused bg-primary escape).
- `DockRail` → `<DockStack>` (the macOS hover-expand rebuild; the divider-carousel retired).
- `popover-animate` / `slide-in-from-side` retired → `.glass-reveal` (the 11 overlays re-point; a visual
  upgrade, no public-prop break).
- The fourier/constellation Canvas2D renderers → the WebGPU/WebGL2 substrate.
- The `secondary` Button variant reskinned onto the quiet glass register.

The cross-repo consumers (speedtest, slides, the Connectivity Atlas, fourier) adopt by-name on the `^4.x`
bump (the coherent-latest spine; the foreign-tree fence). Published via the gated-provenance `release.yml`
path (`--run full` siblings-absent before the tag).

## 4.0.0

### Major Changes

BA — the dark-register-rebuilt tranche close (4.0.0). The H4 major on two independent grounds
(the atlas register-D discipline — either alone forces a major):

1. THE A-LIST RESTORATION-AFTER-REMOVAL for a live 3.12.0 fork consumer. The Connectivity Atlas
   held `^3.12.0` on the d6 fork lineage (`feat/d6-library-3.10`); `onFlipSettled`, `/handmark`
   (HandMark/InkMark/BRUSHES), `PAPER_WASH_GROUND`, `useRouteTransition`, and the icon-morph
   `data-allow-motion` carve were absent on the 3.13.0 mainline (the break the atlas hit when
   `npm update`/`^x` silently traversed the bifurcation from 3.12.0 onto 3.13.0). 4.0.0 folds them
   back BY NEW SHAPE (the no-alias / no-backwards-compat house rule — a clean break IS a major).
   The full d6 lineage map + the A-list old→new migration table + the B-list fold-or-subsume table
   ship in `docs/tranches/BA/audit/W-ATLAS-RECONCILE-cut-notes.md`. The d6 lineage retires (the
   orchestrator fork-close protocol); 3.11.0–3.12.0 are deprecated pointing at 4.0.0.

2. BA's OWN clean breaks (any one a major under the no-alias rule), each in MIGRATION.md by name:
   - the disco retirement (W-GLASS-CAL) — the `btn-audacious`/`-gold` recipes + `sparkle-sweep`/
     `btn-gold-bg-sweep` keyframes + disco-grain knobs GONE (gold survives CALM; the static
     `.gold-shimmer` + `--glass-specular` registers STAY). Breaks `<Button variant="primary-audacious">`.
   - the tabs taxonomy cut (W-TABS) — `ui/Tabs` LEFT the public root barrel; SegmentedTabs
     `segmented`→`pill`; multi-select→ToggleGroup; the overflow responsive-collapse retired; the
     oval-blob default-ON indicator plate dead. [value.js: PaneSegmentedControl re-points]
   - the carousel-dots re-home (W-PAGER) — `CarouselDots` RETIRES onto `<PagerDots>` + `.glass-pager-ring`.
   - the tone-on-glass recompose (W-FEEDBACK-TONE) — Toast/Notification/Alert render tinted-glass,
     not opaque slabs; the 3 tone maps collapse onto ONE `.feedback-tone` recipe.
   - the static scroll-fade retirement (W-FADING-SCROLL) — `.scroll-fade-*` utilities GONE;
     migrate to `<FadingScroll>` (`@mkbabb/glass-ui/fading-scroll`).
   - PresetEditorField removed onto the Configurator chassis (W-CONFIG-CHASSIS).
   - the shared `{glass·veil·opaque}` surface axis (W-SURFACE-AXIS) — the Dialog `variant`→`surface`
     move + the GlassPanel↔Card reconciliation. [value.js: the /dialog + Skeleton consumers re-point]
   - the menu-row glass default flip (W-MENU-GLASS) — the flat `bg-accent` base dropped for
     `.glass-menu-row` (accent the escape). [value.js: the dropdown/context-menu register]
   - the `/underline`→`/handmark` DEC-8 fold (W-HANDMARK) — `GlassUnderline`/`/underline` RETIRE;
     the d6 hand-voice family re-lands on `/handmark`.
   - the dark-material token rebuild (W-DARK-MATERIAL) — dark glass TRANSMITS the live field; the
     `--glass-tint-*` re-resolutions + the `--primary` legendre-violet (token re-points).
   - the warm-chroma "no gray" floor (W-NO-GRAY) — the neutral ladder re-saturated above C 0.020.
   - the `--glass-blur-*` dial-back (W-GLASS-CAL B1, ~15-20%) + the per-spring `--spring-*-duration`
     vocabulary minted.
   - the `@source` re-point + the Select collision-bound/inner-scroll + the Slider size real-track
     geometry as shipped CSS (W-EMISSION). [value.js: the Slider/Select rendered-behaviour change]
   - `MetricBadge` `amount`→`value` (already shipped at AZ; re-flagged for the 4.0.0 consumer set).

The full migration is `MIGRATION.md` (the "BA → 4.0.0" section). The cross-repo adopt books:
`docs/tranches/BA/audit/slides-adopt-deploy-book.md`, `docs/tranches/BA/audit/valuejs-adopt-book.md`,
and the atlas close set in `W-ATLAS-RECONCILE-cut-notes.md` + FINAL §5/§12.

## 3.13.0

### Minor Changes

The AZ tranche — the reflection-bar release (the dock rebuilt, the floating-carousel rail, the adaptive auto-darken, the de-red iOS register, the blob page + studio, the motion suite + the curve-gallery keyframes isomorphism, the shell identity + configurator, hierarchy/suffusion/metric unification, the CSS carve, the prune-2 restores).

NOTE: the cut publishes as **3.13.0** (not the changeset-default 3.11.0) — the registry 3.11.x/3.12.0 are stale-lineage out-of-band publishes from a pre-prune tree; the cut number moves ABOVE them so `latest` resolves the true close. See `docs/tranches/AZ/waves/AZ.W-CLOSE.md` §X.2 (the lineage map).

Highlights:

- **Dock**: ONE orientation axis (the `variant` discriminant retired — clean break), the hairline switcher rail, `<DockRail>` evolved into the floating-carousel facet chip strip OUTSIDE the dock box (box INVIOLATE; the in-dock facet groups deleted), tap integrity (`useDockClickIntegrity`), the collapse flicker killed, the coarse-pointer scale knobs (`--dock-mobile-scale`/`--dock-coarse-scale`), the iOS-glassy de-red'd interactive register (`--dock-selected-accent`/`--dock-control-press-bg`), the V↔H morph showcase (`useDockOrientationMorph` + `useLiquidFlex`).
- **Adaptive glass**: the unconditional self-engage legibility floor + the sampled-luminance observer (`useGlassBackdropLuminance`, dock default-ON), the AA tint floor recalibrated to 20%.
- **Card**: the `surface="veil"` register (borderless+rimless legibility plate).
- **Metric family**: `coalesceMetric` core; `amount` → `value` (breaking, no alias).
- **Restored subpaths**: `/header-ribbon` + `/glass-panel` (live keyframes.js consumers; the AY census mis-prune reversed).
- **DockRail**: `items: DockRailItem[]` replaces the retired `entries: string[]` (clean break).

## 3.10.1

### Patch Changes

-   **The true AY close cut.** The registry `3.10.0` is a stale pre-close artifact published outside the gated release path (it still ships the four pruned subpaths and lacks `/underline` + the close work); it is deprecated on npm with a pointer here. `3.10.1` is the AY close tree — pin this. No code delta beyond `3.10.0`'s intended content; the version line below describes what ships.

## 3.10.0

### Minor Changes

-   **AY — the corrective close: every visual band LIVE-VERIFIED, the substrates rebuilt where the user's live audit said they were broken, and the codebase carved + colocated.** AX landed headless-green but visually broken; AY re-grounded to HEAD and drove every band to a captured-DELTA close under the cardinal gate (`proof:live-verified-ledger` — a "live-verified" claim owes an on-disk `.png` + a π readback, with freshness headers, IHDR dimension asserts, and a GREEN-on-real-surface clause).
-   **The substrate rebuilds (the user-audit fixes, root-caused)** — the blob's "broken" state was ONE category error (a page-background mount of a contained droplet) — fixed at the mount, the cream bead restored with a warm-red mood band the constellation focal + fourier comet share (`proof:substrate-cohesion`); the van-Gogh aurora's marble root-caused to the shared oil cascade and rebuilt as analytic crescent-comma dabs (live GPU π readback, 35× faster); the aurora + blob configurators rebuilt on the library `Configurator`; the fourier field's render register rebuilt to the fourier-analysis reference; the constellation gains `opacityCeiling` recession + a deterministic `?freeze` frame.
-   **The dock, finished** — the collapsed pill a perfect circle (the height-lock × width-floor oval root-caused); the morph layout-isolated so expand/collapse never reflows the surrounding container; the nav-pattern (home-left, utility controls at the trailing end behind a `DockSeparator`, the dark-mode toggle sized to the icon register at the bottom of the rail); `DockBackgroundToggle` actually parks the background in both dock states.
-   **Structure** — every god-module carved into cohesive colocated sub-modules (`proof:no-god-module` + a per-violator growth RATCHET); the feature-dir colocation convention (components at root, `composables/`, `constants.ts`, shaders, skeletons, README) enforced by `proof:colocation`; the style monolith carved into cascade-order-safe partials; the design-idiom home at `docs/precepts/design-idioms.md`.
-   **The ruthless prune** — `./deck-progress`, `./header-ribbon`, `./glass-panel`, `./instrument-rail` subpaths RETIRED (zero consumers each; clean break, no aliases); the dashboard filler story + `evalFourier` deleted; `watercolor-dot` KEEP-EVIDENCED.
-   **NEW `@mkbabb/glass-ui/underline`** — `<GlassUnderline>`, the hand-drawn SVG draw-on underline transposed from the sci-report R&D: three clocks (`load`/`scroll`/`static`), a declarative `active` edge, PRM set-not-drawn parity, filter-free, no `.dark` block (the `color` prop wins both grounds).
-   **The squircle family decided once (W56b)** — `--corner-shape-{dialog,sheet,panel,hero}` all resolve `superellipse(var(--corner-k-squircle))` inside the `@supports (corner-shape: superellipse(2))` PE gate over the un-gated `border-radius` round fallback; cards/pills/buttons stay round by policy (`proof:squircle-language` reconciled).
-   **Slider + drawer + the studio chrome** — the two-variant slider held (standard glass scrubber + spectrum, thumb-invisible per the user mandate); the aurora + blob configurators on the library `Configurator` with atoms as the single door.
-   **The close is a gate** — `proof:ay-final` aggregates the 8 close clauses (the cardinal arms, the disposition register, the budget, the orphan scan, staged-or-cut, clean-tree) so "is AY done?" is one born-RED→GREEN command.

## 3.9.0

### Minor Changes

-   **AX — the GOLDEN convergence: glass-first MAXIMAL, the dock perfected, every page a glass container over a rich background, and the cardinal-lesson capture discipline made a forcing function.** The headline is `--glass-level`: ONE typed inheriting `@property` scalar threaded through both glass ladders at their single sites, so glass is the DEFAULT surface register for every band (containers, chrome, buttons, content panels) with `level=0` the opaque escape (`.glass-opaque`, the `opaque` CardTier rung, and the a11y brackets all ride the one path). The four divergent glass recipes (SegmentedTabs, ui Tabs, Alert, TagsInput) reconciled onto the one model; W55's adaptive `--glass-tint-*` axis darkens glass over light so the maximal default stays legible.
-   **The dock, perfected** — every dock on ONE `<GlassDock>` root with the home-left `#persistent` nav pattern + `<DockSeparator>` dividers + a glass-first selected register (the keyframes-dock model); the collapsed pill correctly sized; the hover a 3-channel glass register (bg → glass-resting, scale, specular gleam) reading on hover; the 19 resting specular tracks cleared to 0; `dock.css` carved into cohesive partials.
-   **Every page a glass container over a rich background** — the StoryPage→StoryHero chassis wraps each page in a glass card; the hero pages each demonstrate glass over a unique aurora / constellation / fourier / paper background.
-   **The soundness battery** — five forcing functions land FIRST: `proof:live-verified-ledger` (a wave is `live-verified` only with a fresh on-disk `.png` DELTA), the `tests/` typecheck fold, `proof:consumer-staleness` (the reverse cross-repo gate), `gates.mjs --emit-ci` + `proof:gen-ci-fresh` (ci.yml is a byte-matched generated artefact), and `proof:disposition-live`.
-   **W56(R1) squircle** on dialog/sheet; the gate-pattern un-trapped; the blob a lit contained droplet; the aurora black-bar root-fixed; the configurator animates on the snappy spring; dark-mode semantic contrast to AA; the comfortable `--ui-scale` axis; the forced-colors glass skin; the slider's integrated-cylinder + squircle-spectrum; the 12-category storybook IA.
-   Clean break, no aliases (the Button `default` is now glass; `solid` is the opaque escape). Every shipped wave carries a captured live DELTA under `docs/tranches/AX/audit/visual/`.

## 3.3.0

### Minor Changes

-   AV — the dock rebuilt from first principles + aurora-fix + the iOS-26 glass evolution + the legacy/god-module sweep (the 3.3.0 cut, atop AU).

    **Dock-rebuild (AV.W9, the headline correction).** The AU dock-motion overhaul shipped a native `@supports (interpolate-size: allow-keywords)` width-morph arm. At runtime it FROZE the dock — the native `calc-size()` arm drove `width` on the browser clock while the FLIP `SpringProgress` driver wrote inline `width` per frame, a dual-driver race over one property. The static gates passed because they check source structure, not paint. AV.W9 retires the `interpolate-size` arm and the parallel discrete-visibility arm: ONE `SpringProgress` driver owns the width morph on every engine (the orthogonal View-Transitions path is kept and forks cleanly). The spring drives container size in pixel space; an interrupted/retargeted gesture re-seats the live solver from its current (value, velocity) instead of reconstructing from rest (velocity-continuity). The press spring is momentum-gated (smooth, no overshoot). New behavioral gate `proof:dock-animation-live` (Playwright frame-samples that width+opacity actually morph over frames and co-settle); the two static dock gates demoted to `structure`.

    **Aurora OETF fix (AV.W1).** The aurora shader emitted linear sRGB with no OETF (~2.2× too dark). It now applies `linearToSrgb()` before the `fragColor` write (matching the blob), plus fwidth stroke AA and a 1-LSB IGN dither. Gate `proof:aurora-space-gamma`. The OETF + Ottosson matrices + FBM rotation now live in ONE shared GLSL chunk (`procedural-color.glsl.ts`) both shaders splice, so they can never re-diverge (`proof:shader-shared-source`).

    **Two-slider unification (AV.W11).** Exactly two sliders ship: `standard` (a continuous iOS knob — `border-radius:50%`, no border, reading as a swelling of the capsule, with the four-state halo and the iOS press spring) and `spectrum` (the gradient-track color slider). The other variants retired; consumers ported. Gate `proof:slider-two-only`.

    **iOS-26 Liquid Glass evolution (AV.W15).** Token-edits over the warm-cream identity (held): per-rung saturate, a `--glass-edge-light` rim, content-aware under-shadow, and a pointer-anchored moving specular (`@property`-animated, reduced-motion-guarded, with a `var()` fallback; SVG `feDisplacementMap` refraction stays an `@supports`-gated progressive-enhancement garnish). The no-glass-on-glass discipline documented. Gate `proof:liquid-glass-tokens`.

    **Perf (AV.W7).** Content-visibility offscreen-pause on the `useWebGLCanvas` substrate (the RAF parks when the canvas scrolls off-screen and resumes on return); `contain:content` + a backdrop-blur budget clamp; an on-demand `will-change` lifecycle on the dock (never standing); the prefers-reduced-motion freeze lifted into the substrate with a live `matchMedia` re-monitor; a `DockBackgroundToggle` pause/play control (WCAG 2.2.2, available to all users); DPR + budget tokens. Gate `proof:offscreen-pause`.

    **Legacy-excision + fail-explicit (AV.W12).** Silent error-swallows made explicit (`useClipboard` names the failing channel; `GooBlob` requires an explicit config; `useGlobalDark` throws on a conflicting re-seed); genuine `@supports` progressive-enhancement kept with sentinels. Per-version tranche commentary moved out of the barrels to the CHANGELOG. The shader crayon special-case hoisted to a peer; the shader ID maps sealed to typed dispatch.

    **God-module decomposition (AV.W13).** No `src/` file exceeds 500 lines: `aurora.frag.ts` (819→348), `useSortable.ts`, `Progress.vue`, `runtime.ts`, and `metaball.frag.ts` each split into cohesive sub-modules (public shapes unchanged). Fixed the carousel-progress break (a silent sectioned `modelValue` override → a prop-boundary contract). Gate `proof:no-god-module`.

    **DI + hygiene (AV.W14, AV.W5).** A canonical `createStrictContext`/`createOptionalContext` factory generalizing the hand-rolled context triplets; all tests relocated out of `src/` to a top-level `tests/` mirror; nested imports hoisted (the keyframes lazy boundary kept); the 58 one-line subpath barrels collapsed into a `src/subpaths/` metadir. Gates `proof:no-test-in-src`, `proof:no-nested-import`, `proof:di-consistency`, `proof:subpath-enumeration`.

    **Modern Tailwind v4 + storybook (AV.W16, AV.W10).** Completed the `@theme inline` migration (fixing a latent `rounded-card` paint collision); container queries on the chassis + typography. The demo storybook re-organized into a coherent IA with the substrate stories surfaced; the demo font defaults corrected to the shipped face canon. Gates `proof:tailwind-v4-idiom`, `proof:storybook-ia`, `proof:font-canon`.

    **The blob trio + `/color` + the WebGL substrate (AU.W5-W7, carried).** The value.js-only `/color` leaf (OKLCh primitives + the injected `ColorResolver` seam), the generic `useWebGLCanvas` substrate, and the `/goo-blob` + `/watercolor-dot` subpaths. The metaball OKLCh shader-color port is proven bit-identical to value.js's CPU result (`proof:blob-color-equivalence` 8/8).

    **W9 supply + Fraunces + component splits (AU.W4/W9/W10, carried).** Button `size="icon-sm"`, Select `size`, Dialog `showClose`, `ConfiguratorLayer dividers`, `darkModeSyncScript()` FOUC, `useGlobalDark({ initialValue })`; the variable Fraunces display face; the ContinuousTimeline + BouncyToggle splits.

    **value.js peer (E-valuepeer) — sequencing note.** value.js is `0.10.0` on npm at this cut; the in-tree peer stays `^0.10.0` so installs resolve today. The downstream sequence publishes value.js `0.11.0` first, then the peer bump rides a later cut — a manifest-range precondition, not a runtime change (the blob-color contract is proven bit-identical against value.js's CPU port).

## 3.2.0

### Minor Changes

-   AS — the gate-integrity substrate (inv-θ), the modern-web leverage AR left, the AS.W7 visual/design correctness pass, and the AS.W2b publish-floor fixes. Published through the repaired release pipeline with npm provenance.

    **Consumer-facing wiring changes:**

    -   **`@mkbabb/keyframes.js` peer widened to `^2.2.0 || ^3.0.0`.** keyframes 3.0.0 is now the published `latest`; glass-ui is validated against both (it consumes only the light static engines — `SpringProgress`/`NumericAnimation`/`SmoothProgress` — which are unchanged across the 2.2.0 light/heavy boundary). Consumers may pair glass-ui 3.2.0 with either keyframes major.
    -   **`@mkbabb/value.js` is a peer dependency and is no longer inlined into `dist/aurora.js`.** The aurora OKLab color core consumes value.js's Ottosson core (deduped, SSR-safe — no 1×1-canvas), and value.js is externalized from the bundle (aurora gzip 47.7 → 16.8 KiB). Aurora consumers install `@mkbabb/value.js` as a peer.
    -   **The `/styles` bundle now ships glass-ui's own component-utility rules (`dist/styles/components.css`).** A bare consumer that imports `@mkbabb/glass-ui/styles` without an `@source` glob now paints the component vocabulary (`rounded-panel`, `text-muted-foreground`, the `--spacing`/`--text-*` bases the utilities reference, …) instead of rendering silently unstyled. The `@source` directive is still recommended for utilities your own templates use; it is no longer required just to style glass-ui's components.

    **New surface:**

    -   `deriveAurora(seed, { stopCount, harmony, … })` + the `AuroraHarmony` union — seed-to-palette generation (`@mkbabb/glass-ui/aurora`).
    -   `usePrioritizedTask` / `postTaskSafe` — `scheduler.postTask` priority scheduling with a `MessageChannel` + `AbortSignal` fallback (`@mkbabb/glass-ui/motion-core`).
    -   `useTextHighlight` — named CSS Custom Highlight wrapper, now multi-instance safe (surfaces sharing a name multiplex their ranges under one registry entry) (`@mkbabb/glass-ui/dom`).
    -   `GlassDock` gains `overflow?: "grow" | "scroll"` (+ the `.dock-scroll-x` / `.dock-scroll-y` utilities) so a dock that exceeds its track scrolls instead of growing.

    **Platform:** G1 density `@container style(--density)` over the kept `[data-density]` base; G2 `@container scroll-state(scrollable)` retiring an overflow-fade JS listener. **Visual/design:** the AS.W7 pass fixed 13 reported defects (the muddy dark background, the aurora overhaul, the configurator rounding/merge, the hero surface, the golden drag-ring radius, …). **Tooling (inv-θ):** the proof-gate fleet is now a pure, sibling-portable function of one `constellation.mjs` membership + one `gates.mjs` manifest (local == ci == release as filters), gitignored gate output, a lockfile re-drift guard, and a `proof:components-css` gate.

## 3.1.1

### Patch Changes

-   AR.W2 — the binding-correctness floor.

    Fixes the GlassDock `view-transition-name` collision: a module-level counter restarted per module-graph copy, so two docks on a page minted the same name and the browser rejected the transition. `dockId` is now minted from `useId()` (app-scoped, collision-free across module-graph copies), and a new `proof:vt-names` static gate makes the violation class structurally impossible (every VT/anchor-name mint must derive from `useId()` or a documented page-singleton, never a module counter).

    Consumer-correctness folds: `ConfiguratorLayer` applies `inert` to its collapsed body (closes an `aria-hidden-focus` violation — the focusable children no longer sit under `aria-hidden`); the Configurator sections now round at the container root (the per-section `rounded-panel` that deformed the inner `border-b` dividers is removed — rounding is owned by the container clip).

    Release CI repaired — the `package-lock.json` resolves `@mkbabb/*` from the registry (not the dev symlinks) so `npm ci` succeeds on a clean runner, and the workflows run node 24 (against `engines: >=22`).

## 3.0.0

### Major Changes

-   AO — self-measurement truth, CSS-architecture pass, legacy purge, and the speedtest-AQ consumer-gap fold.

    BREAKING: the deprecated `useSpringOrchestrator` / `UseSpringOrchestratorOptions` back-compat alias is removed. Migrate to `useNumericTransition` / `UseNumericTransitionOptions` (an identity rename — no call-shape change).

    Self-measurement truth:

    -   The bundle budget gate now measures the real combined `dist/styles/index.css` consumer draw (the full cascade + the folded SFC bundle, ~75 KiB gzip), not the SFC-only fragment — a regression in any cascade rung now trips the gate. Re-based the ceiling against the honest number with per-subpath drift enforcement.
    -   `iter-build` and the canonical build no longer wipe each other's `dist/styles` (`publishStyleAssets` shared across both Vite configs).
    -   Dropped the dead `--max-old-space-size=8192` build prefix (the api-extractor toolchain it served is gone; the build peaks ~700 MB) and resynced the build documentation.
    -   Resynced the root-surface contract proof to the real barrel and hardened the package `prepare` dts guard.

    CSS-architecture pass: consolidated the cascade (dock dedup, `:where()` hoists, prose trim) for ~6.5 KiB gzip of genuine headroom; fixed a `drawer.css` double-`hsl()` bug.

    Consumer-gap (speedtest AQ):

    -   Aurora: demand-driven, visibility-paused render loop (idle GPU recovers; reduced-motion still static).
    -   InstrumentChassis: breakpoint-correct child-geometry reserve (mobile CLS).
    -   `useIdleReady`: new `requestIdleCallback` idle-gate composable (sibling of `useViewportReady`).
    -   `Toaster`: new `position` prop (default unchanged).
    -   New `--surface-public-data-panel` theme token.

-   AP.W3 R0G-7 — `/motion-core` engine-free carve.

    BREAKING: the keyframes-FREE motion leaves carve off `/motion` onto a new flat `@mkbabb/glass-ui/motion-core` subpath so a cheap-leaf import never statically reaches `@mkbabb/keyframes.js`. The v2.0.0 "whole motion barrel moves as one SCC" rationale is overturned — a consumer touching ZERO keyframes (e.g. `useIntersectionPause` only) still dragged the ~125 KB engine onto its eager graph because the joined `export *` barrel made the SCC, not the leaves. v3.0.0 breaks the barrel.

    -   New flat subpath `@mkbabb/glass-ui/motion-core` (`src/motion-core.ts` → `src/composables/motion/core/index.ts`): `useStaggerReveal`, `useScrollProgress`, `useRAFLoop` (+ `RAFLoopTiming`), `useIntersectionPause` (+ `PausableRuntime`), `useStagger`, `DAMPING`, `SNAP_THRESHOLD`. Keyframes-FREE AND vueuse-FREE: `dist/motion-core.js` reaches neither heavy peer.
    -   `@mkbabb/glass-ui/motion` keeps the keyframes-BEARING set: `useSpring`, `useSpringMount`, `useSpringPress`, `useNumericTransition`, `useAnimatedNumber`, `useAnimatedNumberMap` + `DAMPING`/`SNAP_THRESHOLD` (the `constants` module is duplicate-exported on both barrels — pure data; the bearing leaves read it). `RAFLoopTiming` + `PausableRuntime` move to `/motion-core` (no bearing leaf references them).
    -   `installDarkModeSync` relocates from `/motion` to `@mkbabb/glass-ui/dark` (`src/composables/motion/installDarkModeSync.ts` → `src/composables/dark/`). It is keyframes-free but vueuse-bearing (reads `useGlobalDark`), so it homes on the vueuse subpath family rather than the engine-free carve.
    -   Wiring: `vite.library.ts` adds the `motion-core` entry; `package.json` `exports` adds `./motion-core` (contract-v2 `types`+`import`) and `typesVersions["*"]` adds `motion-core → dist/motion-core.d.ts`.
    -   NO back-compat alias on `/motion` for the relocated symbols (inv 47); consumers rename per call site. Rename table in MIGRATION.md §v3.0.0.

-   AP.W3/W4 — consumer-contract completion + control-flow derivation + the false-witness coda.

    -   R0G-6 — `DockIconButton` meets the WCAG 44px coarse-pointer target. The v1.4.0 floor was real CSS but SHADOWED: the always-present `.glass-dock[data-density]` (0,2,0) setter beat the bare `.glass-dock` (0,1,0) coarse floor, pinning the touch box at 40px. The coarse block now selects `.glass-dock[data-density]` (wins by source order), lifting `--dock-control-size` — which the button box AND the dock width-math both read, so the slot reserves 44px (no overflow). Fine-pointer rendering byte-identical.
    -   Aurora — the render loop derives its run-state from a suspend-source SET (`tab-hidden`/`off-screen`/`manual`) instead of three uncoordinated owners of one `running` boolean. Resume-while-still-off-screen is structurally unreachable (a reason-keyed resume cannot clear a reason it did not set). One observer owns visibility, one owns intersection. `drawFrame` byte-identical; reduced-motion still static.
    -   `DockLayerGroup` — fixed a vertical-overflow bug: the layer pane was hardcoded to a no-wrap row, forcing a `vertical` group's content onto one horizontal line. Vertical groups now stack/wrap/block-size to the height the stack animates. Horizontal byte-identical.
    -   The proof gates made honest: `proof-consumers-static` no longer flags `@import`/`@source` directives that live in consumer COMMENTS (a string-aware comment-strip), and the per-subpath drift gate reads a committed baseline instead of the one it overwrites each run.

    NOTE — the speculative "cascade derives itself for ~7-12 KiB reclaim" pass was investigated and DECLINED: direct measurement (deterministic build) found every form of the token/tier/four-state single-sourcing refactor byte-NEGATIVE (+1665 / +356 / +100 gzip). gzipped CSS is compression-saturated and the `@theme` bridge is idiomatic namespace-registration, not duplication. The cascade ships as-is; the only genuine reclaim was AO's prior pass. (See `docs/tranches/AP/audit/W2-cascade-derivation.md`.)

> **AC.W6 + AC.W8e cohort cross-reference (speedtest tranche AC).** The
> v1.5.0 + v1.5.1 + v1.6.0 minor/patch trio shipped as the AC.W6 cohort;
> v1.7.0 adds the AC.W8e AB+1-subset substrate (two new primitives + a
> toggle-variant addition). Each glass-ui release pairs 1:1 with a
> speedtest wave; the cohort consolidates as one continuous narrative.
> Cross-reference map:
>
> | glass-ui tag                | speedtest wave | Theme                                                                                    |
> | --------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `v1.1.0` (retro, `a28560f`) | AB.W4 close    | AB Living-UI canon (retroactive anchor; W6a)                                             |
> | `v1.5.0` (`8246e07`)        | AC.W6b         | OFL font self-host subsystem—Plus Jakarta Sans + Fira Code                               |
> | `v1.5.1` (`099910d`)        | AC.W6c         | Chassis `--phase-color-label` cascade for WCAG label register                            |
> | `v1.6.0` (`e238862`)        | AC.W6d         | Primitive expansions—MetricRow + MetricStack + AnimatedDigit + `::before` -15px hit-area |
> | `v1.7.0`                    | AC.W8e         | AB+1 substrate—`<MetricCell>` + `<ResponsiveTabs>` + `<ToggleGroupItem variant="card">`  |
>
> Speedtest reference: `docs/tranches/AC/AC.md` §AC.W6 + §AC.W8 + `docs/tranches/AC/waves/W6{a,b,c,d,e}-*.md` + `docs/tranches/AC/waves/W8.md`. Tags v1.5.0 + v1.5.1 placed retroactively at AC.W6e close.

## 2.1.0—2026-05-28—AN F-tranche root-redress (styles completeness · detented Drawer · role contracts · chassis canon)

Additive minor. The AN cohort closes the eight gaps the muster (dine-vote) F-tranche redesign surfaced at the glass-ui root—five surface gaps plus three intrinsic-primitive role-contract residues from the F.W8.6 axe sweep—plus the folded-in SP-1 (muster-G `Toast.duration`). No break: every change is opt-in via new props/defaults or documentation. Plan + close: `docs/tranches/AN/AN.md` + `docs/tranches/AN/FINAL.md`.

-   **Gap 1 — `/styles` completeness (AN.W1, LANDED).** `@import "@mkbabb/glass-ui/styles"` now resolves the COMPLETE stylesheet—the token cascade AND the compiled SFC `<style scoped>` component CSS (Aurora's `.aurora-root` grid layering, Progress/Slider/Notification scoped rules). `vite.config.ts` `publishStyleAssets` folds `dist/glass-ui.css` into `dist/styles/index.css` (Shape A). The v0.9.x second `@import "@mkbabb/glass-ui/styles.css"` bridge retires from the consumer head. `proof:theme` green.
-   **Gap 2 — Tailwind template-utility emission (AN.W2, DOCUMENTED — Option B).** The library's compiled templates emit utility classes (`h-full`, `w-full`, `shrink-0`) + CVA variant classes (`text-destructive-foreground`, `rounded-pill`) that a consumer's content-scan must reach. CLAUDE.md §Consumer wiring now documents the `@source "../node_modules/@mkbabb/glass-ui/dist"` directive as a binding contract with the same authority as `tw-animate-css`. Option A (ship ≈22 KB-gzip pre-generated utilities) rejected on payload + pipeline-fragility grounds. Zero new dist payload.
-   **Gap 3 — detented + non-modal + live-behind Drawer (AN.W3, LANDED).** Additive `Drawer mode?: "modal" | "live-behind"` (default `"modal"`); `mode="live-behind"` bundles `modal:false` + `shouldScaleBackground:false` + `snapPoints:[0.12,0.5,1]`, each overridable. `DrawerContent` gains `showOverlay?: boolean` (default `true`). New `src/styles/drawer.css` (cascade rung 17) carries the `.glass-drawer` surface + peek-handle detent grammar. `DrawerMode` type co-exported; `Drawer*` stays root-barrel. Detents land exactly at 12/50/100% of viewport; no focus-trap + no page `aria-hidden` under `modal:false`. Upstream note: vaul-vue does not re-snap an already-open sheet from an external `activeSnapPoint` write (not a glass-ui bug; programmatic set lands the OPENING detent).
-   **Gap A — StatusDot role contract (AN.W4, LANDED).** `<StatusDot :aria-label>` emits `role="img"` (decorative case stays role-free). Closes the F.W8.6 `aria-prohibited-attr` site.
-   **Gap B — SortableHandle role contract (AN.W4, LANDED).** The default `as="span"` grip emits `role="button"` + `tabindex="0"`; `as="button"` drops both (native). Closes the second `aria-prohibited-attr` site.
-   **Gap C — NumberField label binding (AN.W4, DOCUMENTED — verdict C2).** The AM.W0.2 `inheritAttrs:false` + `v-bind="$attrs"` chain reaches the inner `<input role="spinbutton">` on all three name channels (`aria-label`, `aria-labelledby`, `<Label for>`). The F.W8.6 residue was a consumer-side `role="group"` wrapper-label gap (a wrapper `aria-label` does NOT propagate to the input); documented as the binding contract in CLAUDE.md §Component architecture.
-   **SP-1 (folded from muster G) — Toast.duration (LANDED).** `duration?: number` added to the `Toast` interface (`use-toast.ts`); the forward chain already carried it to reka `ToastRoot`. `toast({ title, duration: 6000 })` now typechecks.
-   **Gap 6 — InstrumentChassis phase canon (AN.W6, DOCUMENTED — "ping" canon).** No additive `"scoring"` union member ships; `"ping"` is documented as the canonical generic-active phase (CLAUDE.md §Component architecture). A speculative `"scoring"` member with no consumer would be overfit substrate.
-   **Gap 4 — interruptible MetricStack reorder recipe (AN.W5, ARCHIVED — 2-consumer gate).** muster v1 is settle-on-pointerup; zero realised consumers. Wrote no source. Realisation condition: ≥ 2 consumers declaring a mid-drag-reorder pattern.
-   **Gap 5 — dock panel-host variant (AN.W6, ARCHIVED — 2-consumer gate).** muster's F redesign cut "the dock IS the app"; zero realised consumers. Wrote no source. Realisation condition: ≥ 2 consumers declaring a tall-vertical-pane stacked-control pattern.

Cross-repo handoff: muster consumes via the npm publish of `2.1.0` (the `file:` seam retired in muster's G tranche). muster's G.W4 auto-close fires on publish—bump `^2.1.0`, retire the two `styles.css` bridges + the `MusterDetentSheet` stopgap, and verify the three axe classes (StatusDot · SortableHandle · NumberField) at ZERO.

## AL.W4 Lane D—2026-05-26—MetaballCanvas publisher retire (G-W3-3 §6 zero-consumer)

The G-W3-3 audit verified zero live consumers of the `@mkbabb/glass-ui/metaballs` subpath across the constellation (speedtest, glass-ui internal, value.js, bbnf-buddy, words). The publisher had been kept after AK retired the speedtest consumer; AL.W4 Lane D retires the publisher now that the consumer cohort is empty. Discharges **AL-CARRY-METABALLS-PUBLISHER-CONSUMERS** (AL-SEED.md §5 row 2).

-   **Source retired** — `src/components/custom/metaballs/` deleted in full (`MetaballCanvas.vue`, `useMetaballs.ts`, `shaders.ts`, `types.ts`, `index.ts`, `__tests__/MetaballCanvas.test.ts`).
-   **Sub-barrel + dist artefacts retired** — `src/metaballs.ts` deleted; the `metaballs` entry retires from `vite.library.ts`; the `./metaballs` `exports` row + `metaballs` `typesVersions` row retire from `package.json`; `dist/metaballs.{js,d.ts}` no longer emit.
-   **API discovery layer retired** — `src/api/index.ts` drops the `MetaballConfig` + `MetaballPositioning` type re-exports + the `DEFAULT_METABALL_CONFIG` constant re-export + the Metaballs scope-criteria parenthetical.
-   **Tests realigned** — `tests/public-surface.spec.ts` drops the `MetaballsSurface` import + the `metaballs` subpath assertion + the `MetaballCanvas` non-core-root retirement pin. `tests/configurator-recursion.spec.ts` inlines a local `AxisConfig` fixture (preserving the exact 7-axis topology that drove the F-ε-3 repro) so the Configurator-recursion test no longer depends on the retired metaballs publisher; the host renames to `MultiAxisConfiguratorHost`.
-   **Demo retires** — `demo/stories/motion/metaballs.vue` deleted; the manifest row retires; `demo/stories/compositions/hero.vue` drops the ambient metaballs backdrop (the warm-palette radial gradients carry the hero composition unaided); `demo/stories/data/search.vue` drops the `Metaball canvas proof` fixture row; the `aurora.vue` doc-string consumer-list refers to the canonical Configurator primitive without naming the retired story.
-   **Docs realigned** — `README.md`, `CLAUDE.md`, `MIGRATION.md`, `DESIGN.md` lose live references to MetaballCanvas / Metaballs / MetaballConfig / DEFAULT_METABALL_CONFIG. Historical bug-fix lineage (K W7 Configurator P0 absorb; L W7 Lane B Aurora unification) survives — the route name `/motion/metaballs` is load-bearing context for those narratives. DESIGN.md gains a "(The `./metaballs` subpath retired at AL.W4)" parenthetical on the subpath enumeration.

## AI.W5 Phase 1—2026-05-20—Engineering hygiene + chassis chronics + 2-component VERIFY-then-DECIDE archives (publisher writes)

The first phase of the AI.W5 wave — glass-ui-side publisher writes only. Speedtest-consumer follow-ons (apologetic-comment retire at `ChartsView.vue`, `chassisPhase` switch simplification, ToastProvider retire, typed dev-handle bridge) land in Phase 2 per precept 13's XR sub-protocol. Spec: `speedtest/docs/tranches/AI/artefacts/W5-spec.md`. Ratified user disposition: G-AI-D26 (Path B archive for both DockGroup and ProgressiveSidebar families; composables retained for the latter).

-   **W5-α — `InstrumentChassisPhase` gains `"jitter"` + a `data-phase="jitter"` cascade rule** — the `InstrumentChassisPhase` union at `InstrumentChassis.vue` now enumerates `"ready" | "ping" | "download" | "upload" | "jitter" | "complete"` (was missing `"jitter"`). `instrument-chassis.css` gains a `[data-phase="jitter"]` rule that maps `--phase-color` and `--phase-color-label` through the right-canon fallback chain `var(--chart-jitter, var(--viz-legendre))` matching the token canon at `tokens.css:629` + `tokens.css:650`. The speedtest consumer at `ChartsView.vue` previously fell `"jitter"` through to `"ready"` with an apologetic narrative comment — the consumer-side simplification (return `distMetric.value` directly + retire the apologetic comment) lands in Phase 2. Retires **AI-CARRY-PHASE-ENUM-JITTER** (`CARRY` → `CLOSED-IN-W5-α`).
-   **W5-β — `data-phase="upload"` fallback chain canon-aligned (`--viz-legendre` → `--viz-amber`)** — the latent fallback at `instrument-chassis.css:120-124` read `var(--chart-upload, var(--viz-legendre))` — a wrong-canon binding (legendre is the jitter base hue, not upload). The fallback now reads `var(--chart-upload, var(--viz-amber))` matching the canon at `tokens.css:628` (`--chart-upload: var(--viz-amber)`). Latent-only behaviour: every constellation consumer ships with `--chart-upload` set, so the fallback never fires in practice — but the wrong-canon binding was real and the carry's "bounded fix" rationale demanded retire. Retires **AI-CARRY-CHASSIS-FALLBACK-WRONG-CANON** (`CARRY` → `CLOSED-IN-W5-β`).
-   **W5-α/β — phase-cascade canon vitest (`InstrumentChassis.phase-canon.test.ts`)** — new data-driven test guards both retires plus the broader cascade invariant. Asserts: (1) every `data-phase` rule's fallback chain matches `--chart-{phase}: var({canon})` at `tokens.css` (the `--viz-chebyshev` / `--viz-fourier` / `--viz-amber` / `--viz-legendre` quartet); (2) the `InstrumentChassisPhase` union enumerates the six phases; (3) the SFC paints `data-phase` on the root from the prop and defaults to `"ready"`; (4) `"complete"` resolves to `--color-gold` directly (brand-canon, not a `--chart-*` alias). The data-driven shape (vs. per-phase hard-coded matches) means future phase additions or canon renames trip the test with a single fixture update.
-   **W5-ζ.2 — phantom-class doc-bug retire in `src/styles/index.css`** — the utilities.css resident list at lines 48-49 named `.btn-press`, `.rainbow-text`, `.touch-gate` — none exist in source. Real names: `.btn-audacious` + `.btn-interactive` (press cluster), `.rainbow-vivid` + `.rainbow-pastel` (rainbow cluster). The `.touch-gate-target`/`.touch-gate-active` cluster lives at value.js, not glass-ui — retired from the comment. Doc-only edit; no source behaviour change.
-   **W5-ζ.3 — `--icon-3xl` rebound to `var(--size-icon-btn)` (contractual, not coincidental)** — `tokens.css:756` previously declared `--icon-3xl: 2.5rem` alongside `--size-icon-btn: 2.5rem` with a comment acknowledging the alignment was numerical only. The rebind makes the alignment contractual single-source-of-truth: `--icon-3xl: var(--size-icon-btn)`. Any future retune of the icon-btn size propagates automatically; the prior coincidence-trap retires.
-   **W5-γ — `<DockGroup>` archived (zero production consumers across two-plus tranches)** — DockGroup landed at P.W1.B as substrate for a speedtest `<MetricStrip>` pill-row consumer that never materialised. Per G-AI-D26 (Path B), the SFC retires. Deleted: `src/components/custom/dock-group/DockGroup.vue` + `index.ts` + `src/dock-group.ts` (subpath aggregator) + `src/styles/dock-group.css` + the `./dock-group` subpath entries in `package.json` (`typesVersions` + `exports`) + the `dock-group` `vite.library.ts` entry + the `@import "./dock-group.css"` line in `src/styles/index.css` + the `dock-group` demo story + the dashboard demo's `<DockGroup>` reference (the KPI strip absorbs into an inline-flex sibling row) + the `<DockGroup>` arm of the density-rail probe in `tests/components.smoke.spec.ts`. The `.dock-group` CSS class joins `.retired-classes.txt` for invariant-32/33 phantom-class gate coverage. Composables: none (DockGroup was zero-behaviour styling).
-   **W5-δ — `<ProgressiveSidebar>` family archived; composables retained** — the SFC family (`ProgressiveSidebar.vue` + `ProgressiveSidebarSection.vue` + `context.ts`) had 0 external consumers; words/frontend's parallel local `ProgressiveSidebar.vue` consumes the `useScrollTracker` + `useSidebarFollow` + `useTreeIndex` + `useSidebarState` composables only. Per G-AI-D26 (Path B), the SFC family retires; the composable surface stays load-bearing. Deleted: `ProgressiveSidebar.vue` + `ProgressiveSidebarSection.vue` + `context.ts` + `__tests__/ProgressiveSidebar.test.ts` + both navigation demo stories. Relocated: `src/components/custom/sidebar/types.ts` → `src/composables/sidebar/types.ts` (its actual home — the composables consume it; the SFCs were the misplaced consumers). The `./sidebar` subpath survives (composables-only now); `src/sidebar.ts` aggregator drops `export * from "./components/custom/sidebar"` and keeps `export * from "./composables/sidebar"`. `tests/public-surface.spec.ts` retires the `ProgressiveSidebar` runtime-export assertion at `subpathRuntimeExports`; the composable assertions (`useScrollTracker`, `useSidebarFollow`, `useTreeIndex`, `buildTreeIndex`) all survive. Demo manifest entries for the two retired stories retire.
-   **AI.W5 Phase 2 (NOT in this release)** — speedtest-consumer migrations. The W5-α apologetic-comment retire + `chassisPhase` switch simplification at `ChartsView.vue` lands when speedtest dispatches the consumer half; the W5-ε `(window as any)` retire via typed dev-handle (`tests-e2e/fixtures/window.d.ts`) + the W5-ζ.1 ToastProvider retire at `App.vue` also land at Phase 2. Phase 2 dispatches separately per precept 13.

The first phase of the AI.W4 wave — publisher-side writes only. Speedtest consumer migrations (CompleteBadge gold-bloom, MeterColumn idle backdrop, PaperBackdrop wrap on Complete/Thankyou, aurora cadence harmonisation, the 13 M.3 consumer sites) land in Phase 2 per precept 13's XR sub-protocol. Spec: `speedtest/docs/tranches/AI/artefacts/W4-spec.md`. Ratified user disposition: G-AI-D27 (YES on Q1 Metaballs idle backdrop, Q2 Aurora cadence harmonisation, Q5 btn-audacious press-ripple in-place, Q6 proposal additions; NO on Q3 needle micro-jitter, NO on Q4 DockLayerGroup sympathetic motion — Q3 + Q4 pruned at the dispatch gate).

-   **W4-M.1 — Progress gestalt publisher (`Progress.vue` + `tokens.css` + `instrument-chassis.css`)** — three typed-CSS lifecycles ship at once. `<Progress variant="gradient">` gains a `data-lifecycle="idle | loading | progressing | complete"` attribute (orthogonal to reka-ui's own `data-state` so consumers can target either path) that drives: (1) a 220ms intake pulse on the loading rising edge via the new `progress-intake-pulse` `@keyframes`; (2) a typed `@property --progress-crescendo: <percentage>` brightening overlay past 85% modelValue — the indicator paints a white leading-edge cap whose alpha interpolates smoothly via the Houdini typed-property contract; (3) a one-shot 240ms `progress-discharge-flash` brightness/saturation pulse at 100%. Additive `indeterminate?: boolean` prop hosts a 4s `progress-indeterminate-sweep` left-to-right gradient pan (the gradient variant only) for any consumer that wants the sweep without managing modelValue. The chassis backdrop on `<InstrumentChassis>` gains a typed `@property --phase-tint-amount: <percentage>` companion to the existing `--phase-color` cross-fade — the backdrop composes `color-mix(in oklab, var(--glass-bg-chassis), var(--phase-color) var(--phase-tint-amount))` and the typed amount interpolates over the speedtest-owned `--motion-duration-phase-handoff` (600ms fallback baked in for non-speedtest consumers). Idle returns to 0%; active phases (ping/download/upload/complete) lift to `--phase-tint-peak` (6%). PRM brackets at each consumer rule.
-   **W4-M.2 — `btn-audacious` press-ripple in-place (`utilities.css` + `tokens.css`)** — per G-AI-D27's Q5 ratification, the audacious recipe gains an in-place ripple rather than a `btn-audacious-with-ripple` sibling variant. The `::before` element paints a radial gradient whose typed `@property --ripple-radius: <length>` interpolates 0 → `--ripple-radius-max` (12rem) over `--motion-duration-ripple` (340ms) on `:active`; release returns to 0px. Coexists with the existing `::after` sparkle-sweep (hover) — both pseudo-elements share the same isolation context. PRM bracket retires the ripple transition; the transform/scale press beat survives. Q4 (DockLayerGroup sympathetic motion) — PRUNED at G-AI-D27; no DockLayerGroup writes.
-   **W4-M.3 — `<Skeleton variant="breath">` (`Skeleton.vue` + `tokens.css`)** — additive third variant on the existing primitive (alongside `pulse` and `shimmer`). The breath consumes the canon `--animate-ambient-pulse-duration` (6s) at the canon `--pulse-aura-opacity-min/max` envelope so a skeleton breath beside a `<Pulse variant="aura">` cycles in lockstep. Use case: the known-imminent loading register (chart series substitution, dashboard cell substitution) where 6s reads as "the surface is alive and resolving" rather than the 2s `pulse` short-wait register. `--skeleton-breath-duration` token aliases the cycle so consumers can retune without disturbing the broader ambient canon. PRM retires the cycle to the trough (opacity-min) — the surface still reads.
-   **W4-M.3 — Toast contract documentation (`transitions.css`)** — doc-only PR per spec §1.1.1 row 26. The Toast SFC consumes reka-ui's `tw-animate-css` defaults via the existing class chain; the new comment block in `transitions.css` (adjacent to the existing named transitions) codifies the entrance / dwell / exit grammar (~200ms slide-in from viewport edge → consumer-specified dwell with NO motion → ~150ms fade-out + slide-out-to-right) as the canonical toast motion contract. No source motion change.
-   **AI.W4 Phase 2 (NOT in this release)** — the speedtest consumer migration. ~11 consumer sites: CompleteBadge gold-blob bloom mount, MeterColumn idle Metaballs backdrop, SpeedtestResults + ThankYou PaperBackdrop wraps, aurora drift cadence harmonisation (~12s → ~30s in `auroraConfig.ts`), 13 M.3 cohesion sites (chart series stagger, distribution bar stagger, stats card overshoot, table row entrance, chip activation pulse, FlowSelector aura, AdminLoginView breath, scrim breath, hover-lift uniform rule), plus consumer verification that the existing `<Progress variant="gradient">` callsites in MeterColumn + SurveyResultDock compose with the new lifecycle automatically (no double-affirmation with the existing `result-dock-tick-pop`). Phase 2 dispatches separately per precept 13.
-   **`@property` browser-support note** — Chromium 85+, Safari 16.4+, Firefox 128+. Speedtest deployment targets sit well within the floor; unregistered fallback collapses to each `initial-value` so a pre-Houdini browser still paints the resting state.

## 2.0.0—2026-05-20—AI.W3 R3 close (motion subpath surgery; AI-CARRY-GLASS-UI-KEYFRAMES-EDGE CLOSED) — BREAKING

Major bump because the root barrel sheds the `composables/motion` re-export — a BREAKING change for any consumer that imported motion composables (or the `DAMPING` / `SNAP_THRESHOLD` constants, or the `RAFLoopTiming` / `PausableRuntime` types) from `@mkbabb/glass-ui`. Closes **AI-CARRY-GLASS-UI-KEYFRAMES-EDGE**, the 4-tranche chronic where glass-ui's root barrel statically reached `@mkbabb/keyframes.js` and forced every consumer's entry chunk to carry the ~102 KB raw / ~34 KB gz `keyframes-*.js` chunk regardless of whether the consumer touched a motion primitive. Mirrors the L.W1 Lane C SCC-trap closure that carved `/dark` + `/keyboard` + `/carousel` off the root barrel for the vueuse-bearing surface — same precedent, different heavy peer.

Spec: `speedtest/docs/tranches/AI/artefacts/W3-spec.md` §2.3 (W3-R3). Cross-repo XR sub-protocol per precept 13 — speedtest + value.js + bbnf-buddy + words + fourier-analysis consumer migrations dispatch at their respective LOCKSTEP waves (the speedtest-side migration is the W3 consumer half; sibling-repo migrations are tracked in `docs/tranches/AI/artefacts/`).

-   **`@mkbabb/glass-ui/motion` flat subpath added (AI.W3 R3 publisher)** — new `src/motion.ts` re-exports `composables/motion/index.ts` through a flat subpath, mirroring the `dark.ts` / `keyboard.ts` / `carousel.ts` shape. `package.json` `exports` adds `./motion` with `types` + `import` entries; `typesVersions` adds `motion → dist/motion.d.ts`; `vite.library.ts` adds the `motion` entry. The 11 runtime exports + ≥ 5 type exports moved: `useSpringOrchestrator`, `useAnimatedNumber`, `useAnimatedNumberMap`, `useStagger`, `useStaggerReveal`, `useScrollProgress`, `useRAFLoop`, `useIntersectionPause`, `installDarkModeSync`, `DAMPING`, `SNAP_THRESHOLD` (runtime); `RAFLoopTiming`, `PausableRuntime`, `AnimatedNumber`, `UseAnimatedNumberOptions`, `SpringSnapshot` (types).
-   **Root barrel `export * from "./composables/motion"` retired (`src/index.ts:147`)** — the load-bearing line per A4 §3 + W3-spec §2.3.1 deletes. The root barrel is now keyframes.js-free at static import time. Post-build, `grep -c "@mkbabb/keyframes" dist/glass-ui.js` returns 0 (was 1 pre-cut). Companion update to the doc comment block at the top of `src/index.ts` extends the "vueuse-bearing exclusions" canon into a "Heavy-peer exclusions (vueuse + keyframes.js)" table.
-   **Why the whole motion barrel moves, not just the keyframes-touching subset** — only `useSpringOrchestrator` + `useAnimatedNumber` (+ `useAnimatedNumberMap` transitively) statically import from `@mkbabb/keyframes.js`. The other composables in the sub-tree (`useStagger`, `useStaggerReveal`, `useScrollProgress`, `useRAFLoop`, `useIntersectionPause`, `installDarkModeSync`) are keyframes-free. They move anyway because the sub-tree's `index.ts` rolls up every leaf with `export *`, so Rollup walks the entire sub-tree as one SCC at root-barrel build time — splitting keyframes-touching from keyframes-adjacent would require a second internal sub-barrel, which is the wrong shape. The motion subpath is the canonical home for every kinetic composable; consumers reach `/motion` for any kinetic primitive regardless of which engine it currently touches.
-   **No back-compat root-barrel alias** — per precept 1 (NO workarounds) + precept 2 (NO legacy code) + L invariant 4 (no backwards-compat shims), the cut is clean. Consumers migrate at their dispatch gates; v1.9.x remains available on the patch stream for repos that cannot migrate immediately.
-   **`tests/public-surface.spec.ts` updated** — the 11 motion runtime symbols + 2 constants migrate from the `composableRuntimeExports` (root-surface) list to a new motion-subpath block in `subpathRuntimeExports`; the same names also land in `nonCoreRootRetirements` to assert the negative (motion symbols MUST NOT appear on the root surface in v2.0). `import * as Motion from "../src/motion"` joins the surface-fixture imports.
-   **`scripts/proof-consumers-static.mjs` updated** — `src/composables/motion/index.ts` retires from `rootContractFiles` (it's no longer a permitted root-barrel re-export source). The proof script auto-discovers the new `./motion` exports-map entry via the generic `pkg.exports` walk; no further bookkeeping needed.
-   **DESIGN.md surface** — Composables section gains a `@mkbabb/glass-ui/motion` subpath canon note. The motion composable rows acknowledge the subpath surgery + the heavy-peer-exclusion principle (cited from the L.W1 Lane C precedent).
-   **MIGRATION.md surface** — new `## v2.0.0—Motion subpath surgery (AI.W1 R3)` section documents the 11+ symbol moves with before/after snippets, codemod hints (`rg` patterns), the "why the whole sub-tree moves" rationale, and the verification recipe (`grep "@mkbabb/keyframes" dist/glass-ui.js` must be 0). Header gains a v2.0.0 banner.
-   **Bundle-graph verification (publisher side)** — post-build, `dist/glass-ui.js` (root barrel) ships ZERO static reach to `@mkbabb/keyframes.js`; `dist/motion.js` (the new subpath) carries the `NumericAnimation` + `SmoothProgress` reach. Verified via `grep -c "@mkbabb/keyframes"` on both files post-`npm run build`.

## AI.W1—2026-05-20—Card scroll-driven shrink + Chassis-prefix rename + Timeline #detail slot

First substantive wave of the AI tranche. Publisher-side writes only — speedtest + value.js consumer migrations dispatch in subsequent phases per precept 13. Spec: `speedtest/docs/tranches/AI/artefacts/W1-spec.md`.

-   **`<CardHeader shrink>` (AI.W1-α)** — additive `shrink?: boolean` modifier on the existing thin static SFC. When true, the header binds to the `--card-scroll` named scroll-timeline and runs a 3-lane choreography (header padding `0..120px`, title font-size `0..120px`, description grid-row collapse `0..80px`) keyed on `[data-slot="card-title"]` + `[data-slot="card-description"]`. The choreography migrates verbatim from value.js's `PaneHeader.vue` (the load-bearing pane-scroll-fade pattern that ran across the 9 panes); identifiers renamed `pane-*` → `card-*`. Default `shrink=false` is byte-identical to the pre-W1 wrapper — existing 5+ consumers unaffected. PRM bracket collapses animations to `0.01ms` for reduced-motion users.
-   **`.card-scroll-host` utility + `--card-header-bg` token (AI.W1-α)** — canonical scroll-overflow host emits `--card-scroll` and isolates it via `contain: layout style paint` (matches the value.js `PaneHeader.vue` isolation guarantee). Apply to the scroll wrapper inside a `<Card>` to arm the choreography. Disambiguated from the `.scroll-fade-*` mask family (which paints a gradient; this utility paints nothing). `--card-header-bg` parameterises the `color-mix(in srgb, var(--card) 60%, transparent)` literal value.js's PaneHeader carried (`bg-card/60`); consumers retune per-host via the cascade.
-   **`<CardTitle>` + `<CardDescription>` `data-slot` hooks** — both child SFCs now emit `data-slot="card-title"` / `data-slot="card-description"` so the scoped choreography selects on attribute hooks rather than class selectors. Consumer `class=` overrides cannot suppress the choreography. Matches `<Card>` and `<CardHeader>` patterns (which already emit `data-slot="card"` and `data-slot="card-header"`).
-   **`RegionDivider` → `ChassisDivider` rename (AI.W1-γ)** — host-prefix alignment so the instrument-chassis family's signature detail carries the family-root prefix (matching `InstrumentChassis`, `instrument-chassis.css`). SFC + `index.ts` export + `InstrumentChassis.vue` import & two render sites + JSDoc + `instrument-chassis.css` selector classes (`.region-divider*` → `.chassis-divider*`) all migrate at the same break. CSS custom property `--region-divider-vertical-height` → `--chassis-divider-vertical-height`. The composition story `demo/stories/compositions/instrument-chassis.vue` updates its import + render site. No back-compat shims (per the tranche posture). Consumer-side speedtest cascade follows in a later phase — there are 4 live `.region-divider` CSS selector sites (`SpeedtestResults.vue:287`, `ThankYou.vue:140`, `MapView.vue:109`, `ChartsView.vue:234`) + 2 doc-comments that must follow this rename when speedtest dispatches W1-γ Phase 2; this finding exceeds the spec's enumeration (the spec called out only the doc-comments).
-   **`<GlassTimeline #detail>` slot — continuous variant only (AI.W1-δ)** — `<ContinuousTimeline>` gains an internal `hoveredKey` ref + `effectiveSegment` (hovered ?? current) + `detailSource` (`"hovered"` / `"current"` / `"idle"`) computeds; emits an optional `#detail` scoped slot rendered as a sibling of the rail wrap with payload `{ segment, source, currentKey, hoveredKey }`. The dispatcher (`<GlassTimeline>`) forwards the slot in the `variant === "continuous"` branch only (option γ per post-RD-3 §3). Height reservation via `--timeline-detail-min-height` (default `1.25rem`) so idle ↔ active transitions do not reflow surrounding layout. Consumers compose `<Transition mode="out-in">` keyed on `segment.key` for the fade-swap choreography. The story `demo/stories/data/timeline-continuous.vue` migrates to exercise the slot (the prior consumer-side `hovered` + `selected` refs retire).
-   **DESIGN.md surface** — Card section gains a `<CardHeader shrink>` subsection documenting the named timeline, the required `.card-scroll-host` ancestor, the canonical recipe, and the PRM contract. Timeline section gains a `#detail` slot subsection documenting the payload shape, the two-keyed-children `<Transition mode="out-in">` requirement, and the new `--timeline-detail-min-height` token row.

## 1.9.2—2026-05-18—Q.W6 close (strengthened audit + phantom-class gate + precept advance) — Q CLOSED

Aggregate close ship for the Q tranche. 13-lane W6 audit + 6 consumer re-audits + FINAL.md.

-   **invariant-32/33 gate**: `scripts/proof-phantom-classes.mjs` + `.retired-classes.txt` registry — a fail-closed corpus-grep gate for retired CSS class names across the `@mkbabb/*` fleet; `--pre-deletion` mode for cleanup commits. `proof:phantom-classes` npm script + CI wiring.
-   **strengthened audit caught + fixed three real gaps in-wave**: a speedtest BLOCKER (5 dashboard SFCs imported the W3-retired `<ScrollPane>` — migrated to the Card recipe), words/frontend's 8 residual `glass-default`/`glass-elevated` phantom-class sites, and a keyframes.js gh-pages `outDir` clobber.
-   **precept submodule advance** (`3c32fae`): invariants 30-33 codified; `cross-repo-dev-resolution.md` canonical; 5 LESSONS-LEARNED entries; the π visual-runtime lane re-activated (contingent — canonical-when-tooling-available).
-   Q close report: `docs/tranches/Q/FINAL.md`.

## 1.9.1—2026-05-18—Q.W4 close (style/token co-location + CSS budget rebaseline)

Patch ship. Token co-location + cascade hygiene.

-   **Token promotion**: the 8-token metric-stack `--metric-row-*-clamp-*` private SFC dialect promoted to `tokens.css §metric`; the 6 `--timeline-dot-*` knobs promoted to `§timeline` — both now `:root`-overridable per the W3 token-home rule.
-   **Cascade hygiene**: manual `-webkit-backdrop-filter` prefixes retired across 4 SFCs (routed through the `glass.css` single-source mechanism); `transitions.css` wrapped in `@layer components` (was the last unlayered class sheet).
-   **Substrate-without-consumer**: `--scale-press-{xs,md,lg}` retired (zero fleet consumers; `sm`/`btn`/`dock` kept).
-   **CSS budget** rebaselined to ≈10% headroom (CSS draw 43,340 raw / 7,780 gzip).

## 1.9.0—2026-05-18—Q.W3 close (core-feature cohesion + substrate REVERTs + component DEMOTE)

Minor ship. Substrate transposition + three consumer-recovery reverts + two component retirements.

-   **Component DEMOTE**: `<ScrollPane>` + `<CartoonCard>` retired (both styling-only, zero-behaviour, single-consumer — fail L invariant 8; lifted out of Card's `variant` enum together at `e017d53`, retire together). `Card` gains an orthogonal `surface?: "glass" | "cartoon"` prop (default `"glass"`). `ui/` package count 43 → 41. Clean break — no aliases.
-   **Substrate REVERTs** (consumer-recovery): `.rainbow-vivid` / `.rainbow-pastel` / `.btn-interactive` re-promoted as `@utility` recipes (the `b0debec` D.W2.D retiral missed keyframes.js); redundant `typography.css` `:root` font-stack literals retired (`6ce14e5` shadowed consumer `@theme` overrides); IconTooltip `inline-flex` wrap-span retired (`25e1b5a` broke `w-full` descendants — keyframes PlaybackRibbon Slider) — WCAG 44×44 routed through each callsite's own contract.
-   **Cohesion**: dock `data-density` consolidated to `dock.css` (cascade-order dependency removed); `.glass-cartoon` re-modelled → decoration-only `@utility cartoon-surface` in `cards.css` (dead `--glass-*-cartoon` phantom tokens dropped); dropdown scoped-style migrated to `floating-panel.css` (menu family now uniformly global-CSS); `beec35e` dock hit-test duplication consolidated; token-home rule documented in DESIGN.md.

## 1.8.7—2026-05-18—Q.W2 close (Card props fail-explicit + bbnf-buddy variant migration)

`Card` (and siblings) dev-WARN on unknown/stale props via `_shared/useStalePropWarning.ts` (invariant 31, dev-WARN posture — `import.meta.env.DEV`-gated, production-silent). bbnf-buddy's 6 `<Card variant="pane">` sites migrated to the canonical `tier="wash" :shadow="false" :grain="false"` recipe.

## 1.8.6—2026-05-18—Q.W1 close (fleet-wide consumer un-break)

The `@mkbabb/value.js` phantom devDep (P.W5 band-aid) retired; glass-ui's `exports["."]` gains the `default` terminal key; explicit `resolve.conditions` in vite + vitest config. Pairs with the keyframes.js `exports` keystone fix + a 5-consumer resolver sweep that closed the cross-repo dev-resolution desync.

## 1.8.5—2026-05-18—Q.W0 close (cross-repo dev-resolution contract + proof gate)

`scripts/proof-resolution-contract.mjs` fail-closed gate + `proof:resolution` npm script + CI wiring. Contract documented at `docs/precepts/cross-repo-dev-resolution.md`. Post-P shadow-cohort retrospective authored at `docs/tranches/AB+2/`.

## 1.8.4—2026-05-16—P.W6 close (13-lane audit + PD-1/PD-2 archive + precept submodule advance + FINAL.md) — P CLOSED

Aggregate close ship for the P tranche. Documentation + audit ledger + precept invariants 28/29 + FINAL.md. Zero source-API changes; the only code-adjacent edit is the CLAUDE.md /api count resync (66 / 62 types + 4 constants).

### 13-lane audit (6 consolidated agent deliverables)

| Lane                         | Agent deliverable             | Verdict                                                              |
| ---------------------------- | ----------------------------- | -------------------------------------------------------------------- |
| α plan-vs-actual             | `W6-audit-alpha-beta.md`      | CLEAN                                                                |
| β substrate-without-consumer | `W6-audit-alpha-beta.md`      | CLEAN                                                                |
| γ doc-drift                  | `W6-audit-gamma-delta.md`     | MINOR (absorbed inline)                                              |
| δ idiomatic-gestalt          | `W6-audit-gamma-delta.md`     | MINOR (absorbed inline)                                              |
| ε performance                | `W6-audit-epsilon-pi-iota.md` | CLEAN                                                                |
| π visual-runtime             | `W6-audit-epsilon-pi-iota.md` | ATTEMPTED + ARCHIVED-permanent (`archive/visual-runtime-tooling.md`) |
| ι integrity-sweep            | `W6-audit-epsilon-pi-iota.md` | CLEAN                                                                |
| P11/a words/frontend         | `W6-P11-Lane-ab-rerun.md`     | CLEAN                                                                |
| P11/b fourier-analysis       | `W6-P11-Lane-ab-rerun.md`     | CLEAN                                                                |
| P11/c bbnf-buddy             | `W6-P11-Lane-cd-rerun.md`     | CLEAN                                                                |
| P11/d keyframes.js           | `W6-P11-Lane-cd-rerun.md`     | CLEAN                                                                |
| P11/e value.js               | `W6-P11-Lane-ef-rerun.md`     | CLEAN                                                                |
| P11/f speedtest              | `W6-P11-Lane-ef-rerun.md`     | CLEAN                                                                |

13 lanes / 11 CLEAN + 2 MINOR / 0 BLOCKER. Both MINOR findings absorbed inline at this close: CLAUDE.md /api count refreshed 55 → 66 (62 types + 4 constants); precept submodule advance committed at submodule HEAD `3310a8c` (was authored-not-committed at audit time).

### Formal-archive ledger (9 entries)

-   `archive/vue-passive-listeners.md` — PD-1 PERMANENT.
-   `archive/cache-ttl.md` — PD-2 PERMANENT.
-   `archive/value-js-wip-branch.md` — PD-3 PERMANENT (W5.md A.5 fallback).
-   `archive/use-popup-mutex.md` — CONSUMER-PRIVATE.
-   `archive/idle-bob.md` — CONSUMER-PRIVATE.
-   `archive/keyframes-overfitting.md` — CONSUMER-ORCHESTRATOR-OWNED.
-   `archive/bbnf-buddy-53-findings.md` — CONSUMER-SIDE-CARRY.
-   `archive/words-frontend-substrate-pending.md` — MIXED (E.3 ADDRESSED via substrate extension at v1.8.3; E.4 + E.5 ARCHIVED).
-   `archive/visual-runtime-tooling.md` — π lane 3-strike formal-archive.

### Precept submodule advance

`docs/precepts` advances from HEAD `46ee7e9` (O.W0 close) → `3310a8c` (P close):

-   `tranche/SPEC.md §Close` — invariant 28 (zero deferral at tranche close) codified.
-   `tranche/SPEC.md §"Retrospective Discipline"` — invariant 29 (AB+1 retrospective discipline) added.
-   `LESSONS-LEARNED.md` — 3 entries appended (51 + 52 + 53; the LL ledger advances 50 → 53).

### FINAL.md

Authored at `docs/tranches/P/FINAL.md` per the close-honesty checklist. 38 inheritance-ledger items dispositioned; zero P-residuals exit close. Per-wave landing summary + audit verdict matrix + hard-gate checklist + version cadence + authority section + permanent-archive index.

### Inheritance-ledger summary (re-stated at close)

-   7 O internal carry-forwards: 7 ADDRESSED.
-   7 O cross-repo carry-forwards: 5 ADDRESSED + 2 RETIRED-at-open.
-   3 PERMANENT-DEFER items: 3 ARCHIVED-PERMANENT (PERMANENT-DEFER classification itself RETIRES at P).
-   AB+1 shadow-execution cohort: ADDRESSED (retrospective at `docs/tranches/AB+1/`).
-   14 new P-audit debts: 14 ADDRESSED.
-   W5 Lane E flagged: E.3 ADDRESSED via substrate extension; E.4 + E.5 ARCHIVED.
-   Pβ overfitting classification: 2 archive entries.

**Total**: 38 inheritance items dispositioned. **Zero P-residuals.**

### Verification

All 8 gates GREEN at v1.8.4:

-   `npm run typecheck` — PASS.
-   `npm run build` — PASS (heap-bump baked at v1.8.1).
-   `npm run verify-export-types` — PASS.
-   `npm run profile:budget` — PASS (CSS 89.0% raw / 90.2% gzip; ε agent flagged gzip headroom thin at 9.8% remaining; flagged for successor-tranche awareness).
-   `npm test` — PASS (32 files / 367 tests).
-   `npm run audit:stash` — PASS (clean).
-   `npm run proof:package` — PASS.
-   `npm run proof:theme` — PASS.

### P tranche CLOSED

Final aggregate tag: v1.8.4. Glass-ui-side carry to successor tranche: ZERO P-residuals. Future tranches open with a clean ledger.

## 1.8.3—2026-05-16—P.W5 close (cross-repo MULTI-WRITER batch + MetricRow substrate extension + archive ledger)

Patch ship. The W5 close glass-ui-side bundle absorbs the cross-repo dispatch's inline-surfaced substrate gap + the formal-retirement archive ledger.

### MetricRow clamp-endpoint substrate extension (E.3 unblock)

Per the W5 Lane E partial-completion report § E.3: `<MetricRow>` value clamp floored at `4.5rem` (audacious-poster register; speedtest-bound) — words/frontend's compact metric cells need order-of-magnitude smaller register (text-title to text-4xl). Per P invariant 28 + idiomatic-gestalt: substrate extension shipped inline at W5 close rather than deferring consumer adoption.

`src/components/custom/metric-stack/MetricRow.vue` value + unit clamp endpoints routed through CSS-var tokens with audacious-poster defaults preserved bit-for-bit:

```css
.metric-row__value {
    font-size: clamp(
        var(--metric-row-value-clamp-min, 4.5rem),
        ...,
        var(--metric-row-value-clamp-max, var(--type-display-hero))
    );
}
.metric-row__unit {
    font-size: clamp(
        var(--metric-row-unit-clamp-min, 1.5rem),
        ...,
        var(--metric-row-unit-clamp-max, 3.25rem)
    );
}
```

Consumers shrinking the register override at `:root` or per-row scope. Canonical custom-property cascade per DESIGN.md texture-system pattern.

### `@mkbabb/value.js` devDep declaration

Per the W5 close gate verification: glass-ui's tests transitively import keyframes.js@2.1.0's dist, which imports `@mkbabb/value.js`. Without value.js installed glass-ui's test runner fails on import-time resolution. Declared as glass-ui devDep (`file:../value.js`) so the transitive-resolution boundary is explicit + reliable.

### Archive ledger (Lane F)

Five archive entries at `docs/tranches/P/archive/`:

-   `value-js-wip-branch.md` — PD-3 formal-archive (WIP-branch LAND fold per W5.md A.5 fallback).
-   `use-popup-mutex.md` — CONSUMER-PRIVATE.
-   `idle-bob.md` — CONSUMER-PRIVATE (RETIRE-as-inline at keyframes.js).
-   `keyframes-overfitting.md` — CONSUMER-ORCHESTRATOR-OWNED.
-   `bbnf-buddy-53-findings.md` — CONSUMER-SIDE-CARRY.

Plus `words-frontend-substrate-pending.md` documenting the E.3 / E.4 / E.5 mixed dispositions (E.3 ADDRESSED with this substrate ship; E.4 + E.5 ARCHIVED).

### Cross-repo MULTI-WRITER commits (this close ceremony)

| Repo             | Commit    | Status                                                                                       |
| ---------------- | --------- | -------------------------------------------------------------------------------------------- |
| fourier-analysis | `4df1a06` | pushed origin/master                                                                         |
| keyframes.js     | `2183f32` | pushed origin/master                                                                         |
| bbnf-buddy       | `dafb99f` | local only (no remote)                                                                       |
| words/frontend   | `5c1b2b8` | pushed origin/master                                                                         |
| value.js         | `755b3cd` | local only on `w.w2.1-value-js-prebuild` WIP branch; NOT pushed per PD-3 archive disposition |

### Verification

All 8 W5 close gates PASS at glass-ui:

-   `npm run typecheck` — PASS.
-   `npm run build` — PASS (29.94 s; Lane A bake).
-   `npm run verify-export-types` — PASS.
-   `npm run profile:budget` — PASS (CSS 89.0% raw / 90.2% gzip).
-   `npm test` — PASS (32 files / 367 tests; +2 from W5 Lane A.1 surface-lock additions).
-   `npm run audit:stash` — PASS (clean; zero stash entries).
-   `npm run proof:package` — PASS (Lane B inline absorbs).
-   `npm run proof:theme` — PASS (Lane B inline absorbs).

### Inheritance ledger absorbed at W5

| P ID                    | Item                                                            | Status                                        |
| ----------------------- | --------------------------------------------------------------- | --------------------------------------------- |
| CR-1                    | value.js v1.7.0 adoption fix                                    | ADDRESSED (Lane A; demo/@/\* on WIP branch)   |
| CR-2                    | fourier-analysis dock injects + useClipboard + HoverCard        | ADDRESSED (Lane B; pushed)                    |
| CR-3                    | keyframes.js HeaderRibbon + scale-on-hover + Fira Code CDN drop | ADDRESSED (Lane C; pushed)                    |
| CR-4                    | value.js HeaderRibbon retire + 19→17 useClipboard bulk flip     | ADDRESSED (Lane A; WIP branch)                |
| CR-5                    | bbnf-buddy ToolsLayer :deep retire                              | ADDRESSED (Lane D; local)                     |
| P11/c useLeaveTimer     | RETIRE-as-inline                                                | ADDRESSED (Lane D; local)                     |
| P11/a E.1               | Fira Code CDN drop (words/frontend)                             | ADDRESSED (Lane E; pushed)                    |
| P11/a E.2               | scale-on-hover (words/frontend)                                 | ADDRESSED (Lane E; 15 sites; pushed)          |
| P11/a E.3               | MetricRow compact register                                      | ADDRESSED (substrate extension at this close) |
| P11/a E.4               | ProgressiveSidebar adoption                                     | ARCHIVED-CONSUMER-DESIGN-PENDING              |
| P11/a E.5               | PaperBackdrop adoption                                          | ARCHIVED-CONSUMER-ORCHESTRATOR-OWNED          |
| PD-3                    | value.js WIP-branch LAND                                        | ARCHIVED-PERMANENT (W5.md A.5 fallback)       |
| Pβ usePopupMutex        | single-consumer composable                                      | ARCHIVED-CONSUMER-PRIVATE                     |
| Pβ idle-bob             | single-site utility                                             | ARCHIVED-CONSUMER-PRIVATE                     |
| P11/d 84% overfitting   | keyframes.js consumer-orchestrator-owned                        | ARCHIVED-CONSUMER-ORCHESTRATOR-OWNED          |
| P11/c 53-finding ledger | bbnf-buddy consumer-side                                        | ARCHIVED-CONSUMER-SIDE-CARRY                  |

Per P invariant 28: zero P-residuals exit W5. Every inheritance-ledger item is ADDRESSED or ARCHIVED-with-rationale.

## 1.8.2—2026-05-16—P.W5 Lane A.1 (`copyToClipboard` bare co-export; glass-ui-side prereq for value.js Path B)

Patch-level ship. Single glass-ui-side artefact unblocks the P.W5 cross-repo MULTI-WRITER batch.

### `copyToClipboard` bare co-export (Path B)

Per P11/e §"useClipboard Path A vs B—RECOMMEND PATH B" + W5.md Lane A.1. value.js's 19 call sites of `copyToClipboard(text): Promise<boolean>` couldn't bulk-flip to `useClipboard()` because the surface shapes diverge (`useClipboard()` returns `{ copied, copy }`, not a bare function).

Path B: add an additive bare co-export from `src/composables/dom/useClipboard.ts`:

```ts
export async function copyToClipboard(
    text: string,
    options?: UseClipboardOptions
): Promise<boolean>;
```

Auto-flows to the root barrel via the existing `export * from "./useClipboard"` chain.

Refactor: the composite copy-path helpers (`writeViaClipboardApi` + `writeViaExecCommand`) lifted from `useClipboard()`'s closure to module-scope. Both surface shapes (`useClipboard()` composable + `copyToClipboard()` bare function) share one implementation. `useClipboard()`'s internal `copy()` delegates to `copyToClipboard()` for the copy attempt + layers the reactive `copied` flip + auto-reset window on top.

`tests/public-surface.spec.ts` `composableRuntimeExports` extended with `useClipboard` + `copyToClipboard` to lock the root-barrel runtime surface.

### Consumer migration

value.js's 19 sites bulk-flip via 1-line import rewrite per call site at P.W5 Lane A.4 (post-v1.8.2 ship):

```diff
- import { copyToClipboard } from "@/composables/useClipboard";
+ import { copyToClipboard } from "@mkbabb/glass-ui";
```

The local consumer-side composable retires at the same write.

### Verification

All 8 gates PASS: typecheck + build (Lane A bake; no env prep) + verify-export-types + profile:budget (CSS unchanged; JS +42 raw / +20 gzip) + test (365/365) + audit:stash + proof:package + proof:theme.

### Inheritance ledger absorbed at W5 Lane A.1

| P ID         | Item                               | Status                                                                 |
| ------------ | ---------------------------------- | ---------------------------------------------------------------------- |
| P11/e Path B | useClipboard bare co-export prereq | ADDRESSED (glass-ui-side ship; consumer-side migration at W5 Lane A.4) |

## 1.8.1—2026-05-16—P.W4 (pipeline + style + demo + µ-split absorbs)

Patch-level cohort. Six lanes (four agent-dispatched + two orchestrator-direct) cohesively absorb the Pε pipeline carry, the corpus-wide style-precept sweep, the demo-tier coverage debt, and the µ-split decision. Plus three inline absorbs catching stale gates surfaced by Lane B's CI integration.

### Lane A—Heap-bump bake (Pε-2; Path B)

Investigation of the `vite-plugin-dts` memory profile showed peak RSS 6.74 GB driven primarily by `typescript/lib/typescript.js` (397.49 MiB sampled) + api-extractor re-instantiation across the 44-entry library matrix. The upstream-dep characteristic doesn't admit a glass-ui-local bound without sacrificing rolled-up dts artefact shape (Path A escape hatch confirmed per Pε R4).

Disposition (per P invariant 28 ADDRESS not defer): `package.json.scripts.build` baked the heap bump as the canonical baseline:

```diff
-    "build": "vite build",
+    "build": "NODE_OPTIONS=--max-old-space-size=8192 vite build",
```

`CLAUDE.md` `## Build` section gains a 1-paragraph rationale. `scripts/release.sh` + `.github/workflows/ci.yml` continue to set the env var defensively; the local-dev `npm run build` no longer requires consumer-side env prep. The bump becomes the documented baseline; the workaround taxonomy retires.

### Lane B—CI proof:\* subset (Pε-3) + 3 inline absorbs

`.github/workflows/ci.yml` gains 4 new steps after `profile:budget`: `proof:package` + `proof:theme` + `proof:consumers:static` + `audit:stash`. Total CI delta ~3 s.

Adding the proof:\* steps exposed three stale glass-ui-side issues the gates had been silently allowing. Per P invariant 28 (ship enforcement when the trigger fires), all three closed inline at W4 Lane B:

1. `scripts/proof-package.mjs` probe.ts surface drift: `useGlobalDark` moved to `@mkbabb/glass-ui/dark` at L.W1 + `DockPopover` was a phantom symbol. Probe updated to `useGlobalDark` from `/dark` + `DockDropdownTrigger` (canonical compound).
2. `scripts/proof-theme-style.mjs` `blur-glass-subtle` was a pre-L.W1 retired utility. Replaced with `blur-glass-resting` (canonical 5-rung-ladder default).
3. `DockTabButton.vue` scoped style block (`--dock-tab-h` density-keyed height knob) migrated to `src/styles/dock.css` `.dock-tab-button` rule. Closes the proof's "dock scoped style block remains" forbid per O.W3 dock canonicalization.

### Lane C—tailwind-merge cruft retire (Pε-4)

`scripts/proof-package.mjs:113` synthetic-consumer manifest dropped `tailwind-merge` (retired at v0.9.2; `cn()` ships its own deduplicator). The proof now verifies consumers DON'T need `tailwind-merge` in their dependency manifest to consume glass-ui.

### Lane D—Style precept sweep + module-registries doc + press-scale ladder

Four sub-tasks per P-6 + Pγ.4 + O-N-7:

1. **Banned-word sweep**: ~70 prose-tier replacements across 23 files in `docs/tranches/{O,P}/`. Dominant pattern: `leverage` → `impact` / `use` / `affordance` / `adoption` per phrase-fit. Carve-outs preserved at `O/FINAL.md` (frozen close) + sibling lane proof docs + dispatch instruction text.
2. **Em-dash sweep**: ~3362 spaced em-dashes collapsed to unspaced per STYLE.md mandate. Carve-outs preserved at `O/FINAL.md` (30 dashes; frozen close) + `CHANGELOG.md` entries before `## 1.1.4` (pre-O frozen).
3. **Module-registries doc**: `DESIGN.md:1115-1116` gains `generatedRowIds` (`WeakMap`) + `warnedRowIdentityIssues` (`Set`) entries citing `src/components/ui/data-table/DataTable.vue:61-62`. Plus a vueuse-wrapped-registry footnote covering `useGlobalDark` + `useShortcutRegistry`.
4. **Press-scale ladder**: `src/styles/tokens.css:745-758` adds the 4-rung ladder `--scale-press-{xs: 0.98, sm: 0.97, md: 0.96, lg: 0.95}`. `--scale-press-btn` aliased to `--scale-press-sm` (0.97; preserves pre-W4 button-press visual). `DESIGN.md:287` + `:300-314` document the rung mapping covering words/frontend's 9-site distribution.

### Lane E—Demo stories (4 W6 promotions + 3 W3 stub stories)

Seven new stories under `demo/stories/`:

| #   | Path                                            | Feature                                                      |
| --- | ----------------------------------------------- | ------------------------------------------------------------ |
| 1   | `composables/use-clipboard.vue`                 | `useClipboard()` composable (resetMs ladder + API surface)   |
| 2   | `custom/header-ribbon.vue`                      | `<HeaderRibbon>` SFC (position toggle)                       |
| 3   | `dock/icon-button-token-ladder.vue`             | `--dock-active-*` cohort (5 override scopes + live dock)     |
| 4   | `utilities/scale-on-hover.vue`                  | `@utility scale-on-hover` (4-scope hover-scale ladder)       |
| 5   | `sliders/glass-scrubber.vue`                    | `<Slider variant="glass-scrubber">` (6-variant comparison)   |
| 6   | `navigation/progressive-sidebar-section.vue`    | `<ProgressiveSidebarSection>` slotted primitive in isolation |
| 7   | `foundations/paper-backdrop-texture-system.vue` | `<PaperBackdrop>` clean/aged + `--paper-*` cascade retint    |

`demo/stories/manifest.ts` gains 3 rows in existing categories + 4 new categories (`custom/` + `dock/` + `utilities/` + `sliders/`).

### Lane F—Formal µ-split retirements (Pβ §"O-residual µ-splits")

Both µ-splits already-retired by non-execution at HEAD:

-   `find src -name 'dragGhost*'` → zero results. Ghost helper inline at `useSortable.ts` (lines 161, 230-331) as closure-state-sharing locals.
-   `find src/styles -name 'btn-audacious*'` → zero results. `@utility btn-audacious` inline at `src/styles/utilities.css:578`.

Decision: **FORMAL RETIREMENT** documented; no source-tree mutations needed. The Pβ recommendation matched the HEAD state.

### Verification

-   `npm run typecheck`—PASS.
-   `npm run build`—PASS (no env-prep needed; Lane A bake).
-   `npm run verify-export-types`—PASS.
-   `npm run profile:budget`—PASS.
-   `npm test`—PASS (32 files / 365 tests).
-   `node scripts/audit-stash-list.mjs`—PASS (clean).
-   `npm run proof:package`—PASS (post probe-fix at Lane B inline-absorb).
-   `npm run proof:theme`—PASS (post fixes at Lane B inline-absorb).

### Inheritance ledger absorbed at W4

| P ID                       | Item                                    | Status                              |
| -------------------------- | --------------------------------------- | ----------------------------------- |
| Pε-2                       | Heap-bump root-cause OR bake            | ADDRESSED (Lane A; Path B bake)     |
| Pε-3                       | CI proof:\* subset                      | ADDRESSED (Lane B)                  |
| Pε-4                       | tailwind-merge cruft                    | ADDRESSED (Lane C)                  |
| P-6                        | Banned-word + em-dash sweeps            | ADDRESSED (Lane D)                  |
| Pγ.4                       | 2 missed module-registries              | ADDRESSED (Lane D)                  |
| O-N-7 / P11/a I4           | Press-scale ladder                      | ADDRESSED (Lane D)                  |
| P-4                        | 4 W6 demo stories + 3 W3 stub stories   | ADDRESSED (Lane E)                  |
| Pβ µ-split-1 + µ-split-2   | dragGhost + btn-audacious µ-splits      | ADDRESSED (Lane F; already-retired) |
| Lane B inline absorbs (×3) | stale probe + stale lint + scoped style | ADDRESSED (Lane B)                  |

## 1.8.0—2026-05-16—P.W3 HEADLINE (substrate promotions—GlassScrubber + ProgressiveSidebar slotted-chassis + PaperBackdrop /api)

Minor-level cohort. Three parallel substrate promotions clear the ≥ 2-consumer bar per N invariant 23 wire-before-retire. The architectural transposition the P tranche is built around.

### Lane A—`<Slider variant="glass-scrubber">` (P-5 carry; fourier-analysis substrate)

`src/components/ui/slider/index.ts` `sliderVariants` CVA gains a 6th `variant` entry (`glass-scrubber`). `src/components/ui/slider/Slider.vue` scoped CSS adds `[data-variant="glass-scrubber"]` block targeting `.slider-track` / `.slider-range` / `.slider-thumb` with scrubber-canonical geometry:

-   Track: 1.25 rem (20 px median of fourier-analysis's 3 sites' 16/20/24 px), `--surface-tint-6` resting → `--surface-tint-8` hover, `--glass-blur-quiet` backdrop-filter.
-   Range: `--surface-tint-8` resting → `--surface-tint-15` hover, pill radius.
-   Thumb: 6×16 px thin bar, hidden at rest (opacity:0), materializes on hover / focus / `[data-held]` / `[data-touch-active]` and grows to 8×18 px with `--surface-tint-40`.
-   Focus ring: `0 0 0 2px color-mix(in srgb, var(--ring) 40%, transparent)`—matches the 3 recipes verbatim.

All paints compose existing substrate tokens (`--surface-tint-N`, `--ring`, `--glass-blur-quiet`, `--radius-pill`, `--duration-fast`, `--ease-standard`, `--scale-press-btn`). Zero hardcoded colors. No new tokens shipped—divergence axes route through inline `var(--slider-scrub-*, default)` per the existing slider scoped-CSS pattern.

**≥ 2-consumer verification**: 3 fourier-analysis sites (GlassTimeline + SliderControl + ConvergenceTimeline)—562 LOC shadow recipe absorbable to ~140 LOC at the `<Slider variant="glass-scrubber">` consume. Consumer-side cross-walk lands at P.W5 Lane B.

### Lane B—ProgressiveSidebar slotted-chassis split (P11/a G2 HEADLINE)

`src/components/custom/sidebar/ProgressiveSidebar.vue` refactored to support two mutually-exclusive composition modes:

1. **TOC mode** (existing): `state: SidebarState` drives 3-level tree rendering. Bit-for-bit preserved—the v0.x XSS-prevention test continues to exercise this path unchanged.
2. **Slotted mode** (NEW): omit `state`; place `<ProgressiveSidebarSection>` children in the default slot. The chassis installs a DI context; sections register on mount via the new typed-key + helper-pair pattern.

New artefacts:

-   `src/components/custom/sidebar/ProgressiveSidebarSection.vue` (NEW SFC)—slotted section primitive with `id` + `label` + `icon` props + `#header` + default slots + optional-context DI registration.
-   `src/components/custom/sidebar/context.ts` (NEW DI module)—`PROGRESSIVE_SIDEBAR_CONTEXT_KEY` + `provideProgressiveSidebarContext` + strict `useProgressiveSidebarContext()` + befitting `useOptionalProgressiveSidebarContext()`. Mirrors P.W2 Lane B `SortableList` + O.W2 `DockLayerGroup` precedents per invariant 25.

`src/components/custom/sidebar/index.ts` re-exports the section SFC + context primitives + helper pair.

Test coverage: existing XSS-prevention test preserved verbatim; +4 NEW tests cover slotted rendering, DI register/unregister lifecycle, active-section cascade, and standalone-section optional-context fallback. Test count 361 → 365.

**≥ 2-consumer verification**:

1. words/frontend `WordlistProgressiveSidebar.vue` (319 LOC) + co-located `ProgressiveSidebar.vue` (150 LOC) = 469 LOC parallel implementation; consumer-side absorption at P.W5 Lane E.
2. glass-ui demo `demo/stories/navigation/sidebar.vue`—slotted-mode story landed at this commit (Filters + Sort + Tags sections; consumer #2 LANDS at this wave, not deferred).

### Lane C—PaperBackdrop /api promotion + texture-system DESIGN.md

`src/components/custom/paper-backdrop/PaperBackdrop.vue`: inline `defineProps` lifted to `export interface PaperBackdropProps` (HeaderRibbon precedent matching P.W1 Lane A's 5-SFC pattern). `export type PaperBackdropFrequency = "clean" | "aged"` shipped with JSDoc.

`src/api/index.ts` gains a "Paper / texture" section re-exporting `PaperBackdropProps` + `PaperBackdropFrequency`. Surface count 64 → **66** (62 types + 4 constants).

`DESIGN.md` adds a "Texture system" section (lines 1239-1290) documenting:

-   Substrate of choice: `<PaperBackdrop>` + `paper-underpaint` + `paper-grain-overlay` utilities.
-   Custom-property cascade pattern: consumers retint texture via `--paper-*` CSS variables at `:root` rather than reaching inside scoped styles (parallel to `--phase-color-*` per AC.W6c).
-   4-step migration path for consumers retiring parallel `useTextureSystem` implementations.

**≥ 2-consumer verification**:

1. words/frontend—503 LOC parallel implementation (`useTextureSystem.ts` 162 LOC + 3 texture SFCs 341 LOC); cross-walk lands at P.W5 Lane E.
2. glass-ui demo—9 production-binary call sites at HEAD (AppShell substrate + 4 paper-backdrop story instances + 6 paper-grain-overlay utility consumers).

### CSS budget re-baseline (W3 close)

Lane A's glass-scrubber variant + Lane B's slotted-chassis chassis added scoped-CSS draw. Pre-W3 budget (P.W0 baseline: 42_000 raw / 7_400 gzip) flagged 97.3% raw / 99.9% gzip—the gzip cap would FAIL on the next byte. Bumped to **46_000 raw / 8_200 gzip** (≈ 11% headroom raw + ≈ 11% headroom gzip) at W3 close per the canonical "tranche-close re-baseline against substrate additions" pattern. Post-rebaseline: 88.9% raw / 90.2% gzip—healthy headroom. Rationale captured inline in `scripts/profile-bundle.mjs`.

### Verification

-   `npm run typecheck`—PASS.
-   `NODE_OPTIONS=--max-old-space-size=8192 npm run build`—PASS (28.55 s).
-   `npm run verify-export-types`—PASS.
-   `npm run profile:budget`—PASS (post-rebaseline).
-   `npm test`—PASS (32 files / 365 tests; +4 from Lane B coverage).
-   `node scripts/audit-stash-list.mjs`—PASS (clean; zero stash entries; the W2 fail-closed gate continues to hold).

### Inheritance ledger absorbed at W3

| P ID            | Item                                                    | Status                           |
| --------------- | ------------------------------------------------------- | -------------------------------- |
| P-5             | GlassScrubber substrate (3 fourier-analysis sites)      | ADDRESSED (Lane A)               |
| P11/a G2        | ProgressiveSidebar slotted-chassis split                | ADDRESSED (Lane B)               |
| P11/a G3 + I2   | PaperBackdrop /api promotion + texture-system migration | ADDRESSED (Lane C)               |
| P-2 (recurrent) | CSS budget re-baseline at substrate-promotion close     | ADDRESSED (W3 close re-baseline) |

## 1.7.2—2026-05-16—P.W2 (invariant-25 paired-helper completion + UseDockStateReturn + stash-audit script)

Patch-level cohesion release. Four parallel lanes + one inline absorb; additive at the consumer surface.

### Lane A—`CONFIGURATOR_DENSITY_KEY` paired helpers (optional-only per Pδ intent)

`src/components/custom/configurator/density.ts` gains `provideConfiguratorDensity(density: ComputedRef<ConfiguratorDensity>): void` + `useOptionalConfiguratorDensity(): ComputedRef<ConfiguratorDensity> | null`. **No strict counterpart** shipped—per Pδ §2.2 + invariant 25's "per intent" clause: rows render bare → strict helper would be dead code.

Call-site migrations: `Configurator.vue` replaces `provide(CONFIGURATOR_DENSITY_KEY, ...)` with `provideConfiguratorDensity(...)`; `ConfiguratorRow.vue` replaces `inject(CONFIGURATOR_DENSITY_KEY, undefined)` with `useOptionalConfiguratorDensity()`. Prop-over-inject precedence preserved; the `data-density` no-emit visual is bit-for-bit unchanged.

### Lane B—`SORTABLE_CONTEXT` paired helpers (strict-only per Pδ intent)

`src/components/custom/sortable-list/context.ts` gains `provideSortableContext(sortable: UseSortableReturn): void` + `useSortableContext(): UseSortableReturn` (strict; throws when invoked outside `<SortableList>`). **No optional counterpart**—`<SortableItem>` is meaningless without a parent list per Pδ §2.2.

Naming: `useSortableContext()` not `useSortable()`—avoids collision with the existing `useSortable<T>()` composable at `src/composables/sortable/useSortable.ts` per Pδ R1.

Call-site migrations: `SortableList.vue` replaces `provide(SORTABLE_CONTEXT, sortable)` with `provideSortableContext(sortable)`; `SortableItem.vue` replaces the 6-line `inject` + inline-throw block with the 1-line `useSortableContext()` call. Throw payload preserved verbatim; package-prefix upgraded `[glass-ui]` → `[glass-ui:sortable]` to match the O.W2 canonical helper shape.

### Lane C—`GlyphFaceSilhouetteKey` paired helpers + UPPER_SNAKE_CASE rename (clean break)

`src/components/custom/glyph-face/keys.ts` renames `GlyphFaceSilhouetteKey` (PascalCase) → `GLYPH_FACE_SILHOUETTE_KEY` (UPPER_SNAKE_CASE)—matches every other typed key at HEAD. Clean break per P invariant 5; no PascalCase alias preserved.

Adds `provideGlyphFaceSilhouette(slot: Ref<string | undefined>): void` + `useOptionalGlyphFaceSilhouette(): Ref<string | undefined> | null`. **No strict counterpart**—`<DiscoGlyph>` stands alone per Pδ §2.2.

Call-site migrations: `GlyphFace.vue` + `DiscoGlyph.vue` updated. Debug-label of the `Symbol()` upgraded from `"GlyphFaceSilhouette"` to `"glass-ui:glyph-face-silhouette"` per the O.W2 `glass-ui:dock-context` convention.

### Lane D—`UseDockStateReturn` interface annotation + /api promotion

`useDockState()` previously returned an inferred shape—the surviving inline-return outlier after O.W4 Lane B fixed `useAurora`. P.W2 Lane D closes Pγ.3:

-   `src/components/custom/dock/composables/useDockState.ts` adds `export interface UseDockStateReturn` with the exact 13-field shape (`state` + `expanded` + `isPinned` + `isHeld` + `onMouseEnter` / `Leave` / `FocusIn` / `Out` / `ClickCollapsed` + `keepOpen` / `release` + `expand` / `collapse`). Function annotated `useDockState(options: UseDockStateOptions): UseDockStateReturn`.
-   `src/components/custom/dock/composables/index.ts` re-exports the type.
-   `src/components/custom/dock/index.ts` extends the O.W4 Lane B + P.W1 Lane B re-export block.
-   `src/api/index.ts` promotes `UseDockStateReturn` under a new Dock section—composable-return canon paralleling `UseClipboardReturn`.

Surface count: 63 → **64** (60 types + 4 constants).

### Inline absorb—stash anti-pattern 6th + 7th recurrences (`scripts/audit-stash-list.mjs` authored)

Two of the four W2 lane agents (Lane C + Lane D) self-reported `git stash + git stash pop` build-isolation violations of the hardened agent git clause. Per O invariant 27 ("the next recurrence triggers tooling-side enforcement"), the audit script's authorship is **accelerated from P.W6 to P.W2 close** per P invariant 28 (zero deferral; ship enforcement when the trigger fires).

-   `scripts/audit-stash-list.mjs` (NEW): fail-closed gate verifying `git stash list` returns empty. Exit 0 when clean; exit 1 otherwise. One-shot bypass via `AUDIT_STASH_LIST_BYPASS=1` for user-authorized intentional stash.
-   `package.json.scripts.audit:stash` (NEW): ergonomic invocation.
-   Stale `stash@{0}` entry (mid-flight agent capture; subset of HEAD diffs verified before drop) cleared via orchestrator-authority `git stash drop`.
-   LL ledger advance from 5 → 7 codified at P.W6 Lane B precept submodule advance (existing plan).

### Verification

-   `npm run typecheck`—PASS.
-   `NODE_OPTIONS=--max-old-space-size=8192 npm run build`—PASS (28.99 s).
-   `npm run verify-export-types`—PASS.
-   `npm run profile:budget`—PASS (CSS 38_006 / 42_000 raw 90.5%; gzip 7_093 / 7_400 95.9%).
-   `npm test`—PASS (32 files / 361 tests).
-   `node scripts/audit-stash-list.mjs`—PASS (clean; zero stash entries).

### Inheritance ledger absorbed at W2

| P ID                                      | Item                                                                      | Status                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- |
| P-3a                                      | CONFIGURATOR_DENSITY_KEY paired-helper completion                         | ADDRESSED (Lane A; optional-only per intent)              |
| P-3b                                      | SORTABLE_CONTEXT paired-helper completion                                 | ADDRESSED (Lane B; strict-only per intent)                |
| P-3c                                      | GlyphFaceSilhouetteKey paired-helper completion + UPPER_SNAKE_CASE rename | ADDRESSED (Lane C; optional-only per intent; clean break) |
| Pγ.3                                      | useDockState inline return                                                | ADDRESSED (Lane D; surface 63 → 64)                       |
| O invariant 27 (audit-script destination) | scripts/audit-stash-list.mjs                                              | ADDRESSED at W2 (accelerated from W6 per zero-deferral)   |

## 1.7.1—2026-05-16—P.W1 (/api Props promotion + dock barrel re-export + cosmetic comment rephrase)

Patch-level cohesion release. Three parallel lanes; all additive at the consumer surface (zero shape breaks).

### Lane A—`/api` Props promotion sweep (8 types; surface 55 → 63)

The AB+1 primitive cohort (`MetricCell`, `MetricStack`, `MetricRow`, `AnimatedDigit`, `ResponsiveTabs`) plus the Rγ-baseline carryover `StackedIconGroup` reach the `@mkbabb/glass-ui/api` discovery layer:

-   **AB+1 primitives (7 types)**: `MetricCellProps`, `MetricCellAppearance` (`"dashboard" | "compact" | "bare"`), `MetricStackProps`, `MetricRowProps`, `AnimatedDigitProps`, `AnimatedDigitMode` (`"absolute" | "progress"`), `ResponsiveTabsProps`.
-   **StackedIconGroup (1 type)**: `StackedIconGroupProps<TItem>`—Rγ baseline carryover missed at the O.W4 Lane A triad.

Five SFCs refactored from inline `defineProps<{...}>` to named `export interface FooProps` (HeaderRibbon O.W6 precedent)—per P invariant 5, the inline anonymous form is REPLACED, not preserved alongside.

Surface count: 55 (post-W0 resync) → 63 (59 types + 4 constants).

### Lane B—Dock barrel re-export (P11/b CR-2 prerequisite)

`src/components/custom/dock/index.ts` gains an additive re-export block exposing the dock-context canonical DI primitives on the `@mkbabb/glass-ui/dock` subpath:

```ts
export {
    DOCK_CONTEXT_KEY,
    useDockContext,
    useOptionalDockContext,
    provideDockContext,
    type DockContext,
    type DockOrientation,
} from "./composables/dockContext";
```

Prior to W1, these were reachable only via deep import (`src/components/custom/dock/composables/dockContext`)—blocking the fourier-analysis migration of 2 silent `inject<...>("dockKeepOpen", null)` sites that have been no-op since O.W2 retired the legacy string keys. The migration target is now subpath-reachable; consumer-side cross-walk lands at P.W5 Lane B.

### Lane C—Cosmetic "legacy" comment rephrase (2 sites)

Two source-comment word swaps; zero runtime impact. Per P invariant 5 (NO LEGACY CODE), the substrate at HEAD contains no actual legacy artefact—the comments mis-described their referents:

-   `src/components/custom/timeline/GlassTimeline.vue:88`: "legacy monolith" → "pre-O.W3 monolithic source" (the 1049-LOC pre-O.W3 source the W3 split replaced).
-   `src/styles/typography.css:194`: "legacy `Fira Mono`" → "fallback `Fira Mono`" (Fira Mono is the documented fallback tier in the `--font-mono` cascade, not deprecated).

### Verification

-   `npm run typecheck`—PASS (zero diagnostics).
-   `NODE_OPTIONS=--max-old-space-size=8192 npm run build`—PASS.
-   `npm run verify-export-types`—PASS (all targets + type resolutions valid).
-   `npm run profile:budget`—PASS (CSS 38_006 / 42_000 raw = 90.5%; gzip 7_094 / 7_400 = 95.9%—comfortably under the P.W0 rebaseline).
-   `npm test`—PASS (32 files / 361 tests; surface-lock test in `tests/public-surface.spec.ts` updated to include the 4 new dock-context runtime symbols).

### Inheritance ledger absorbed at W1

| P ID              | Item                                     | Status                          |
| ----------------- | ---------------------------------------- | ------------------------------- |
| Pα B2 / Pγ.1      | AB+1 cohort skipped Props-export canon   | ADDRESSED (Lane A—7 promotions) |
| Pγ (Rγ baseline)  | StackedIconGroupProps missed at O.W4     | ADDRESSED (Lane A—1 promotion)  |
| P11/b CR-2-prereq | Dock subpath does not publish DI helpers | ADDRESSED (Lane B)              |
| Pα A7-x + A9-x    | 2 cosmetic "legacy" comments             | ADDRESSED (Lane C)              |

## 1.7.0—2026-05-14—AB+1 substrate cohort (speedtest AC.W8e); P.W0 Lane B ceremonial tag

Minor-level expansion shipping two new custom primitives + a `<ToggleGroupItem>` `variant="card"` addition. Substrate for the AB+1 style-system debt 5-of-9 subset routed since AB.W5; each primitive collapses a duplicated consumer-side recipe onto a single library consume.

The `package.json` bump landed at commit `b201b03` without a git tag; **P.W0 Lane B is the ceremonial tagging round** that runs the canonical gate matrix (typecheck + build + verify-export-types + profile:budget + test) before pushing `v1.7.0`. P.W0 also lands the AB+1 retrospective at `docs/tranches/AB+1/` (Lane A) + the doc-counter γ-fix and CSS bundle-budget rebaseline (Lane C—see below).

**New primitives**:

-   `<MetricCell>`—compact metric card (icon-on-label, stacked value + unit) on a wash-tier glass surface. Promoted from speedtest's `<ResultDetailSheet>` 4-card grid; the 11-class glass-wash + p-3 + text-mono-prose composition becomes one prop-driven consume. Three appearance variants: `dashboard` (default, wash + p-3 + `text-mono-prose`), `compact` (wash + p-2 + `text-mono-small`), `bare` (no surface; consumers host inside a pre-styled panel). Subpath: `@mkbabb/glass-ui/metric-cell`.

-   `<ResponsiveTabs>`—single consume that swaps between `<Select>` (mobile) and `<UnderlineTabs>` (desktop) via `window.matchMedia` at a configurable breakpoint (default `640px` = Tailwind `sm:`). Promoted from speedtest's 3-site duplicated mobile-Select / desktop-UnderlineTabs pair (AdminDataView, AdminDashboardLayout, PublicDashboardLayout). Accepts `desktopOptions` for the cases where a tab is mobile-only (e.g. an inline-filters tab that lives in a desktop sidebar). Subpath: `@mkbabb/glass-ui/responsive-tabs`.

**Variant addition**:

-   `<ToggleGroupItem variant="card">`—extends the CVA `variant` union with a `card` register that bakes the glass-card surface (hover-quiet fill, `data-state="on"` selected fill + border + shadow, `active:scale-95` press, focus ring). Promoted from speedtest's `<FlowSelector>` 17-class glass-card recipe; consumers reach for the variant rather than re-declaring the surface at each call site. Composes with the existing glass-token cascade (`--glass-bg-quiet`, `--glass-border-quiet`, `--glass-shadow-quiet`) so retinting flows through tokens rather than per-consumer Tailwind utility overrides.

### Changed—`src/components/ui/toggle/index.ts`

-   `toggleVariants` CVA gains the `card` entry under the `variant` union. Existing `default` and `outline` variants unchanged; no consumer regression on the existing variants (CVA's default-variant resolution preserves prior behaviour for omitted `variant=` consumers).

### Added—`src/components/custom/metric-cell/`

-   `MetricCell.vue` + `index.ts` + the `metric-cell.ts` flat subpath barrel.

### Added—`src/components/custom/responsive-tabs/`

-   `ResponsiveTabs.vue` + `index.ts` + the `responsive-tabs.ts` flat subpath barrel.

### Added—`package.json` + `vite.library.ts`

-   New `./metric-cell` and `./responsive-tabs` entries in `exports` + `typesVersions`; new entries in `libraryEntries()` so Vite builds the dist artefacts.

### Verification

-   `npm run typecheck`—PASS.
-   `npm run build`—PASS (44 entry chunks emitted; v1.7.0 adds `metric-cell.{js,d.ts}` + `responsive-tabs.{js,d.ts}`).

### Consumer adoption

speedtest's AC.W8e wave consumes the trio at:

-   `<FlowSelector>` migrates to `<ToggleGroupItem variant="card">` (17 → 0 consumer classes on the surface).
-   `<ResultDetailSheet>` 4 sites consume `<MetricCell>` direct (44 → 0 consumer classes on the cards).
-   `<AdminDataView>` + `<AdminDashboardLayout>` + `<PublicDashboardLayout>` 3 sites consume `<ResponsiveTabs>` (dual sm:hidden / hidden sm:block mounts → single matchMedia-driven consume).

### P.W0 Lane C—doc-counter resync + bundle-budget rebaseline

The AB+1 cohort accumulated documentation drift across CLAUDE.md, `src/index.ts`, and `src/api/index.ts` because the per-tag releases (v1.5.0 / v1.5.1 / v1.6.0 / v1.7.0) shipped without a `docs/tranches/<LETTER>/` plan folder—the third K-invariant-3 shadow-execution recurrence (V → AB → AB+1). P.W0 Lane A authors the retrospective; Lane C resyncs the counters.

Doc-counter fixes:

-   `CLAUDE.md:20`—`/api` surface "53 canonical public symbols (49 types + 4 constants)" → "55 canonical public symbols (51 types + 4 constants)" (the 2-type drift surfaced at the P-open Pγ audit).
-   `CLAUDE.md:72`—custom-package dir count "31" → "35" (AB+1 added `animated-digit/`, `metric-cell/`, `metric-stack/`, `responsive-tabs/`).
-   `CLAUDE.md:195` + `:243`—subpath count "38 flat JS subpaths" → "42"; "39 entries total" → "43"; "v1.4.0 ships" → "v1.7.0 ships". Directory tree gains the 4 AB+1 custom-package entries.
-   `src/index.ts:52`—"30 packages in `src/components/custom/`" → "35 packages"; "the other 23 reach consumers ONLY via their dedicated subpath" → "the other 28".
-   `src/api/index.ts`—adds a P.W0 Lane C resync block documenting the canonical at-HEAD surface count (55 / 51 types + 4 constants).
-   Historical CHANGELOG entries at v1.0.0 + v1.0.5 + v1.3.0—"8 constants" arithmetic typos corrected with editorial notes per P invariant 28 FIX-WITH-NOTE.

CSS bundle-budget rebaseline (`scripts/profile-bundle.mjs`):

-   Prior baseline: 36_000 raw / 6_700 gzip (N.W0 v1.1.1 rebaseline against the AB tranche additions).
-   Current draw at v1.7.0: 38_006 raw / 7_096 gzip—over both budgets due to AC.W6b OFL font face declarations + AC.W6c phase-color-label cascade + AC.W6d timeline `::before` 44×44 + MetricRow/Stack/AnimatedDigit recipes + AC.W8e MetricCell + ResponsiveTabs + ToggleGroupItem card variant + the `--continuous-fill-opacity` cascade (commit `b8a61ec`).
-   New baseline: 42_000 raw / 7_400 gzip (≈ 10 % headroom).
-   Rebaseline rationale captured inline in `scripts/profile-bundle.mjs`.

## 1.6.0—2026-05-14—primitive expansions cohort (speedtest AC.W6d)

Minor-level expansion shipping three new custom primitives + a WCAG 2.5.5 hit-area gestalt-fix + a documented custom-prop cascade pattern.

**New primitives**:

-   `<MetricRow>`—single-metric row with phase-color binding + value/unit/state subgrid contract. Speedtest's per-metric callsites collapse onto this primitive instead of re-rolling the row interior at each consumer.
-   `<MetricStack>`—4-track subgrid composer of `<MetricRow>` children. Owns the inline-size container, the `--result-row-scale` knob, and row min-block-size pre-allocation. Optional `as` prop renders as `<TransitionGroup>` for per-row enter/leave while preserving the immediate-child subgrid contract.
-   `<AnimatedDigit>`—keyframes.js-backed digit animator with the speedtest-canonical hero clamp shape (single hard ceiling, decimal-place-aware).

**Hit-area + touch-target**:

-   Timeline + dock primitives now ship a `::before { inset: -15px }` hit-area extension so the underlying interactive element passes WCAG 2.5.5 (44×44 exact) without changing visual geometry. The -15px inset is the gestalt fix (speedtest AC-r3-r-3 §14 confirmed -14px from F2 audit yielded 42×42 off-by-one).

**Custom-prop cascade pattern**:

-   DESIGN.md now documents the canonical `:deep`-retire pattern: primitives expose `--<primitive>-<token>` CSS custom properties at their root; consumers retint via the root CSS variable rather than reaching inside scoped styles. The pattern lets the consumer surface stay shallow + decoupled from the primitive's internal selector tree.

**Residual** (deferred to AC.W8c / W6d-residual or AC+1):

-   `<ChassisCard>`, `<ProgressSegment>`, `<DataTableWithActions>`, `<ConfirmDialog>` enhancements
-   `(pointer: coarse)` media-query touch-target augmentation

## 1.5.1—2026-05-14—chassis `--phase-color-label` cascade (speedtest AC.W6c)

Patch-level extension to the `<InstrumentChassis>` `data-phase` cascade.
The WCAG companion `--chart-{phase}-label` tokens added at v1.4.0
(Lane D / AC.W6c F1.V-04) now have a parallel chassis-level cascade
`--phase-color-label` that pairs 1:1 with `--phase-color`. Text-on-
background callsites inside the chassis subtree (phase label, hero
number, climax row tints) consume the label register; canvas / fill /
gradient consumers continue to read `--phase-color`. Both fall back
through the canvas hue when the consumer hasn't migrated yet.

### Changed—`src/styles/instrument-chassis.css`

-   Idle defaults declare `--phase-color-label: var(--muted-foreground)`
    alongside the existing `--phase-color` default—symmetric pair at
    rest.
-   `data-phase="{ping,download,upload}"` cascade adds the parallel
    `--phase-color-label: var(--chart-{phase}-label, var(--chart-{phase}, ...))`
    declaration so each phase retints both registers in a single CSS
    mutation.
-   `data-phase="complete"` routes the label to `--color-gold-dark`
    (the darker rung of the gold trio) so the post-complete "Complete!"
    headline tinting clears body-text contrast against the light card.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green (no behavioural delta).

### Consumer adoption

speedtest's AC.W6c follow-on wires the inline `--phase-color-label`
binding on per-row hosts (where `metric.color` was the prior canvas-
register hex), promotes `MetricDef.colorVarLabel`, and migrates the
chassis-subtree label CSS callsites (`.text-metric-label`,
`.text-hero[data-idle="false"]`, `.result-row[data-color-tinted]
.result-value/-unit`) from `var(--phase-color)` to
`var(--phase-color-label, var(--phase-color))`.

## 1.5.0—2026-05-14—OFL font self-host subsystem (speedtest AC.W6b)

The font subsystem migrates from "consumer wires fonts" to "library
ships canonical OFL faces with calibrated fallbacks". Closes the
speedtest AC.W6b Path D substitution that retires the Fontshare CDN
dependency from the speedtest LCP-critical path. Single substrate
change (typography.css + `src/fonts/`), zero primitive churn.

### Added—Plus Jakarta Sans bundled face (Path D OFL substitute)

Plus Jakarta Sans (Tokotype / Gumpita Rahayu, OFL 1.1) ships as the
canonical brand display sans family at `src/fonts/plus-jakarta-sans/`:

-   `plus-jakarta-sans-latin.woff2`—27 KB variable (wght 200..800)
-   `plus-jakarta-sans-latin-ext.woff2`—22 KB variable (wght 200..800)
-   `OFL.txt`—SIL Open Font License 1.1 attribution

Plus Jakarta Sans was selected per speedtest's AC.W6b 5-way visual-
fidelity test against the pre-substitution General Sans baseline at
1200×766 hero size + 96 px body sample. The other four OFL candidates
(Onest, Manrope, Inter, Geist) read either too geometric (Manrope) or
too neutral (Inter, Geist) at hero size; Plus Jakarta Sans lands
closest to General Sans's geometric-humanist character with similar
audacity—the brand precept ("essentially equivalent") is honored.

Receipts: `docs/tranches/AC/artefacts/W6b/visual-fidelity/` (full-page
6-candidate comparison + 1200×766 hero pair at the canonical reference
size).

The `@font-face` declaration uses `font-display: optional` so the
LCP element never blocks on font arrival. The paired Capsize-calibrated
"Plus Jakarta Sans Fallback" face (declared in `src/styles/typography.css`)
wraps the system sans stack via `local()` with metric overrides—the
swap from fallback to primary is geometry-neutral, zero CLS contribution.

Capsize calibration (per `@capsizecss/core` against the bundled latin
woff2; receipts in `docs/tranches/AC/artefacts/W6b/`):

| Fallback        | size-adjust | ascent-override | descent-override |
| --------------- | ----------- | --------------- | ---------------- |
| `-apple-system` | 112.3639%   | 92.3784%        | 19.7572%         |
| Segoe UI        | 105.5577%   | 98.3348%        | 21.0311%         |
| Roboto          | 105.2101%   | 98.6597%        | 21.1006%         |
| Arial           | 104.9796%   | 98.8763%        | 21.1470%         |

All four overrides sit within the W6b Triumvirate gate (0.95 ≤ size-
adjust ≤ 1.13—the apple-system value is the upper edge because Plus
Jakarta Sans runs slightly wider than San Francisco at the same px).

### Added—Fira Code bundled face (OFL self-host)

Fira Code (Nikita Prokopov, OFL 1.1) ships at `src/fonts/fira-code/`:

-   `fira-code-latin.woff2`—36 KB variable (wght 300..700)
-   `fira-code-latin-ext.woff2`—13 KB variable (wght 300..700)
-   `OFL.txt`—SIL Open Font License 1.1 attribution

Fira Code retires the Google Fonts CDN round-trip from every glass-ui
consumer (audit AC.W6b GU-FONT §1.1 measured ~258 ms wasted on desktop

-   ~810 ms on mobile for the Fira Code CSS fetch). `font-display: swap`
    is preserved because Fira Code is post-LCP (mono-register admin labels
-   tabular numerics render below the fold; FOUT is a minor visual blip,
    not a layout shift).

Capsize calibration:

| Fallback                     | size-adjust | ascent-override | descent-override |
| ---------------------------- | ----------- | --------------- | ---------------- |
| SF Mono / Menlo / Consolas / | 99.9837%    | 99.0161%        | 32.2052%         |
| Courier New / Roboto Mono    |             |                 |                  |

size-adjust ≈ 1.00 means Fira Code's x-width matches the system mono
exactly—the swap is geometrically transparent across the chain.

### Changed—`src/styles/typography.css` preamble + face declarations

Eight new `@font-face` blocks land at the top of `typography.css`:
2× Plus Jakarta Sans primary (latin + latin-ext, both variable
200..800), 4× Plus Jakarta Sans Fallback (one per system-sans backstop
to keep the local() chain selective), 2× Fira Code primary (latin +
latin-ext, both variable 300..700), 1× Fira Code Fallback. The file
preamble documents the substrate canon + the Capsize methodology.

### Changed—`src/styles/tokens.css` `--font-stack-mono` cascade

`--font-stack-mono` (the theme-bridge token consumed by Tailwind's
`font-mono` utility) now leads with the bundled `"Fira Code"` family

-   the calibrated `"Fira Code Fallback"` face—every glass-ui consumer
    gets the self-hosted mono by default without any consumer-side wiring.

### Changed—`DESIGN.md` `### Self-host font policy` section

The W6a-r1 skeleton subsection (commit `4660a0d`) is replaced by the
fully-populated v1.5.0 policy:

-   The Path D candidate matrix (5 candidates evaluated; Plus Jakarta
    Sans selected with rationale).
-   The Capsize calibration methodology (`@capsizecss/core createFontStack`
    against the bundled latin woff2; per-face size-adjust + ascent-
    override + descent-override matrix).
-   The `font-display` policy (`optional` for LCP-critical display;
    `swap` for post-LCP mono).
-   The license attribution + OFL.txt locations.
-   The forward-compatibility note: future tranches should not
    re-introduce non-OFL display sans-serif at glass-ui (`feedback_fonts`
    project-memory canon).

### Compatibility

-   Speedtest AC.W6b retires the Fontshare CDN `<link>` + the "General
    Sans Fallback" `@font-face` (now upstream as "Plus Jakarta Sans
    Fallback") at `speedtest/index.html` + `speedtest/styles/style.css`.
    Speedtest's consumer-side `tokens.css` overrides `--font-brand-sans`
    to `"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui,
sans-serif`—the brand-uniform-sans preset cascade routes display - serif through this stack.
-   Other glass-ui consumers (the demo, downstream libraries) keep the
    pre-existing Helvetica Neue default at `--font-stack-sans`; no
    unrelated visual changes. The OFL face files are net-additive.
-   Bundle delta: ~98 KB woff2 across both families (lazy-loaded by
    unicode-range; only the in-use subset transfers). Speedtest cohort
    expects a net LCP improvement vs the prior Fontshare CDN path (no
    third-party connect + handshake; font self-host inside the same
    origin's HTTP/2 multiplex).

## 1.4.1—2026-05-14—O.W7 close (13-lane audit fan-out + γ BLOCKER absorb + FINAL.md)

O tranche close ceremony. 7 strengthened audit lanes (α/β/γ/δ/ε/π/ι) +
6 N11-style consumer re-audits (O11/a-f) dispatched in 2 parallel
waves within the V7 dual-ceiling.

### Fixed—`@mkbabb/glass-ui/header-ribbon` subpath publication (γ BLOCKER absorb)

The W6 close commit `25e1b5a` shipped `dist/header-ribbon.js` but the
W6 Lane A proof doc's claim that `package.json.exports["./header-ribbon"]`

-   `typesVersions["*"]["header-ribbon"]` writes landed was vacuous —
    the integration missed both entries. `verify-export-types` reported
    PASS because it enumerates `package.json.exports` and skipped the
    unwired subpath. External consumers at v1.4.0 attempting
    `import { HeaderRibbon } from "@mkbabb/glass-ui/header-ribbon"` would
    have failed with `ERR_PACKAGE_PATH_NOT_EXPORTED`.

This is a regression of L invariant 7 (subpath publication binary)
that O.W5 Lane B+D specifically retired the env-gate to prevent. The
W7 γ audit caught it; β audit independently corroborated; absorbed
inline at W7 close. Verified post-absorb:

-   `package.json.exports["./header-ribbon"]` present (development +
    types + import targets).
-   `package.json.typesVersions["*"]["header-ribbon"]` present.
-   `dist/header-ribbon.d.ts` now emitted (1.7 KB).
-   `verify-export-types` PASS (all 39 exports including
    `/header-ribbon` resolve).

### Fixed—Doc-counter drifts (γ MINORs)

-   `CLAUDE.md:20` /api symbol count refreshed: "32 canonical public
    symbols" → "53 canonical public symbols (49 types + 4 constants)".
-   `CLAUDE.md:72` custom-package count: 30 → 31 (header-ribbon added).
-   `CLAUDE.md:168` subpath count: "23 remaining custom packages" → 24
    (`/header-ribbon` added).
-   `CLAUDE.md:243` subpath count: "37 flat JS subpaths" → 38 (post
    header-ribbon).
-   `src/api/index.ts` preamble arithmetic: "29 types + 8 constants" →
    "33 types + 4 constants" (M.W2 typo); "41 types + 8 constants" →
    "45 types + 4 constants" (O.W4 typo). Added O.W6 promotion note:
    surface count 49 → 53 (49 types + 4 constants).

### Documented—FINAL.md

`docs/tranches/O/FINAL.md` authored per K → L → M → N close-honesty
pattern. Cites every wave-close commit + audit verdict + cross-walk
to O-directives O1-O18 + named-destination per carry-forward to P.

### Audit verdict matrix

7 strengthened audit lanes:

-   α plan-vs-actual: CLEAN.
-   β substrate-without-consumer: MINOR-flags (1 BLOCKER → absorbed
    inline + 4 single-consumer flags → P carry).
-   γ doc-drift: 1 BLOCKER + 5 MINORs → all absorbed inline except γ-M5
    (frozen historical CHANGELOG entry → P-deferral acceptable).
-   δ idiomatic-gestalt: CLEAN with MINORs (P carry).
-   ε performance: FAVOURABLE-NEUTRAL (build-time −80ms; CSS budget
    rebaseline candidate at P).
-   π visual-runtime: TOOLING-DEFERRED (Chrome MCP not connected; 2nd
    consecutive deferral; P escalation flagged).
-   ι integrity-sweep: CLEAN (zero orphan stash; zero unauthorized
    commits; precept submodule advance authorized; cross-constellation
    reflog scan green).

6 consumer re-audit lanes:

-   O11/a words/frontend: CLEAN (builds at v1.4.0).
-   O11/b fourier-analysis: MINOR (2 silent legacy dock-key injects;
    carry to P).
-   O11/c bbnf-buddy: CLEAN (dock-DI binary-transparent verified).
-   O11/d keyframes.js: CLEAN.
-   O11/e value.js: BLOCKER (consumer-side; pre-existing avatar typo +
    2 silent dock-key injects; value.js on WIP branch—READER-ONLY at
    O per CONSTELLATION.md; carry to P cross-repo wave).
-   O11/f speedtest: CLEAN (A5 wire intact; AC.W6 cohort handoff
    complete; 1 deliverable [Fira Code woff2] pending orchestrator
    network-fetch).

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green.
-   `npm run build`—659 modules; `dist/header-ribbon.{js,d.ts}` both
    emit at v1.4.1.
-   `npm run profile:budget`—PASS (CSS 95.7% raw—rebaseline
    candidate flagged for P).
-   `npm run verify-export-types`—PASS (39 exports including
    `/header-ribbon`).
-   `git stash list`—empty across glass-ui + 6 consumer repos +
    precept submodule.

## 1.4.0—2026-05-14—O.W6 HEADLINE (constellation-level substrate promotions + speedtest AC.W6 cohort)

Minor bump signal. Four cross-walked promotions clear the ≥ 2-consumer
bar; six speedtest-AC.W6 dependency primitives ship.

### Added—`useClipboard` composable (Lane A)

`src/composables/dom/useClipboard.ts`. vueuse-free + 108 LOC; async
`navigator.clipboard.writeText` with `document.execCommand("copy")`
fallback for legacy browsers. `copied: Ref<boolean>` auto-resets after
the configurable `resetMs` (default 1500). `UseClipboardReturn` +
`UseClipboardOptions` published on `/api`. Re-exported from root
barrel (vueuse-free per L invariant).

Cross-walked consumer audit at promotion: value.js (20 sites);
fourier-analysis (1 inline parallel). Cleared ≥ 2-consumer bar.

### Added—`<HeaderRibbon>` SFC (Lane A)

`src/components/custom/header-ribbon/`. Hover-tracking ribbon with
`--header-max-width` CSS var for consumer-side override; subpath
`@mkbabb/glass-ui/header-ribbon`. `HeaderRibbonProps` +
`HeaderRibbonPosition` published on `/api`. Subpath-only (not on
root barrel) per the v1.0 cherry-pick acceptance bar.

Cross-walked: value.js (155 LOC fork) + keyframes.js (152 LOC fork).
The N "0-consumer orphan" finding was REVERSED at O round-2 audit —
both consumers actively wire the ribbon.

### Added—`.dock-icon-button` active-state token ladder (Lane B)

`src/styles/tokens.css` gains `--dock-active-{bg,color,scale,border,shadow}`
cohort. `src/styles/dock.css` rewires `.dock-icon-button` active state to
consume the tokens. Consumers override the active variant via parent
scope without `:deep()` escapes. Defaults preserve the prior visual
contract verbatim (`--muted` bg + `--foreground` color; no transform /
border / shadow).

Cross-walked: bbnf-buddy (7 `:deep()` escapes; 3 absorbable on
adoption) + speedtest (default consumer; consumer-side adoption is
binary-transparent).

### Added—`@utility scale-on-hover` (Lane C)

`src/styles/utilities.css` gains the canonical hover-scale utility.
Consumes the existing `--scale-hover` token (1.08; already in
tokens.css). No new tokens added—orchestrator declined the W6.md's
proposed `1.05` value per the `no backwards-compat` posture (library's
own identity-evolution; consumer-side hover-scale isn't a binding
target).

Cross-walked: keyframes.js (13 `hover:scale-105` sites; mechanical
rewrite on adoption) + words/frontend (under audit; press-axis
`active:scale-[...]` sites are O-N-7, separate cohort).

### Added—Speedtest AC.W6 dependency cohort (Lane D; 6 sub-tasks)

Six glass-ui-side primitives unblock speedtest's AC.W6 tranche:

1. **Fira Code self-host** (`src/fonts/README.md` + `package.json`
   `files` array)—canonical paths declared; woff2 binaries deferred
   to integration-time `curl` fetch step (no network in agent
   worktree).
2. **`.text-hero` utility hoist** (`src/styles/typography.css`)—3
   consumer-tunable knobs.
3. **WCAG `--chart-{phase}-label` companions** (`src/styles/tokens.css`)
   —4 light tokens at OKLCH L≈0.40 + 4 dark companions at L≈0.85.
4. **`--meter-track-stroke` dark fix** (`src/styles/tokens.css`) —
   promoted from speedtest's broken consumer-side declaration; both
   light + dark now read `var(--foreground)` (was `var(--background)`
   at dark; bg-on-bg invisible).
5. **`<IconTooltip>` 44×44 hit-area**—slot wrapped in `<span
class="icon-tooltip-trigger">` with `--icon-tooltip-hit-area` knob.
6. **Dock touch-target media-query** (`src/styles/dock.css`) —
   `@media (pointer: coarse)` lifts `--dock-control-size` +
   `--size-icon-btn` to `--dock-touch-target` (2.75rem / 44px).

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green.
-   `npm run build`—659 modules (+8 from W6); `dist/header-ribbon.js`
    2.61 KB / 1.00 KB gzip emitted as a new subpath chunk.
-   `npm run profile:budget`—PASS (raw 67.8% / 95.7%; gzip 69.0% /
    94.4%). CSS budget tight at 95.7% raw—folded to W7 ε audit for
    potential rebaseline.
-   `npm run verify-export-types`—PASS (new `/header-ribbon` subpath
    resolves).

### Cross-repo coordination

All four W6 promotions + the 6 AC.W6 dependencies ship on glass-ui
only. Consumer-side adoption defers to user-authorized cross-repo
waves per CONSTELLATION.md MULTI-WRITER policy:

-   value.js: 20 useClipboard sites + 155 LOC HeaderRibbon fork to
    retire.
-   fourier-analysis: 1 inline useClipboard parallel.
-   keyframes.js: 13 `hover:scale-105` sites + 152 LOC HeaderRibbon fork.
-   bbnf-buddy: 7 `:deep()` escapes (3 absorbable).
-   speedtest: AC.W6 tranche unblocks at v1.4.0 dep bump.

### Open items for W7

-   Fira Code woff2 binaries: orchestrator runs `curl` fetch step at
    integration before tag (per `src/fonts/README.md`).
-   CSS budget headroom (95.7% raw): rebaseline candidate at W7 ε.

## 1.3.1—2026-05-14—O.W5 (pipeline orchestration consolidation)

Internal-only. Five Rε-flagged orchestration improvements + canonical
single-source-of-truth gate-matrix.

### Added—`npm run proof:all` cohort runner (Lane A)

Top-level script chains the 5 `proof:*` scripts:
`proof:package` → `proof:theme` → `proof:consumers:static` →
`proof:consumers:build` → `proof:runtime`. Fail-fast via `&&`. CI
should cherry-pick the sibling-independent subset (`proof:package` +
`proof:theme` + `proof:consumers:static`) per agent's open-question;
folded to P-tranche candidate.

### Changed—`release.sh` single-source-of-truth (Lane B+D)

-   `verify-export-types` is unconditional (env-gate `GLASS_UI_RELEASE_SURFACE_GUARD`
    retired; L.W0 Lane III invariant).
-   Hardcoded 7-subpath bash probe loop dropped—superseded by
    `verify-export-types.mjs` (enumerates all 38 subpaths from
    `package.json.exports`).
-   `npm test` ownership consolidated to `prepublishOnly`—no longer
    invoked from `release.sh`.
-   `npm run profile:budget` added to the unconditional gate matrix.
-   Build step inside `release.sh` runs with
    `NODE_OPTIONS=--max-old-space-size=8192` (the vite:dts plugin's
    pre-existing OOM at default 4GB heap; orchestrator absorb at
    integration).

Canonical gate matrix:

| Owner            | Steps                                                                        |
| ---------------- | ---------------------------------------------------------------------------- |
| `release.sh`     | typecheck → build (heap-bumped) → verify-export-types → profile:budget → tag |
| `prepublishOnly` | build + test                                                                 |

Net duplication: `test` 2× → 1×; `build` remains 2× with documented
rationale (release.sh build is prerequisite for the
verify-export-types + profile:budget gates; prepublishOnly build is
defensive for the standalone publish path).

### Changed—Freshness DRY extract (Lane C)

`walkNewestMtime` lifted to canonical home
`scripts/freshness-walk.mjs` (+ `.d.mts` sidecar for tsc resolution).
Both consumers—`scripts/freshness-gate.mjs` (prebuild CLI) AND
`src/freshness.ts` (runtime helper)—now import from the canonical
module. Closes Rα E3 docstring drift + Rε pipeline-orchestration
DRY verdict.

Path A (static import) chosen over dynamic-import per the dispatch's
recommendation. Static import + `.d.mts` sidecar resolves cleanly
under `moduleResolution: "bundler"`; `assertDistFresh()` stays
synchronous for cross-repo callers (speedtest `vite.config.ts`,
bbnf-buddy startup-hook).

Algorithmic divergence audit: pre-extract diff was TS type
annotations only; walk logic byte-identical. Canonical extract is
a faithful merge.

### Changed—CI gate matrix expanded (Lane E)

`.github/workflows/lint.yml` → `.github/workflows/ci.yml`. Expanded
from bundle-budget-only to a 5-step matrix matching the release-time
gates: typecheck → test → build → verify-export-types →
profile:budget. PR-time and release-time now close on the same
gate matrix.

Heap bump (`NODE_OPTIONS=--max-old-space-size=8192`) scoped to the
build step only. Profile:budget step opts out of its internal
rebuild via `GLASS_UI_BUDGET_SKIP_BUILD=1` (the dedicated build
step's output is reused).

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green.
-   `npm run build`—652 modules (+1 from `freshness-walk.mjs`).
-   `npm run profile:budget`—PASS (raw 67.3% / 93.3%; gzip 68.1% /
    91.7%).
-   `npm run verify-export-types`—PASS.
-   `bash -n scripts/release.sh`—SYNTAX OK.

## 1.3.0—2026-05-14—O.W4 (/api discovery gaps + leaky abstractions + service boundaries)

Minor bump signal: two semver-visible renames (`avatarVariant` →
`avatarVariants`, `useDarkModeSync` → `installDarkModeSync`) ship
alongside 12 additive `/api` type promotions. Bumping to v1.3.0
rather than v1.2.4 acknowledges the renames at the version
boundary, even though both are mechanical one-line consumer
migrations and the constellation audit found ≤ 3 sites total per
rename.

### Added—12 `/api` discovery types (Lane A)

Surface count 37 → 49 (41 types + 4 constants—historical arithmetic typo corrected at P.W0 Lane C; the constant count never changed from the 4 Aurora + Metaballs constants):

-   **Sidebar domain (6)**: `SidebarState`, `SidebarSection`,
    `TreeNode`, `TreeIndexEntry`, `SidebarIndexEntry`,
    `ScrollTrackerOptions`.
-   **Search domain (5)**: `SearchableItem`, `SearchResult`,
    `FuzzySearchState`, `UseFuzzySearchOptions`, `SearchIndex`.
-   **Props/variants triad (3)**: `GlassPanelProps`, `ToastType`,
    `MenuItemVariants`.

`MenuItemVariants` required a NEW `src/components/ui/_shared/index.ts`
barrel—runtime-private; exists only so `/api` can pin the type from
a stable home. The new barrel is NOT added to `ui/index.ts` (its
runtime visibility is unchanged from pre-W4).

### Changed—Leaky abstraction fixes (Lane B)

-   `UseDockStateOptions` + `DockState` re-exported from
    `src/components/custom/dock/index.ts`—consumers can now type
    wrappers around `useDockState` via the published `@mkbabb/glass-ui/dock`
    surface.
-   `UseAuroraReturn` interface authored; replaces the inline-typed
    return literal of `useAurora`. Re-exported from the aurora package
    barrel (not promoted to `/api` per the preamble's composable-return
    exclusion).
-   `useDarkModeSync` renamed to `installDarkModeSync`—names the
    side-effect plainly (installs a `watch`; returns `void`). The
    `useFoo` contract implies a reactive return; this composable doesn't
    satisfy that contract.

### Changed—`avatarVariant` → `avatarVariants` (Lane C)

CVA-constant naming consistency. Every other variants const in the
library is plural (`buttonVariants`, `toggleVariants`, etc.); the
singular `avatarVariant` was the lone outlier. `AvatarVariants` type
alias unchanged. Cross-repo audit: zero production call sites across
the constellation; one passthrough re-export barrel in
value.js/demo/@/components/ui/avatar/—coordinated at O.W6.

### Documented—Module-scope process-singleton registries (Lane C)

`DESIGN.md` gains a new section cataloguing the 4 module-scope
registries (`gateRegistry`, sortable `instances`, typewriter
`activeTimers`, `useToast` queue) as a canonical pattern. Per Rδ:
no DI-able alternative is cleaner; the process-singleton pattern is
canonical for these subsystems.

### Decision—`useToast` KEEP-with-rationale (Lane C)

`useToast` retains its shadcn-vue-parity module-scope queue. Decision
doc: `docs/tranches/O/audit/W4-Lane-C-useToast-decision.md`. Path B
(refactor to DI via `<Toaster>` root) flagged for future consideration
but not authorized.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green.
-   `npm run build`—651 modules; declaration build (heap-bumped).
-   `npm run profile:budget`—PASS (raw 67.3% / 93.3%; gzip 68.1% /
    91.7%).
-   `npm run verify-export-types`—PASS (all 12 new `/api` types
    resolve from `dist/api.d.ts`).

### Cross-repo coordination

Both renames + the 12 type promotions defer their consumer-side
adoption to O.W6 cross-repo cohort wave per CONSTELLATION.md:

-   `avatarVariant` rename—1 passthrough re-export site
    (`value.js/demo/@/components/ui/avatar/`).
-   `useDarkModeSync` rename—3 sites in speedtest.

## 1.2.3—2026-05-14—O.W3 (god-module cohesion splits)

Three Rβ-flagged god-modules (1049 + 884 + 657 LOC) split into
cohesive sub-modules. Public API surfaces unchanged.

### Changed—`<GlassTimeline>` 1049 LOC → dispatcher + 3 variant SFCs (Lane A)

`src/components/custom/timeline/GlassTimeline.vue` rewritten as a
123-LOC dispatcher; the three variants (scrubber / segmented /
continuous) become standalone SFCs. Shared geometry math lifts to
`geometry.ts`.

-   `ScrubberTimeline.vue` (191)—`<GlassTimeline variant="scrubber">`.
-   `SegmentedTimeline.vue` (225)—`<GlassTimeline variant="segmented">`.
-   `ContinuousTimeline.vue` (607)—`<GlassTimeline variant="continuous">`;
    preserves the non-scoped `<style>` block for HoverCardPortal per Rβ
    contract.
-   `geometry.ts` (187)—shared math + factory functions.

Consumer-side `<GlassTimeline variant="...">` renders identically.

Bundle delta: `dist/timeline.js` 11.27 → 13.66 KB raw / 3.14 → 3.77
KB gzip (+21% per-chunk, +2.4 KB absolute). Above W3.md's 5%
per-chunk threshold; orchestrator accepts as the decomposition cost
— global budget gates remain well under cap (`glass-ui.js` 67.3% raw
/ 68.1% gzip; `glass-ui.css` 93.3% raw / 91.7% gzip).

### Changed—`scripts/profile-aurora.mjs` 884 LOC → harness extracted (Lane B)

The 433-line `harnessSource()` template-string extracted to
`scripts/aurora-profile/harness-browser.mjs` (Option B template-string
export). Main entry shrinks to 462 LOC orchestration-only. Cross-
reference for W5 pipeline-orchestration cleanup (orchestrator-side
refactor lives there; this lane was the structural split).

### Changed—`demo/configurator/usePresetEditor.ts` 657 LOC → 6 sub-modules (Lane C)

5 concerns split across:

-   `demo/configurator/preset-editor/types.ts` (97)
-   `demo/configurator/preset-editor/defaults.ts` (90)
-   `demo/configurator/preset-editor/css-writers.ts` (53)
-   `demo/configurator/preset-editor/persistence.ts` (139)
-   `demo/configurator/preset-editor/stylesheet-swap.ts` (53)
-   `demo/configurator/preset-editor/store.ts` (313)

`demo/configurator/usePresetEditor.ts` becomes a 24-LOC façade
re-exporting the public surface through `./preset-editor/store`.
Demo-private; no library API impact.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 / 30 green; 11 timeline-specific tests pass through
    the new dispatcher.
-   `npm run build`—651 modules transformed (+9 from W3 splits).
-   `npm run profile:budget`—PASS (raw 67.3% / 93.3%; gzip 68.1% /
    91.7%).
-   `npm run verify-export-types`—PASS.

## 1.2.2—2026-05-14—O.W2 HEADLINE (dock subsystem DI canonicalization)

Load-bearing architectural transposition per invariant 25 (typed-key +
helper-pair DI canonical shape; codified at O.W0 / precept `46ee7e9`).
The dock subsystem migrates from 6 string-keyed provides across 3
idioms to one typed `InjectionKey<DockContext>` with paired strict /
optional consumer helpers. Net `provide()` call count in `GlassDock.vue`:
6 → 1.

### Changed—Dock typed-context (Lane A)

`src/components/custom/dock/composables/dockContext.ts` gains:

-   `DOCK_CONTEXT_KEY: InjectionKey<DockContext>` (Symbol-based; not a
    string).
-   Expanded `DockContext = { id, orientation, keepOpen, release, held }`
    —absorbs the 4 prior string-key provides (`dockKeepOpen`,
    `dockRelease`, `dockHeld`, `glassDockId`); `dockExpanded`
    PERMANENTLY RETIRED (rg-verified zero consumers per Rδ audit).
-   `useDockContext()`—strict; throws "called outside <GlassDock>"
    when no parent provider exists.
-   `useOptionalDockContext()`—befitting silent default; returns
    `DockContext | null`.

DockLayer ↔ DockLayerGroup migration: new
`src/components/custom/dock/composables/dockLayerContext.ts` with the
same typed-key + helper-pair shape. ToggleGroup ↔ ToggleGroupItem
migration: new `src/components/ui/toggle-group/toggleGroupContext.ts`
applying the same pattern.

### Changed—5 in-library consumer migrations (Lanes B + C)

All five reach-into-dock-state sites migrate to
`useOptionalDockContext()`:

-   `<Slider>` (Lane B): keep-dock-open + held-halo contract preserved;
    callsites rewritten to `dock?.keepOpen()` / `dock?.release()` /
    `dock?.held.value`.
-   `<HoverPopover>` (Lane C): 3 raw injects (`dockKeepOpen`,
    `dockRelease`, `glassDockId`) consolidated into one
    `useOptionalDockContext()` call.
-   `<PopoverContent>` / `<SelectContent>` / `<DropdownMenuContent>`
    (Lane C): each migrate `inject("glassDockContext")` to
    `useOptionalDockContext()`; portal-attribute access pattern
    unchanged (`dockContext?.id`).

### Removed—5 transitional dual-provides (W2 close sweep)

The W2 brittleness window (`breaking_changes_during_wave: yes` per
W2.md) ran from Lane A landing (`ba546c7`) through close. During
that window `<GlassDock>` provided BOTH the new typed context AND 5
legacy string-keys (`dockKeepOpen`, `dockRelease`, `dockHeld`,
`glassDockId`, `glassDockContext`) so Lanes B + C could land
without runtime regression in their worktree-isolated branches.
The close commit retires all 5 transitional provides.

### Updated—DESIGN.md `## Dock` section

New sub-section "Dock subsystem—typed-context DI shape" documents
the canonical DockContext shape + the strict/optional helper pair.
Cross-references the parallel patterns in dockLayerContext.ts +
toggleGroupContext.ts.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 tests / 30 files green (no regression; cross-substrate
    proof story `demo/stories/compositions/dock-with-slider.vue` renders
    identically).
-   `npm run build`—642 modules transformed (+2 new context.ts files).
-   `npm run profile:budget`—PASS (raw 67.3% / 90.2%; gzip 68.1% /
    90.7%).
-   `npm run verify-export-types`—PASS.
-   Residual string-key audit: zero `inject("dock*"|"glassDock*")` calls
    in `src/`; remaining mentions are template refs, HTML data
    attributes, and documentation cross-references.

### Cross-repo

Speedtest is BINARY-TRANSPARENT to this refactor (per O11/f β audit:
zero consumer-side reach-in to retired keys). No cross-repo coordination
required at W2; verified at W7 close ceremony.

## 1.2.1—2026-05-14—O.W1 (fail-explicit migrations + test-file canonical shape)

Five-lane wave per docs/tranches/O/waves/W1.md. Four library-internal
contract-violation paths migrate from silent `console.warn` /
`console.error` + return-null to `throw new Error(...)` per invariant 24
(codified at O.W0 / precept `46ee7e9`). Test-file shape verified canonical;
3 stragglers absorbed.

### Changed—Aurora init now throws (Lane A; F1)

`useAurora` / `<Aurora>` no longer silently swallow `createAurora`
failures. Either the new `onInitError?: (err: Error) => void` callback
prop / `runtimeOptions.onInitError` receives the error AND the canvas
stays unmounted, or the error throws. Documented in MIGRATION.md with
the explicit silent-warn opt-back-in recipe. Speedtest (the deep Aurora
consumer) cross-repo audit done READ-ONLY—no in-place consumer wire at
this wave; folded to O.W6 cross-repo cohort if needed.

### Changed—WebGL shader compile + link failures throw (Lane B; F2 + F3)

4 sites across `useMetaballs.ts` (shader compile + program link) and
`composables/glass/webgl/frostShader.ts` (compile + link) replaced.
Library-owned shader sources are internal-contract failure modes. Error
messages name the substrate + operation:
`[glass-ui:metaballs] vertex shader compile failure: ...`,
`[glass-ui:frost] program link failure: ...`. Caller-side bail-out
`if (!x) return` checks preserved with `// caught upstream—defensive`
comments where the throw makes the branch unreachable.

### Changed—Configurator `structuredClone` failures throw (Lane C; F4 Path A)

`useConfiguratorState`'s `defaultClone` retired the silent
`JSON.parse(JSON.stringify(...))` fall-through. `structuredClone`
failures (or runtime unavailability) now throw with a named cause and
the explicit `ConfiguratorStateOptions.clone` escape-hatch in the message.
Most preset shapes (plain objects, arrays, primitives, `Date`, `Map`,
`Set`) are structured-cloneable and need no migration. Decision doc:
`docs/tranches/O/audit/W1-Lane-C-clone-decision.md`.

### Changed—Typewriter weighted-pool invariant throws (Lane D; F5)

The defensive "should not reach here" fallback at
`src/components/custom/typewriter/utils/keyboard.ts:210` replaced with a
named throw. The branch is reachable only if the ADJACENCY_MAP
integrity guarantee is violated; surfacing the violation diagnostically
beats silent recovery.

### Hygiene—Test-file canonical shape (Lane E + absorb)

Per invariant 26 (codified at O.W0). The Rα-flagged 18 `*.test.ts` files
were already at canonical `src/<pkg>/__tests__/*.test.ts` per the
Vue / Vite / Vitest convention—NO-OP. 3 sibling `*.spec.ts` files
(`MultiSelect`, `DataTable`, `ProgressiveSidebar`) absorbed at W1
close: relocated to `__tests__/` and renamed `.spec.ts` → `.test.ts`
for naming-convention parity. 21 test files now follow one shape.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 tests / 30 files green (unchanged from N close).
-   `npm run build`—640 modules transformed; declaration build green
    with bumped heap (`NODE_OPTIONS=--max-old-space-size=8192`; the
    vite:dts heap-limit issue is pre-existing—folded to O.W5 Lane A
    / E candidate).
-   `npm run profile:budget`—PASS (raw 67.2% / 90.2%; gzip 67.9% /
    90.7%); bundle profile bit-identical to v1.2.0.
-   `npm run verify-export-types`—PASS.

## 1.2.0—2026-05-14—O.W0 (AB post-hoc plan folder + precept invariants 24-27 + cosmetic legacy excise)

O tranche W0 HEADLINE. Three parallel lanes:

-   **Lane A**—AB tranche post-hoc plan folder authored at
    `docs/tranches/AB/` (AB.md + 4 wave specs + FINAL.md + PROGRESS.md +
    coordination/CONSTELLATION.md). Closes the K-invariant-3 shadow-execution
    recurrence: AB shipped v1.0.5 → v1.1.0 with ~9 commits but no
    `docs/tranches/AB/` plan folder; the retrospective traces every
    commit + reconstructs the per-wave thesis (Living UI canon—chassis +
    timeline + Pulse + Progress + dock-shadow).
-   **Lane B**—Precept submodule advanced `b8af314` → `46ee7e9`. Four
    new invariants codified (24 fail-explicit on library-internal contract
    violations; 25 typed-key + helper-pair DI canonical shape; 26 test-file
    relocation outside src/; 27 tooling-side stash enforcement). LL entry
    `2026-05-14 - Audit + DI + Test-Hygiene + Tooling-Stash` documents
    origin in the O round-1 backend audit.
-   **Lane C**—7 src/ files: cosmetic legacy excise (Rα E1-E4 + K7-K9).
    `probeWebGLSupport` alias retired (3 call-sites renamed to
    `isWebGLSupported`); `freshness.ts` docstring rewritten to match the
    actual single-pure-TS-walk impl; 5 "back-compat" comment rewords
    across Pulse / Progress / GlassTimeline / LabeledField / Section /
    composables/index.ts. Two surviving `back-compat` mentions
    (`tokens.css:198`, `utilities.css:355`) are intentional explanatory
    prose about design choices. Net −14 src/ LOC; comment-only.

### Verification

-   `npm run typecheck`—PASS.
-   `npm test`—348 tests / 30 files green.
-   `npm run build`—640 modules transformed; dist artefacts fresh.
-   `npm run profile:budget`—PASS for both raw (67.2% / 90.2%) and
    gzip (67.9% / 90.7%). Bundle profile unchanged from N close (cosmetic
    edits + plan-folder additions do not affect dist).

## 1.1.4 — 2026-05-14 — N close (13-audit fan-out + β absorbs + γ doc-drift fix + FINAL.md)

N tranche close ceremony. 7 strengthened audit lanes (α/β/γ/δ/ε/π/ι) +
6 N11 consumer re-audits dispatched in parallel (13 read-only agents
within the dual-ceiling per V7). All audits CLEAN or MINOR; β's
recommended absorbs landed inline; γ's BLOCKER-class CHANGELOG token-
name drift fixed inline.

### Fixed — CHANGELOG v1.1.3 token-name drift (γ BLOCKER)

The v1.1.3 entry listed Configurator padding-block tokens as
`--configurator-row-padding-block-*`; the actual shipped names in
`tokens.css` are `--configurator-row-py-*`. Consumers copy-pasting the
prior changelog would have authored invalid CSS. Fixed inline.

### Added — Pulse `variant="aura"` + Progress `variant="sectioned"` demo stories (β absorb)

The β substrate-without-consumer audit caught that the AB.W3 Pulse-aura

-   Progress-sectioned variants shipped without glass-ui-side demo
    consumers (the pulse + progress stories only exercised the pre-AB
    variants). N.W4 absorbs:

*   `demo/stories/primitives/pulse.vue` gains an "aura variant (ambient
    halo)" story section showing 3 speed × 3 viz-basis colour cells.
*   `demo/stories/feedback/progress.vue` gains a "sectioned variant
    (phase bus)" story section using `ProgressSegment[]` with 4 phases
    (pings / jitter / download / upload) mirroring the speedtest
    phase-bus pattern.

Closes the AB.W3 substrate-without-glass-ui-consumer gap; speedtest
remains the canonical cross-constellation consumer.

### Documented — FINAL.md

`docs/tranches/N/FINAL.md` authored. Cites every wave-close commit +
audit verdict; enumerates 8 O-deferred items (Playwright runtime
probe; 23 broader wire-targets; γ CLAUDE.md cosmetic drifts; δ MINOR
notes; new union candidate from N11/b; consumer-side cleanup waves).

## 1.1.3 — 2026-05-14 — N.W2 Configurator density CVA + N7 dock-blur audit (NO-OP)

Additive density axis on `<Configurator>` + `<ConfiguratorRow>`; 8 new
density tokens; mobile proof-of-concept story. N7 dock-blur perceptual
audit closes NO-OP — the dock filter is at the compositor floor; user
perception traces to page-composition stacking, not library substrate.

### Added — Configurator density axis (N.W2 Lane A)

`<Configurator>` gains `density?: "mobile" | "compact" | "comfortable" | "spacious"`
(default `"comfortable"`). The Configurator provides density to its
descendant rows via `provide`/`inject` (key `CONFIGURATOR_DENSITY_KEY`);
`<ConfiguratorRow>` exposes the same `density` prop and resolves
`props.density ?? injectedDensity?.value`, emitting `data-density` on its
root. **Prop wins over inject** — direct row-level override is supported.

A bare `<ConfiguratorRow>` outside any Configurator (no inject, no prop)
emits no `data-density` attribute and preserves the pre-N.W2 `gap-1.5 py-2`
visual exactly. The default is back-compatible at every consumer.

New tokens (in `src/styles/tokens.css`):

```css
--configurator-row-gap-mobile: 0.25rem;
--configurator-row-gap-compact: 0.3125rem;
--configurator-row-gap-comfortable: 0.375rem;
--configurator-row-gap-spacious: 0.75rem;
--configurator-row-py-mobile: 0.25rem;
--configurator-row-py-compact: 0.375rem;
--configurator-row-py-comfortable: 0.5rem;
--configurator-row-py-spacious: 0.875rem;
```

ConfiguratorRow's scoped CSS binds each density rung via attribute
selectors. CSS delta: +596 bytes raw.

New module: `src/components/custom/configurator/density.ts` carries the
type + provide key for cross-module sharing. Re-exported via the package
barrel.

Proof story: `demo/stories/primitives/configurator-mobile.vue` (89
lines) demonstrates the same configurator content side-by-side at
`density="mobile"` vs `density="comfortable"`. Registered in
`demo/stories/manifest.ts`.

### Documented — N7 dock-blur perceptual audit NO-OP (N.W2 Lane B)

User feedback at N open ("top dock blur is a bit much") source-of-truth-
audited. The dock substrate's `backdrop-filter` is already at compositor
floor (`--glass-blur-dock-radius: 0px`, J.W3.C; the radius drop + dropped
`saturate()` channel). Source-of-truth comparison table now lives in
DESIGN.md `## Glass Surfaces` — dock is the lightest surface in the
entire ladder.

The user's perception is real, but the source is page-composition
stacking (aurora / metaballs backdrops admitted through the dock's 32 %
`--glass-bg-dock` opacity), not the dock substrate. The library token
holds the floor; further reduction requires consumer-side intervention
(lower aurora opacity, increase `--glass-bg-dock`, or move dock from
over-aurora to over-flat-bg).

NO-OP for this wave. No token change; no cascade adjustment. Audit
lands in `docs/tranches/N/audit/W2-Lane-B-dock-blur-N7-audit-proof.md`

-   DESIGN.md for posterity.

## 1.1.2 — 2026-05-14 — N.W1 typography sweep + N-4 absorb + GlassPanel translucent + frosted canonical

Pure cleanup — zero new public surface; 9 ad-hoc `text-[0.6875rem]` literals
swept to the canonical `text-micro` utility across 4 files (the 2 Configurator
src files + 2 PresetEditor demo files); the 26 pre-existing N-4 timeline-story
typecheck errors absorbed via a small `legendBackground()` helper that lifts
the inline `as { from: string; to: string }` cast out of the template-literal
interpolation into `<script setup>`. DESIGN.md canonicalises the
`<GlassPanel>` default-`"resting"` recipe as the translucent + frosted
canonical surface.

### Changed — typography literals swept to `text-micro` (N.W1 Lane C)

`text-[0.6875rem]` literals replaced with the canonical `text-micro` semantic
class across:

-   `src/components/custom/configurator/ConfiguratorRow.vue`
-   `src/components/custom/configurator/ConfiguratorLayer.vue`
-   `demo/configurator/PresetEditor.vue`
-   `demo/configurator/PresetEditorField.vue`

The `@utility text-micro` already exists at `src/styles/typography.css:235`
plus the Tailwind v4 `--text-micro` bridge at `src/styles/theme.css:14`;
this sweep is purely semantic (literal → utility) with no rendering delta.

Off-grid literals (`text-[0.6rem]`, `text-[0.65rem]`, `text-[1.15rem]`) are
intentionally retained at HEAD; they sit between canonical scale tokens by
design.

### Fixed — N-4 timeline-story typecheck errors absorbed (N.W1 Lane C)

The 26 pre-existing TypeScript errors in `demo/stories/data/timeline-continuous.vue`
and `demo/stories/data/timeline-segmented.vue` (carry-forward from M close;
flagged at N open as M-residual N-4) resolved by extracting the inline
`as { from: string; to: string }` cast out of the `:style` template-literal
binding into a `legendBackground()` helper in `<script setup>`. vue-tsc's
template parser can't disambiguate inline TS-cast syntax inside a
template-literal interpolation inside a Vue `:style` binding; lifting the
cast to a helper consuming `TimelineSegmentGradient` makes the binding
parser-clean.

### Fixed — `metaballs.vue` story `isSupported` reference (N.W1 orchestrator-direct)

`demo/stories/motion/metaballs.vue` updated to use the imported
`isWebGLSupported()` function directly (per `MetaballCanvas.vue`'s
defineExpose surface post-M.W2; the story still referenced the now-removed
`canvasRef.value?.isSupported` field). This was a residual M.W2 close gap.

### Documented — `<GlassPanel>` default = canonical translucent + frosted (N.W1 Lane A)

DESIGN.md `## Glass Surfaces` extended:

-   Five-tier table's `Resting` row's "Use" column notes
    `<GlassPanel>` default canonicalisation.
-   New sub-section "Canonical translucent + frosted (N.W1 Lane A —
    `<GlassPanel>` default)" documents the 65 % opacity + 12 px blur + 1.05
    saturation + 12 % border + grain overlay composition explicitly.

Per N invariant 22 (audit-verdict spot-verification gate) + KISS: no new
tier introduced. The existing resting rung already satisfies the N9 brief
("glass panels by default should be translucent and frosted"); the audit's
implicit "introduce a new tier" path was spot-verified against the
existing recipe and verified-out.

### Re-baselined — bundle CSS budget (N.W0 absorb continues; verified at N.W1 close)

CSS budget continues to enforce against the N.W0-rebaselined 36_000 raw /
6_700 gzip cap; current draw 31_875 raw / 5_972 gzip (≈ 89 % of cap).
Future tranches re-baseline at their own close per the K invariant.

## 1.1.1 — 2026-05-14 — N.W0 strategic 5-wire batch (useTouchGate→Slider; metaballs+typewriter→hero; paper-backdrop→Section; freshness→speedtest)

Pure additive — zero retirements, zero demo-privatizations. Wires five existing
primitives into their canonical consumer sites; closes the V.W3 freshness
wire-claim cross-repo; codifies three new tranche precepts (RESEARCH angles 7+8,
SPEC audit-verdict spot-verification gate, README wire-before-retire edict);
codifies the audit-verdict spot-verification LESSONS-LEARNED entry (precept
submodule `46d6cfb → b8af314`).

The wave's planning substrate landed across three revisions (initial addition
→ KISS prune → wiring pivot) per the user wiring correction
("useTouchGate is used, or it should be ... Metaballs, paper-backdrop, typewriter
should be used elsewhere too"); the five wires close that revision cleanly.

### Added — `useTouchGate` → `<Slider>` (N.W0 Lane A1)

`<Slider>` now mirrors the canonical `useTouchGate` consumer pattern from
`GlassDock.vue` on top of its existing `dockKeepOpen` contract. On touch
devices the first tap activates the slider (gate behavior); off-control
taps deactivate via the shared global listener; the gate's active window
also acquires the existing `dockKeepOpen` token so an enclosing
`<GlassDock>` observes the touch gesture as held. Root reflects gate state
via `data-touch-active` (additional attribute alongside `data-held`).
Desktop pointers are unaffected — the gate no-ops when `isTouchDevice` is
false.

This is the canonical 2nd consumer of `useTouchGate` (GlassDock is the
1st); the audit-verdict spot-verification gate caught the original audit's
miscount that flagged this primitive for retirement, and wired it instead
per the wire-before-retire precept.

### Added — `<Section backdrop="paper">` (N.W0 Lane A3)

`<Section>` gains an additive `backdrop?: "none" | "paper"` prop (default
`"none"`). When `backdrop="paper"`, the `<section>` becomes a
`relative isolate` stacking context with `<PaperBackdrop>` pinned
`!absolute inset-0` behind header + content. Existing Section API
preserved verbatim; consumers that don't set `backdrop` see zero change.

This is the canonical library wire for `<PaperBackdrop>` (previously
demo-only); demonstrates the primitive as a generally-reusable substrate.

### Added — hero composition ambient backdrop + typewriter headline (N.W0 Lane A2+A4)

`demo/stories/compositions/hero.vue` gains:

-   An ambient `<MetaballCanvas>` layer behind the existing radial-gradient
    background, gated by `isWebGLSupported() && !prefersReducedMotion`.
    5-blob config tuned to complement (not compete with) the warm-palette
    gradients. Scoped `:deep(canvas)` rule re-targets the upstream
    viewport-pinned canvas to the hero frame.
-   A `<TypewriterText>` headline split around the static italic-f
    signature glyph — segment 1 types first, segment 2 starts on
    `@complete` of segment 1 with a brief `startDelay`. The italic-f
    remains anchored as static markup; reduced-motion fallback renders
    the verbatim original h2 with zero diff.

Demonstrates the canonical ambient-backdrop + animated-headline
composition pattern for downstream consumer hero composites.

### Added — `assertDistFresh()` wired into speedtest (N.W0 Lane A5)

Closes the V.W3 wire-claim: `speedtest/vite.config.ts` now imports
`assertDistFresh` from `@mkbabb/glass-ui/freshness` and invokes it at
config evaluation, failing-closed when the `file:../glass-ui` symlink
points at a stale `dist/`. Cross-repo write per MULTI-WRITER mode.

### Codified — three precept canonicalizations (N.W0 Lane B; precept submodule `46d6cfb → b8af314`)

-   `tranche/RESEARCH.md` §"Canonical Angles" extends from 6 → 8 angles:
    bidirectional style audit (angle 7) + overfitting audit (angle 8) are
    canonical at every tranche that ships substrate work in a design system
    or library-with-consumers shape.
-   `tranche/SPEC.md` §"Close" gains a new sub-section
    "Audit-verdict spot-verification gate": before authoring a wave-spec
    that retires items per an overfitting audit, the orchestrator MUST
    spot-verify (item exists; rg count accurate through alias paths;
    zero-consumer claim resolves through CSS / dynamic-import paths).
-   `instructions/README.md` §"Edicts" gains "Wire before retire":
    under-wired primitives default to WIRE, not RETIRE; retirement
    requires explicit "no proper wiring target exists" rationale.

### Codified — audit-verdict LESSONS-LEARNED entry (N.W0 Lane C)

`docs/precepts/instructions/LESSONS-LEARNED.md` 2026-05-13 entry:
"Audit Verdicts Require Spot-Verification". Catalogues the 3 audit
failures from the N KISS-revision overfitting audit (1 hallucination
on `useGlassAlpha`; 2 false positives on J-6 tokens; 1 missed consumer
on `useTouchGate`); reverses the prune verdict to 5 strategic wires.

## 1.1.0 — 2026-05-13 — AB Living-UI canon (chassis token + timeline structural split + Pulse aura + sectioned Progress + dock-shadow consumer canon)

The AB tranche accumulated five cross-repo lanes against this trunk and ships
as a single v1.1.0 bump per the user 2026-05-13 directive. The version is a
deliberate **minor** rather than a sequence of patches because the cumulative
surface adds API:

-   New layout-tier guardrail token `--chassis-max-block-size` (AB.W1.T1)
-   New `<GlassTimeline>` Option C structural split (`progressbar` ↔ marker
    sibling), `popoverContent` slot, `currentSegmentKey`, `hoverEnd` event
    (AB.W2.T1–T4); new `<HoverPopover>` `v-model:open` + `update:open`
-   New `<Pulse variant="aura">` ambient halo + `--animate-ambient-pulse-*`
    ambient-motion token block + `@keyframes ambient-pulse` (AB.W3.T1)
-   New `<Progress variant="sectioned">` with per-segment colour cells +
    spring active fill + transition-gradient seams + reduced-motion contract
    -   `--progress-sectioned-*` token block (AB.W3.T2)
-   AB.W4 closes the Z.W2 honesty bomb on B5 (dock-shadow override) by
    shipping the **consumer canon** with a verified Playwright-probe trail —
    no glass-ui canon edit was needed; the existing `--shadow-dock-override`
    on `.glass-dock` (`dock.css:46`) + `--shadow-uniform` token
    (`tokens.css:346`) already comprise the canon. The W4 close documents
    the consumer recipe for any future dock-hosted icon that catches the
    rightmost taper of the directional dock shadow.

This is the AB Living-UI canon: every primitive in the cluster (chassis +
timeline + Pulse + Progress + dock) now reads as **living** under capped
ambient motion + reduced-motion contracts + state-aware visual register.

### Added — `--chassis-max-block-size` (AB.W1.T1)

New layout-tier guardrail token for consumer app-chassis cards (e.g. the
speedtest `.results-card`):

```css
--chassis-max-block-size: calc(
    100dvh - var(--dock-footer-space, 5.75rem) - var(--page-padding-top, 0rem) - 1rem
);
```

The token expresses the maximum block size a centred consumer card may
consume while preserving the inline dock footprint. It composes consumer-owned
fallbacks (`--dock-footer-space` is the consumer's `dock-h + dock-inset +
card-edge-inset` sum) so the calc evaluates correctly inside any consumer.

Discipline (DESIGN.md `## Chassis sizing — dock-adjusted viewport` carries
the full statement):

-   Consumers centre cards inside the **dock-adjusted viewport** (the area
    above the dock), then clamp internal regions to that area.
-   Internal regions (meter / readout / timeline) must yield in order before
    scroll appears: meter shrinks first, then readout, then timeline.
-   `overflow-y: auto` is a documented fallback, not the primary passing
    path. Clamp-first / no-scroll-first is the canon.
-   The token reserves a ≥ 1rem visible gap above the dock — the user mandate
    is "the card should not occlude the dock".

Speedtest's AB.W1.T2 consumes the token to repair B1 (card-too-tall
occlusion) + B10 (mobile/desktop fit) + H3 (mobile-375 CLS 0.926 → ≤ 0.15)
at the chassis level.

### Added — `<Pulse variant="aura">` ambient surface-scope halo (AB.W3.T1)

Third Pulse variant alongside `dots` + `ring`. Paints an
absolutely-positioned radial-gradient halo inside its host surface; the
host owns `position: relative` + `border-radius` and the aura inherits
both. The breath cycle drives scale + opacity off the new
`--animate-ambient-pulse-*` tokens.

API additions (backward-compatible — `variant`/`speed`/`count`/`class`
unchanged):

```ts
type PulseVariant = "dots" | "ring" | "aura";
type PulseIntensity = "subtle" | "normal" | "vivid";

interface PulseProps {
    variant?: PulseVariant;
    intensity?: PulseIntensity; // aura-only — scale-max amplitude
    once?: boolean; // aura-only — single-breath then settle
    // ...existing props
}
```

Tokens published at `styles/tokens.css` §2.A AMBIENT MOTION:

```css
--animate-ambient-pulse-duration: 6s;
--animate-ambient-pulse-scale-min: 1;
--animate-ambient-pulse-scale-max: 1.15;
--animate-ambient-pulse-easing: var(--ease-apple);
--pulse-aura-opacity-min: 0.55;
--pulse-aura-opacity-max: 0.95;
```

Plus a shared `@keyframes ambient-pulse` in `styles/animations.css`.

Reduced-motion: `Pulse.vue`'s scoped `@media (prefers-reduced-motion:
reduce)` bracket forces `animation: none` + parks at the min stop.
Depth + colour stay visible; only the breath cycle disables.

The aura host is composed by the consumer — speedtest adopts at 5
capped surfaces (Start button idle, idle hero pill, complete-headline
one-shot, active result-row value, timeline current-stage panel). The
primitive itself does NOT mount on a card/chassis surface; that
reservation rule lives at the consumer side.

### Added — `<Progress variant="sectioned">` phase-bus primitive (AB.W3.T2)

Third Progress variant alongside `default` + `gradient`. The canonical
**phase-bus** primitive — N colour-coded cells with gradient seams
between siblings, an active cell spring-grown fill, a living catch-
light sweep, and recessed glass-channel depth on the rail.

API additions:

```ts
export interface ProgressSegment {
    key: string;
    label?: string;
    color: string; // CSS colour (hex, oklch, color-mix, var())
    state?: "pending" | "active" | "completed";
    weight?: number; // default 1 (equal share)
}

interface ProgressProps {
    variant?: "default" | "gradient" | "sectioned";
    segments?: ProgressSegment[]; // sectioned only
    currentSegmentKey?: string | null; // sectioned only
    activeProgress?: number; // sectioned only — 0..1 fill of active cell
}
```

Per-cell visual register:

-   **pending** — frosted colour tint @12% opacity
-   **active** — frosted tint @18% + spring-fill from leading edge + `mix-blend-mode: overlay` catch-light sweep traversing every 1.8s
-   **completed** — saturated fill at 100% across the cell

Seams between adjacent cells paint as a small gradient blend (`--seam-from`
→ `--seam-to`) at `mix-blend-mode: screen` so the joins read as living
glass joints, not hard CSS stripes.

Rail depth via `inset` + `outer` box-shadow + the `--shadow-color`
token: top catch-light strip, lower inner shadow, small outer drop.
Token knobs at `tokens.css` §2.B SECTIONED PROGRESS:

```css
--progress-sectioned-height: 0.875rem; /* 14px — W3 spec minimum */
--progress-sectioned-track: var(--secondary);
```

Reduced-motion: sweep + width transition disable; saturation + state
distinctions stay visible.

Speedtest's `MeterColumn.vue` consumes the sectioned variant at the
under-meter `.phase-progress` rail. Width 92% of the meter column;
height 14px mobile / 18px desktop (≥720px). DPI variant collapses to
2 cells via the consumer's visible-metric filter.

### Added — `.dock-label` typography utility (AB.W1.T5)

New `@utility dock-label` (typography.css) — canonical register for
text labels INSIDE `.dock-tab-button` (Start, Next, Submit, Done, New
Test, survey labels). Composes:

-   `font-family: var(--font-serif)` — picks up the consumer's
    brand-uniform-sans preset when set
-   `font-size: var(--dock-label-size, var(--type-subheading))` — composes
    the audacious-dock label-size knob (utilities.css §audacious mobile
    carve declares `--dock-label-size: 14-15px` at narrow viewports);
    desktop falls back to `--type-subheading`
-   `line-height: var(--type-leading-body)`
-   `font-weight: 500` — medium rung; present but not bold

Rationale: `.text-heading` is the heading register and carries
`font-weight: 700`. Consumers were applying `.text-heading` to dock
labels (Start, Next, …), which read as literal bold inside a dock pill.
The user mandate is "the Start text should not be bold", redressed to
every bottom-dock text label. `.dock-label` is the explicit canonical
register so `.text-heading` keeps its semantic weight contract.

Speedtest's AB.W1.T5 swaps `text-heading` → `dock-label` across every
DockTabButton text span (B8).

### Changed — GlassTimeline continuous variant Option C structural split (AB.W2.T4)

Per A4 §nested-interactive + A6 §"glass-ui M tranche". The continuous
variant's `.continuous-track[role="progressbar"]` previously nested
focusable `<button class="continuous-dot">` descendants, which trips
the axe `nested-interactive` rule (serious; WCAG 2.0 A — 4.1.2).
The W2 fix restructures the rail and the marker buttons into
SIBLINGS:

```html
<div class="continuous-track-wrap">
    <div
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="N"
        aria-valuenow="..."
        class="continuous-track"
    >
        <div class="continuous-region state-completed">
            <div class="continuous-region-fill" />
            <!-- paints --continuous-fill-width -->
        </div>
        ...
    </div>
    <ul role="list" class="continuous-markers">
        <li role="listitem">
            <HoverPopover><button class="continuous-dot" /></HoverPopover>
        </li>
        ...
    </ul>
</div>
```

The non-interactive `progressbar` rail reports aggregate progress to
AT; the sibling marker `<ul role="list">` carries the per-phase
interactive buttons. Both axe-clean. The marker overlay also lives
outside the rail's `overflow: hidden` clip, so the dots' outer 14 px
box paints in full — closing the AA-carry-forward `nested-interactive`
violation AND the B2.a perceived-off-centre visual artefact in a
single DOM rewrite.

### Changed — GlassTimeline continuous-dot perceived centering (AB.W2.T1 / A4 §B2)

Three coupled fixes restore the dot's perceived centre to its math
centre on the rail:

-   Opaque dot background (`var(--background)`) so the rail seam line no
    longer bleeds through the translucent fill.
-   Symmetric `box-shadow: 0 0 4px ...` (was directional `0 1px 2px`)
    so the dot's centre of mass aligns with the math centre.
-   `box-sizing: border-box` so the 2 px border lives inside the 14 px
    box.
-   Marker `<li>` uses `display: flex` + `line-height: 0` to collapse
    the default list-item line-box, which otherwise introduced a 1 px
    vertical drift between the translate anchor and the dot's geometric
    middle.

### Added — `popoverContent` slot + `currentSegmentKey` prop (AB.W2.T2 / T3)

The continuous variant now wraps each marker button in `<HoverPopover>`
(opt-out via `disablePopover`). Hover surfaces a color-coded popover
carrying `{ label, value, description, state }` from the segment's
`value` payload. Consumers override the body via the scoped
`#popoverContent` slot:

```vue
<GlassTimeline variant="continuous" :segments="..." :current-segment-key="key">
  <template #popoverContent="{ segment }">
    <div :style="{ '--popover-tint': segment.gradient.to }">…</div>
  </template>
</GlassTimeline>
```

The popover's `--popover-tint` reads the segment's gradient endpoint by
default; the body's left-rule border picks up that tint so the
popover reads as "this phase's data".

`currentSegmentKey?: string` stamps `data-current="true"` on the
matching marker and `data-completed="true"` on every completed marker
(derived from per-segment `state`). The data hooks are stable
substrates for consumer "show CURRENT phase, not stale hover" panel
logic (B2.b) and for the AB.W3 raised-rivet phase-bus echo styling.

### Added — `update:open` passthrough on `<HoverPopover>` (AB.W2)

`<HoverPopover>` now supports `v-model:open` and emits `update:open`
when reka-ui's internal HoverCardRoot open state changes. The
cadence honors `hoverOpenDelay` and `closeDelay`, so consumers
receive the same debounced signal the popover itself reads. This
lets the timeline drive its `hover` / `hoverEnd` events from the
popover open state instead of raw `@mouseenter` / `@mouseleave` on
the trigger, which fired too eagerly when the popover content
overlapped the trigger (popover-on-hover jitter).

### Added — `<GlassTimeline>` `hoverEnd` event

Continuous + segmented variants now emit `hoverEnd` on the segment
the pointer left, mirroring `hover`. Consumers blend hover-over-current
in the panel via `effective = hovered ?? current`. The new event is
additive (existing `hover` semantics unchanged).

### Documented — dock-shadow consumer canon (AB.W4 — B5 honesty close)

Z.W2 (canon since v1.0.1) shipped two coupled primitives for consumers
that need to neutralize the dock's directional drop shadow on a per-
icon basis:

-   `--shadow-dock-override` — consumed by `.glass-dock` at
    `dock.css:46` (`box-shadow: var(--shadow-dock-override,
var(--shadow-dock))`).
-   `--shadow-uniform` — uniform omnidirectional shadow recipe in the
    `--shadow-md`/`--shadow-lg` color-mix family
    (`tokens.css:346`).

Z.W2's documentation gestured at the pairing but did NOT publish the
canonical consumer recipe. AB.W4's audit (the A2 "honesty bomb" — Z.W2
declared B5 RESOLVED but the two-layer fix silently no-op'd because no
consumer ever composed the override) confirmed both halves of the
contract are healthy on the canon side; the gap was the consumer
recipe.

**Consumer recipe — when a dock-hosted icon catches the rightmost or
leftmost taper of `.glass-dock`'s directional drop shadow:**

```vue
<GlassDock
    :style="{ '--shadow-dock-override': 'var(--shadow-uniform)' }"
    shape="pill"
    ...
>
  <!-- dock children, including the icon that catches the taper -->
</GlassDock>
```

Speedtest's AB.W4 commits the recipe at `src/components/dock/Dock.vue`
to close B5 (settings gear right-edge halo). No glass-ui-side changes
needed; the canon was complete since v1.0.1. This is documented as
**v1.1.0-class canon refinement** because the live consumer recipe is
now part of the published surface, not just an inline token comment.

## v1.0.5 — 2026-05-12 — M.W2 (F-ε-3 Configurator recursion fix + `src/api/` canonical-type promotions + L cosmetic residuals absorb)

Three-lane substrate close: F-ε-3 Configurator recursion CLOSED via source
fix (Lane A); 5 canonical types promoted to the discovery surface
(Lane B); 9 of 11 L cosmetic residuals absorbed (Lane C). Full per-lane
detail in `docs/tranches/M/audit/W2-Lane-{A,B,C}-*-proof.md`.

### Fixed — F-ε-3 Configurator recursion (Lane A)

L.Rε A.8 + L.W7 Lane B catalogued a Lighthouse-only "Maximum recursive
updates exceeded" at `/motion/metaballs` that did not reproduce under
Playwright. M.W2 Lane A authored a methodical Vitest fixture
(`tests/configurator-recursion.spec.ts`) that surfaced THREE causal
layers, all repaired:

1. **(primary)** reka-ui `<CollapsibleContent>` + `<Presence>`
   height-measurement watcher graph race under Lighthouse cold-load
   discipline; `getComputedStyle` + `getBoundingClientRect` reads
   inside `watch([isOpen, presentRef.value?.present])` re-trigger
   non-convergently across 7 ConfiguratorLayer instances. Fix:
   `src/components/custom/configurator/ConfiguratorLayer.vue` replaces
   the reka-ui `<Collapsible>` composition with a CSS-only
   `grid-template-rows: 0fr ↔ 1fr` reveal — no JS watchers, no
   DOM-measurement, no recursion surface.

2. **(secondary)** Vue 3 Boolean prop coercion forced
   `props.open === false` (instead of `undefined`) when no `:open`
   passed, short-circuiting `ref(props.open ?? props.defaultOpen)`.
   Fix: `withDefaults({ open: undefined })` in ConfiguratorLayer.

3. **(tertiary)** `MetaballCanvas.isSupported` was a reactive ref that
   flipped `true → false` after WebGL init failed (Lighthouse runs
   with `--disable-gpu`); the metaballs story's
   `<MetaballCanvas v-if="canvasRef?.isSupported ?? true">` pattern
   then created an asymmetric mount/unmount cycle hitting Vue's
   100-iteration recursion cap. Fix:
   `src/components/custom/metaballs/useMetaballs.ts` adds a synchronous
   `isWebGLSupported()` probe; `isSupported` is seeded at composable-call
   time and never re-mutated. `defineExpose` no longer ships
   `isSupported` from `MetaballCanvas.vue`. New canonical consumer probe
   `isWebGLSupported` exported from `src/components/custom/metaballs/index.ts`.

Verification: Vitest fixture 6/6 PASS; full test suite 29 files / 339
tests PASS. Lighthouse@12.8.2 against `/motion/metaballs` with
`--headless=new --disable-gpu`: `errors-in-console` score 0 → 1; items
1 → 0; BP category 0.96. Puppeteer cross-verification at 1.5Mbps/750Kbps

-   4× CPU throttle: pageerror count 15+ → 0; `[Vue warn]` traces
    14+ → 0.

### Added — `@mkbabb/glass-ui/api` (Lane B)

Extend the `@mkbabb/glass-ui/api` discovery layer with 5 canonical types
that were excluded at L.W1 Lane B (32-symbol launch). The promotions
absorb L-residuals.md P3 carry-forwards + L.W7 Lane B fallout + AA-tranche
timeline primitive surface — every promotion has consumer evidence on
the canonical public surface today.

Surface count: 32 → 37 (29 types + 4 constants — historical arithmetic typo corrected at P.W0 Lane C).

-   `GlassPanelVariant` — 5-rung glass-ladder vocabulary (`wash | quiet |
resting | floating | overlay`). Lane B-original W1-B Open Q1 path-a
    closure: the canonical home `src/components/custom/glass-panel/index.ts`
    now re-exports the type from the SFC alongside `GlassPanelProps` so the
    symbol is on the public-package barrel before api/ re-exports it. The
    demo's `foundations/paper-glass.vue` had locally redeclared this exact
    union since v0.8.6 — promotion deletes that duplicate at consumer side.
-   `ConfiguratorCloneMode` — `"commit-on-write" | "per-preset"` union
    driving the Configurator slot model. Shipped at L.W7 Lane B aurora
    unification (aurora chrome pins `'per-preset'`). The Configurator
    `index.ts` already exported it; api/ now completes the cluster
    alongside `ConfiguratorPreset`, `ConfiguratorScrollMode`,
    `ConfiguratorState`, `ConfiguratorStateOptions`.
-   `TimelineSegment` + `TimelineSegmentGradient` + `TimelineSegmentState`
    — segment data shape from the AA-tranche timeline primitive. Consumers
    building timeline preset arrays type fixtures against these. The
    `TimelineSegmentState` lifecycle enum is the timeline analog of
    `ToastVariant` (status-tier vocabulary).

### Fixed — `src/components/custom/glass-panel/index.ts`

-   Canonical-home barrel now re-exports `GlassPanelVariant` from
    `GlassPanel.vue`. Closes the W1-B audit's single-canonical-home
    oversight (the SFC exported the type but the package barrel did not,
    so api/ couldn't reach it without breaking the
    re-export-from-canonical-home invariant).

### Refined — L cosmetic residuals absorb (Lane C)

9 of 11 cataloged L cosmetic residuals absorbed (≥80% target met):

-   **F-π-1** — `demo/stories/TokenLadder.vue` 375 viewport overflow.
-   **F-π-2** — `demo/stories/compositions/dashboard.vue` 375+1024 viewport
    overflows.
-   **F-π-3 + G13** — `demo/stories/aurora.vue` overflow + cosmetic.
-   **G16** — `demo/stories/primitives/dock-group.vue` polish.
-   **G17** — `demo/stories/composables/use-story-demo.vue` polish.
-   **G4** — `src/composables/motion/index.ts` barrel style alignment with
    the rest of the composables/ tree.
-   **G14** — `src/components/ui/_shared/ModalOverlay.vue` `layout="edge"`
    comment wording clarification.

1 NO-CHANGE-REQUIRED (forms.ts Textarea hypothesis disproven at lane
investigation); 1 deferred to Lane B coordination (GlassPanelVariant —
handled at Lane B per above). Viewport fixes Playwright-verified at 3
viewports.

### Verification

-   `dist/api.d.ts` self-contained: 0 `'../src/...'` refs; size 12,513 B →
    ~16 KB (38 `export declare` lines).
-   `npm run verify-export-types`: PASS (`./api` resolves).
-   Synthetic-consumer probe at `/tmp/glass-ui-mw2b-probe/` typechecks
    cleanly on positive narrowing for all 5 new types; negative-control
    errors correctly flag invalid literals (`"elevated"`, `"overwrite"`,
    `"skipped"`).
-   Runtime probe `import("@mkbabb/glass-ui/api")` keys unchanged
    (4 constants — the 5 promotions are type-only, erase at build).
-   Full library typecheck (src/ side) + Vitest suite (29 files / 339
    tests + new `tests/configurator-recursion.spec.ts` 6/6) all PASS.

## v1.0.4 — 2026-05-12 — M.W0 (Carousel subpath substrate alignment with MIGRATION.md §1.2)

Fix the `@mkbabb/glass-ui/carousel` subpath to match the contract that
MIGRATION.md §1.2 promises. From v1.0.0 through v1.0.3, `src/carousel.ts`
re-exported only `useCarousel + CarouselApi` — but the migration guide
told consumers to import the entire `Carousel*` component family from
`/carousel` (Carousel, CarouselContent, CarouselDots, CarouselItem,
CarouselNext, CarouselPager, CarouselPrevious, GlassCarouselPager,
plus useCarousel + CarouselApi). The components were reachable only
through the root barrel via `components/ui/carousel/`'s own package
barrel, which contradicted L invariant 6 (vueuse-bearing surfaces live
on subpaths) — every `Carousel*.vue` injects `useCarousel`, which
composes `createInjectionState` from `@vueuse/core`.

Surfaced at M.W0 Lane III by the words/frontend migration attempt
(`import { Carousel, CarouselApi } from "@mkbabb/glass-ui/carousel"`
failed to resolve the components). The fix is single-file: extend
`src/carousel.ts` to re-export the entire family from the
`components/ui/carousel/` package barrel.

No root-barrel changes — root stays vueuse-free per L's Phase 2 SCC
trap closure. Single canonical home: `src/components/ui/carousel/index.ts`.

Bundle delta: `dist/carousel.js` 0.21 kB → 13.24 kB (gzipped 2.35 kB);
this is correct sizing, since the components now ship with their
subpath surface rather than dead-coding on root-barrel consumers.

### Fixed

-   `@mkbabb/glass-ui/carousel` now exports the full `Carousel*` component
    family, matching MIGRATION.md §1.2's documented contract. Consumers
    migrating from v0.9.x per the migration guide can now resolve every
    named symbol from the canonical subpath.

## v1.0.3 — 2026-05-12 — AA.W3.5 (Audacious display tier — mega / hero / audacious)

Typography-only canon extension routed from the speedtest AA-tranche
pre-W3.5 SYNTHESIS.md. The user's third and fourth AA interrupts asked
for fast.com-scale audacity ("Font is still far too small on desktop
and mobile for the speedtest. This should be large and audacious,
redolent of fast.com; complete text should be larger, too." +
"Ensure you use the dynamic and proper glass-ui typography sizing,
too, for all of the large audacious items."). Glass-ui owns the
ceiling canon — speedtest's cqi + digit-count + DPI-scale overlays
peg against it via `var(--type-display-*)`.

### New — `--type-display-mega/-hero/-audacious` + matching utilities

Three new rungs above `--type-display-5` continue the φ-ladder unbroken:

-   `--type-display-mega:       clamp(5.382rem, 4rem + 9vw, 11.089rem)` /_ φ^(9/2) — peak 177px _/
-   `--type-display-hero:       clamp(6.854rem, 4.5rem + 12vw, 17.942rem)` /_ φ^5 — peak 287px _/
-   `--type-display-audacious:  clamp(8.728rem, 5rem + 16vw, 22rem)` /_ φ^(11/2) — peak 352px _/

Plus `.text-display-mega`, `.text-display-hero`, `.text-display-audacious`
utility classes mirroring the existing `.text-display-5` shape — Fraunces
with `WONK=1 / SOFT=0` and `--font-display-weight` by default; the
`data-typography-preset="brand-uniform-sans"` :root override still maps
`--font-display` → `var(--font-brand-sans)` so consumers in the brand-
uniform-sans register get their stack at the audacious size without
intervention.

Same vw-axis as `--type-display-1..5` — consumer-agnostic. Consumers
that need container-query precision (speedtest hero, where the column
width drives the size) wrap their own clamp with these tokens as the
ceiling: `clamp(6rem, calc(38cqi * ...), var(--type-display-audacious))`.

Speedtest AA.W3.5 is the first consumer (hero pill-stack VALUE ceiling
→ audacious; result-row VALUE + idle placeholder ceilings → hero;
complete-headline ceiling → mega). DESIGN.md "## Audacious display
tier" section documents the canon — peak px values, intended uses
(speedtest hero, dashboard pane titles when the consumer wants the
number to win), opt-out paths.

-   `src/styles/typography.css` — three new `:root` token declarations +
    three new `@utility` blocks
-   `DESIGN.md` — "## Audacious display tier" sub-section appended to the
    "## Typography" section + size-tokens table rows added

## v1.0.2 — 2026-05-12 — AA.W1 (Timeline continuous variant + a11y defence + §16 TIMELINE tokens + canon-truth)

Five-task glass-ui canon augmentation routed from the speedtest
AA-tranche A4 audit. The headline is the third `<GlassTimeline>`
variant (`continuous`) — ONE rounded-pill rail with N region children,
matching the user's B1 directive ("one continuous bar with multiple
sections") that the Z.W2 segmented variant doesn't fit. Backward-
compatible: scrubber + segmented paths unchanged.

### New — `<GlassTimeline variant="continuous">`

Per A4 §S-17. Adds a third variant to `<GlassTimeline>` alongside
`scrubber` (default; pre-Z) and `segmented` (Z.W2). Visual shape:
ONE rounded-pill rail substrate + N absolute-positioned
`.continuous-region` children spanning prev-boundary → current-
boundary. Each region paints its own gradient (pending = transparent,
active = consumer gradient, completed = full gradient); optional 1px
seam dividers at region boundaries are gated by
`--timeline-continuous-seam-opacity`; boundary dots overlay the rail
at each region's right edge using the existing `.segmented-dot` recipe.

Same `TimelineSegment[]` data shape as the segmented variant — the
only new field is the optional `weight: number` for non-uniform
region widths (continuous variant only; segmented uses CSS flex).
Same event surface (`@hover` + `@click` with `{ key, segment }`
payload). Same `prefers-reduced-motion` collapse.

ARIA: `role="group"` on the wrapper + `role="progressbar"` on the
track with `aria-valuemin="0"`, `aria-valuemax=N`, `aria-valuenow`
derived from completed-segment-count + fractional active progress.
`aria-label` from the new `:ariaLabel` prop, or derived from segment
labels.

The speedtest consumer (AA.W2) is one prop-value flip away from
canonical adoption — `variant="segmented"` → `variant="continuous"`
plus retiring the `.completion-segments` private CSS.

-   `src/components/custom/timeline/GlassTimeline.vue` — third variant
    template branch + region geometry helpers + continuous CSS recipe
-   `src/components/custom/timeline/types.ts` — `TimelineSegment.weight`
    optional field

### Fixed — scrubber `aria-valuenow` coercion (axe-zero close)

Per A4 §S-16. The W5 axe scan found the scrubber's `aria-valuenow`
missing from the rendered DOM (Vue omits attributes whose binding
evaluates to `undefined` / `null`), triggering the `aria-required-attr`
rule CRITICAL. The fix coerces the binding via
`Number(modelValue ?? 0)` — guarantees a numeric `aria-valuenow="0"`
renders even when consumers pass `undefined` / `null` / a string.

Three regression specs at
`src/components/custom/timeline/__tests__/aria-valuenow.test.ts`:

-   `modelValue: undefined` → renders `aria-valuenow="0"`
-   `modelValue: null` → renders `aria-valuenow="0"`
-   `modelValue: 0.5` → renders `aria-valuenow="0.5"`

Test count: 330 → 333.

### New — `§16 TIMELINE` token block

Per A4 §S-15. The `--timeline-*` parametric overrides have been
referenced in scoped CSS since Z.W2 (12px defaults), but never
declared in `tokens.css` — so consumers couldn't discover the API via
canon. The new continuous variant adds three more knobs that need
first-class declarations alongside their siblings. Added a `§16
TIMELINE` block in `src/styles/tokens.css` (after `§14 RAINBOW PALETTE`,
before the `:root` close):

-   Heights — `--timeline-scrubber-height`, `--timeline-segmented-height`,
    `--timeline-continuous-height`
-   Geometry — `--timeline-dot-size`, `--timeline-segment-flex`
-   Continuous-specific — `--timeline-continuous-seam-opacity`,
    `--timeline-continuous-seam-color`
-   Per-segment gradients — `--timeline-segment-default-gradient`,
    `--timeline-segment-gradient-{ping,download,upload,jitter}`

### Fixed — var() fallback canon-truth

Per A4 §S-14. The segmented variant's CSS declared its `.segmented-band`
transitions with `var(--duration-slow, 0.55s)` + `var(--duration-fast, 0.18s)`
fallback values that disagreed with canon (`--duration-slow: 0.45s`,
`--duration-fast: 0.2s`). The fallbacks were dead code inside a
canonical consumer (the rungs always resolve), but they encoded an
incorrect dictionary about canon values — a maintainer could believe
the wrong rung. Aligned both fallbacks to canon-truth.

### Docs — `## Timeline Primitive` section

Per A4 §design-md. `DESIGN.md` confusingly named `timeline` as a
slider variant (the 24px glass-blurred / 24px disc scrubber) without
documenting that `<GlassTimeline>` is a separate Vue primitive with
its own variant taxonomy. Added a `## Timeline Primitive` section
after `## Variant Taxonomy` documenting:

-   The `<GlassTimeline>` Vue primitive (NOT the slider variant)
-   Three variants: scrubber + segmented + continuous (visual + use-case per)
-   `TimelineSegment` shape including the new `weight` field
-   Full token API (§16 TIMELINE, 11 declared rungs)
-   ARIA + a11y guarantees per variant

Added a cross-reference parenthetical to the slider table row so
readers landing on the slider docs first find the primitive.

### Refined — storybook chart-token migration

Per A4 §C-10. `demo/stories/data/timeline-segmented.vue` painted
gradient endpoints as raw hex literals (`#5B8DEF` / `#CC2233` /
`#E09030`), bypassing the canonical `--chart-{ping,download,upload}`
tokens. As the adoption oracle for the segmented + continuous
variants, the story led consumers to copy hex-literal patterns instead
of composing via canon. Migrated all three phase gradients to
`var(--chart-*)` references; removed a dead `var(--accent, #5B8DEF)`
hex fallback at the detail-pane border.

Added `demo/stories/data/timeline-continuous.vue` mirroring the
segmented story (3 phases + advance/reset controls + per-segment
legend) but using `variant="continuous"`. Registered in
`demo/stories/manifest.ts` under the data category.

### Verification

-   28 test files, 333/333 tests passing (was 330 pre-AA)
-   `vue-tsc --noEmit --project tsconfig.src.json` clean
-   `git diff --check` clean

---

## v1.0.1 — 2026-05-12 — Z.W2 (Timeline segmented variant + dock overflow contract + shadow-uniform token)

Three independent canon refinements bundled under one minor patch, driven
by the speedtest Z-tranche A2/A4 audit cohort. No breaking changes; the
scrubber-mode `GlassTimeline` API is preserved verbatim.

### New — `<GlassTimeline variant="segmented">`

Per A2 §B5. The pre-Z.W2 `GlassTimeline` was a single-track scrubber; the
new `segmented` variant accepts a `segments` array (`TimelineSegment[]`)
and renders adjacent gradient bands with boundary dots that emit `hover`
and `click` events. Per-segment gradient via a `{from, to}` pair (expanded
to `linear-gradient(90deg, from, to)`) or a raw CSS gradient string. Per-
segment lifecycle (`pending` / `active` / `completed`) drives a canonical
fill mapping (0 / 0.5 / 1) that consumers may override via the optional
`progress` field. Boundary dots are real `<button>` elements with full
keyboard semantics (Enter / Space activate; native focus-visible ring).

-   `src/components/custom/timeline/GlassTimeline.vue` — `variant` prop;
    segmented render path; scrubber path untouched
-   `src/components/custom/timeline/types.ts` — `TimelineSegment` + gradient + state types (NEW)
-   `src/components/custom/timeline/index.ts` — re-export the types
-   `demo/stories/data/timeline-segmented.vue` — 3-segment storybook story (NEW)

Speedtest consumes this primitive for multi-phase ping/download/upload
progress (Z.W2.T4).

### Refined — Dock overflow contract (B6)

Per A2 §B6 + A4 special-focus. The canon-intent for dock overflow is
grow-to-fit + clamp + wrap-as-opt-in, not scroll. The pre-Z dock CSS
applied `overflow-{x,y}: auto` to both the vertical rail and the
horizontal `.dock-layers` content. Z.W2.T2 flips both to `visible`; the
mask-fade gradients are retained as cosmetic feathers at the cap edge,
not as scroll affordances. Consumers needing wrap behaviour opt into
`.dock-wrap`.

-   `src/styles/dock.css` L156-194 — vertical rail: `overflow-{x,y}: visible`
-   `src/styles/dock.css` L294-312 — horizontal expanded: `overflow-x: visible`
-   `src/styles/dock.css` L354-358 — always-expanded vertical: `overflow-{x,y}: visible`

### Added — `--shadow-uniform` token (B7 routing)

Per A4 §special-focus. An offset-0 / no-directional-Y elevation rung for
dock-hosted icons where the dock's `--shadow-dock` downward cast reads
as a per-icon right-edge halo on the rightmost child. Consumers compose
via `--shadow-dock-override: var(--shadow-uniform)` per-instance or attach
to per-icon-button shadow stacks. Same color-mix recipe family as the
sized rungs; peer elevation, not sibling.

-   `src/styles/tokens.css` — `--shadow-uniform: 0 0 12px color-mix(...)`
-   `DESIGN.md` — token table entry under §Shadows

### Verification

-   Test suite: 27/27 files, 330/330 tests passing (no test deltas)
-   `vue-tsc --noEmit` clean
-   All existing dock stories render — the overflow change is conservative
    (clip-as-default removed; canonical grow-to-fit re-asserted)

## v1.0.0 — 2026-05-11 — L.W1 HEADLINE (root-barrel Phase 2 + curated surface + api/ discovery + subpath flatten)

L.W1 HEADLINE — bundles four architectural transpositions into the v1.0
cohort: (A) root-barrel Phase 2 strips vueuse-bearing re-exports to close
the SCC trap; (B) `src/api/` discovery layer for canonical public types +
constants; (C) flat subpath rename for the v0.9.x nested composables
subpaths + new `/carousel` subpath; (D) self-contained dts verified for
every public subpath.

Cross-repo verification (canonical L.W1 hard gate (f)): speedtest re-link
`98f88325` lands 15 import-site migrations. speedtest `dist/index.html`
modulepreload directives: 0 (canonical SCC-trap closure; was 1 at K close).
Speedtest entry-chunk gz: 171.5 KB (down from speedtest X close 204 KB
pre-Phase-1 baseline; -32.5 KB drop exceeds the ≥ 15 KB W1 hard-gate (f)
target). Glass-ui `dist/glass-ui.js` gz: 22.4 KB (was 33.6 KB at K close;
-11.2 KB; 66.6% bundle-budget headroom).

See `MIGRATION.md` for the consumer-facing migration path.

### BREAKING — Lane A (root-barrel curation; vueuse-bearing SCC trap closure)

Root barrel re-exports stripped — consumers must import from explicit subpaths:

-   **`Input`, `Textarea`, all `Combobox*` family** — moved off root barrel; use
    `@mkbabb/glass-ui/forms`. Vueuse-bearing form primitives that pulled the
    vueuse runtime into the entry chunk via the SCC walk.
-   **`Carousel`, `CarouselContent`, `CarouselDots`, `CarouselItem`,
    `CarouselNext`, `CarouselPager`, `CarouselPrevious`, `GlassCarouselPager`,
    `useCarousel`, `CarouselApi`** — moved off root barrel; use
    `@mkbabb/glass-ui/carousel` (NEW v1.0 subpath; see Lane C below).
-   **`useGlobalDark`** — moved off root barrel; use `@mkbabb/glass-ui/dark`
    (NEW v1.0 flat subpath; see Lane C below).
-   **`useKeyboardShortcuts`, `registerShortcut`, `useRegisteredShortcuts`,
    `formatCombo`, `formatComboParts`, `isMac`, `ShortcutOptions`,
    `RegisteredShortcut`, `ShortcutCombo`, `ShortcutEventType`** — moved off
    root barrel; use `@mkbabb/glass-ui/keyboard` (NEW v1.0 flat subpath).

The root barrel curation replaces the single `export * from "./components/ui"`
wildcard with 40 explicit per-package re-exports, omitting the 4 vueuse-bearing
packages (`input/`, `textarea/`, `combobox/`, `carousel/`). The result: the
root barrel is vueuse-free at every transitive import. `grep '@vueuse'
dist/glass-ui.js` returns empty post-fix.

Cherry-pick rationale for the 7 `custom/` packages still on the root barrel
(`instrument-chassis`, `glyph-face`, `dock-group`, `disco-glyph`,
`hover-popover`, `configurator`, `scrolling-text`) documented inline in
`src/index.ts` header (L.W2 Lane B annotation).

### ADDED — Lane B (`src/api/` discovery layer)

-   **`@mkbabb/glass-ui/api`** (NEW subpath) — single-file aggregator
    re-exporting 32 canonical public symbols (24 types + 4 constants/runtime
    values; the original entry said `8` — corrected at P.W0 Lane C) from
    canonical homes across 5 domain groupings: Aurora (12 types
    -   3 constants), Configurator (4 types), Metaballs (1 type + 1 constant),
        Surface enums (CardTier, InstrumentChassisPhase, ToastVariant), CVA
        variants (8 types across Alert/Avatar/Badge/Button/Sheet/Slider/Toggle +
        ToggleChip). `dist/api.js` 220 B (runtime constants; types erase);
        `dist/api.d.ts` 12,513 B / 32 export declarations / zero broken
        `'../src/...'` refs.

### BREAKING — Lane C (subpath flatten)

-   **`@mkbabb/glass-ui/composables/dark` REMOVED** — use
    `@mkbabb/glass-ui/dark`. The nested form was a v0.9.x transitional
    shape introduced at the W0 Lane III dts-publication-gap fix; v1.0
    flattens it to match every other public subpath (`/forms`, `/dock`,
    `/configurator`, ...). Per L invariant 4, no legacy alias is shipped.
-   **`@mkbabb/glass-ui/composables/keyboard` REMOVED** — use
    `@mkbabb/glass-ui/keyboard`. Same rationale.
-   **`dist/dark-subpath.{js,d.ts}` + `dist/keyboard-subpath.{js,d.ts}`
    artefacts retire** — the v0.9.4 transitional dist filenames are
    replaced by canonical `dist/dark.{js,d.ts}` + `dist/keyboard.{js,d.ts}`.

### ADDED — Lane C (carousel subpath)

-   **`@mkbabb/glass-ui/carousel`** subpath barrel at `src/carousel.ts`.
    Re-exports `useCarousel` (the embla-carousel-vue + `createInjectionState`
    composable that powers `<Carousel>` and the `Carousel*` family) plus the
    `CarouselApi` type. `useCarousel` imports `createInjectionState` from
    `@vueuse/core`, so isolating it on its own subpath keeps it off the
    consumer's root-barrel tree-shake walk — the same SCC-trap mechanism
    that motivates the `/dark` + `/keyboard` carve.

<!-- Lane A appends its W3 composable wire-or-retire section here. -->

### BREAKING — W3 retirements (Lane A — composables)

L.W3 Lane A — second-consumer fidelity audit per L invariant 8
(substrate-without-consumer binary at v1.0 freeze). Six composables in
scope; three WIRED via cross-repo speedtest consumption; three retired.

-   **`useOffsetPagination` REMOVED** — 0 production consumers (no src/
    site; no speedtest consumer). Demo-only at v0.9.x. Consumers roll their
    own offset pagination with `ref()` + a `fetchFn`-driven loader (the
    retired implementation was 60 LOC; copy from v0.9.3 source if needed).
-   **`useVirtualSectionWindow` REMOVED** — 0 production consumers.
    Consumers use `@tanstack/vue-virtual` or a hand-rolled
    IntersectionObserver windower.
-   **`useWindowedStore` REMOVED** — 0 production consumers. A sliding-
    window resident store is a `ref<T[]>` plus an eviction policy.
-   **`virtualSectionLayout` helpers REMOVED** — `buildSectionLayout`,
    `findSectionOffset`, `resolveActiveSection`, `resolveSectionWindow` and
    the associated `FlatSection` / `SectionLayout` / `SectionWindowRange` /
    `ForcedSectionWindowRange` types. Pure-function support substrate for
    `useVirtualSectionWindow`; retires with its parent.
-   **`@mkbabb/glass-ui/pagination` subpath REMOVED** — entry deleted from
    `package.json` exports + typesVersions and from `vite.library.ts`
    libraryEntries.
-   **`@mkbabb/glass-ui/virtual` subpath REMOVED** — entry deleted (housed
    the three virtual composables).

### KEPT — W3 Lane A (cross-repo wired)

-   **`useRAFLoop` retained** — speedtest's `useMeterRenderer.ts` consumes
    it for the canvas render loop (`@mkbabb/glass-ui` root barrel). Plus
    demo + test coverage. ≥ 2 consumers; no migration required.
-   **`useIntersectionPause` retained** — speedtest's `useAuroraPolicy.ts`
    composes it with reduced-motion gating for the aurora background. Plus
    demo + test coverage.
-   **`useDarkModeSync` retained** — speedtest's `SpeedtestMeter.vue` plus
    `dashboard/composables/useEChartsTheme.ts` consume it for canvas /
    ECharts theme re-init after dark-mode toggles. Plus demo coverage.

### BREAKING — W3 retirements (Lane B — primitives)

L.W3 Lane B — second-consumer fidelity audit per L invariant 8
(substrate-without-consumer binary at v1.0 freeze). All four primitives
in scope (`<DiscoGlyph>`, `<DockGroup>`, `<InstrumentChassis>`,
`<DockShowcaseFrame>`) reached the wave at exactly 1 consumer (the
self-named primitive demo). The disposition matrix:

-   **`<DockShowcaseFrame>` REMOVED** — the demo-private dock-context
    showcase chassis (V.W4) had zero consumers besides its own definition
    file at HEAD; `rg "DockShowcaseFrame" demo/` returned only
    `demo/stories/DockShowcaseFrame.vue` itself. Per Rε A3 verdict, the
    file is retired. Dock stories at HEAD compose raw chassis recipes or
    the canonical `<ShowcaseFrame>` directly; non-dock contexts already
    use `<ShowcaseFrame>` exclusively. The component was never on the
    library public surface (demo-private), so no `src/` source / barrel
    / package.json export changes are required.

### ADDED — Lane B (primitive second-consumer wiring)

-   **`<DiscoGlyph>` 2nd consumer** wired into
    `demo/stories/foundations/chart-chassis-palette.vue`. The chart-palette
    ladder now sits alongside live `<DiscoGlyph>` swatches — each chart
    token (`--chart-{ping,download,upload,jitter}`) drives the 8-stop
    facet gradient. Consumers verify the chart palette reads at glyph
    scale in one place.
-   **`<DockGroup>` 2nd consumer** wired into
    `demo/stories/compositions/dashboard.vue` as the dashboard's KPI
    pill-row shelf. Composes `<MetricBadge>` cells under a comfortable
    density rung — the canonical chassis-strip pattern DockGroup was
    designed for, now exercised in a non-primitive composition site.
-   **`<InstrumentChassis>` 2nd consumer** wired into
    `demo/stories/foundations/chart-chassis-palette.vue` as a live
    mini-chassis under the chassis-tier-tokens token ladder. The four
    chassis tokens (`--glass-bg-dock`, `--glass-bg-chassis`, the
    curvature overlay, the specular) now read in composition immediately
    below the swatch row. The compositions/instrument-chassis.vue page
    remains the dial-state interactive consumer.

### Production demo build — formal retire (L.W5 Lane B Option B)

K cross-tranche-debt deferred to L: "Production demo build — Lighthouse
audit surfaced `npm run build` is library-mode; no `vite.demo.config.ts`
for a static demo build. Defer to L (decide: ship static demo deploy
target OR formally retire demo as a deploy target)."

**Disposition at L.W5 Lane B**: Option B — formally retire the demo
storybook as a deploy target. The demo is dev-mode-only; Lighthouse
audits run against the dev server with the documented dev-mode caveat;
consumer-deploy concerns (CloudFlare Pages, Vercel, GitHub Pages,
cache-TTL) live in consumer repos. Speedtest's demo build chain is the
canonical reference for consumers that need a static deploy target.

No new build script, no `vite.demo.config.ts`, no `dist-demo/` output.
`npm run build` remains library-mode only. Documented in MIGRATION.md
§"Production demo build" for consumer awareness.

### L.W2 — Composables restructure (Lane A)

L.W2 Lane A restructures `src/composables/` into eight coherent sub-trees per
Rε §B.1.3 + §B.2.7. The pre-L flat top-level files are absorbed into the
matching domain sub-trees; the legacy `useGlobalDark.ts` + `useKeyboardShortcuts.ts`
shims retire alongside their pre-W0 impl files.

-   **NEW sub-tree** `src/composables/reactive/` — `useInterval`, `useTimer`.
-   **NEW sub-tree** `src/composables/dom/` — `useResizeObserver`, `useTouchGate`, `useTokenColor`.
-   **PROMOTED** `src/composables/dark/` — `useGlobalDark` (sub-tree with `index.ts` barrel; flat
    `/dark` subpath continues to re-export through it).
-   **PROMOTED** `src/composables/keyboard/` — keyboard-shortcuts registry (sub-tree with
    `index.ts` barrel; flat `/keyboard` subpath continues to re-export through it).
-   **ABSORBED** `useStagger.ts` → `src/composables/motion/useStagger.ts` (alongside
    `useStaggerReveal` which already lived there).
-   **DEMOTED** `useStoryDemo.ts` → `demo/composables/useStoryDemo.ts` (demo-private;
    no longer on library public surface per Rε §B.2.8).
-   11 file moves; 24 importer-graph edits (4 src/, 13 demo/, 8 tests, 3 barrels).

### L.W2 — Cohesion + import-shape annotations (Lane B)

L.W2 Lane B documents the cherry-pick rationale + cascade-order rules in source.
Pure documentation; zero runtime delta.

-   `src/index.ts` header comment block — extends the L.W1 curated-surface intro to
    enumerate (a) the three-layer import shape (root barrel · per-package subpaths · `/api`
    discovery layer) and (b) the acceptance bar for root-barrel inclusion (vueuse-free
    -   small primitive + ui/-composability) + names the 23 excluded custom packages.
-   `src/styles/index.css` cascade-order block — 40-line per-layer rationale block
    documenting all 16 CSS imports + their dependencies. Cascade unchanged.

### W4 — Mobile-viewport finishing

L.W4 closes K residual R1 (StoryPager inner-tab overflow at 375). The inner-tab
fix landed at K W5 commit `12abb09` (already at HEAD); the actual R1-shaped offender
was the K W8 π-1 finding — an audacious DockGroup `size="lg"` MetricBadge chip
overflowing the 375 viewport by 24 px at `/primitives/dock-group`.

-   **Fix**: `demo/stories/primitives/dock-group.vue` wraps the audacious DockGroup in
    a `<div class="dock-group-audacious-scroll">` with scoped `overflow-x: auto;
scrollbar-width: none`. Mirrors the StoryPager idiom. DockGroup substrate untouched
    (its inline-flex sizing is correct for chassis-strip consumers like speedtest's
    `MetricStrip`; the audacious row is intended for wider contexts).
-   **Post-fix probe at 375×667**: `body.scrollWidth = 375 = viewport`. Multi-viewport
    sweep across 9 surfaces × 3 viewports = 27 cells; 26 PASS + 1 pre-documented
    K-residual (Aurora -inset-6 decorative bloom +8 px at 375; K W8 π-2 cosmetic
    non-blocker; carries forward in K residuals ledger, not a new W8 ι entry).

### W6 — Lighthouse cohort completion

L.W6 re-verifies the K-absorbed Lighthouse cohort and dispositions the 4 P2
carry-forwards from K.

-   **K-absorbed fixes re-verified clean at HEAD post-L-W1**: viz-basis dark-mode
    contrast (`/primitives/buttons` A11y 100), preset chip aria-label (`/aurora`),
    dropdown aria-label (`/navigation/dock`), Skeleton compositor + Fraunces async +
    Computer Modern `font-display: swap`. Net A11y delta: `/primitives/buttons`
    94 → 100. SEO held at 91. 0 L W1 regressions.
-   **P2-2 `robots.txt`** — Option B: deferred to W5 Lane B (atomic with the
    production-demo-build binary disposition; W5 Lane B chose Option B —
    formally retire demo as deploy target — so robots.txt is retire-as-not-applicable).
-   **P2-3 `uses-passive-event-listeners`** — RETIRE-AS-NOT-OUR-SCOPE. Source is
    `@vue/runtime-dom` (Vue framework upstream). Carries forward to L FINAL.md
    ledger as upstream-Vue-debt.
-   **P2-4 `uses-long-cache-ttl`** — RETIRE-AS-NOT-OUR-SCOPE. Production hosting
    layer concern; consumers wire prod cache headers via their deploy target.
    Carries forward to L FINAL.md ledger as consumer-deploy concern.
-   **OPEN — F-ε-3 Configurator recursion** at `/motion/metaballs` reproduced under
    Lighthouse Headless Chrome; K W8 had dispositioned as "false-positive" but
    L W6 Lighthouse re-run reproduces. Routed to L W7 (touches Configurator with
    `cloneMode: 'per-preset'` extension) OR L W8 ι integrity-sweep as M-tranche
    carry-forward.

### L.W7 — Substrate cohesion (keyframes lift + aurora chrome Option-A unification)

#### Lane A — Keyframes lift to canonical animations.css

-   3 inline keyframes lifted from component `<style scoped>` blocks to
    `src/styles/animations.css`: `pulse-dot-bounce`, `pulse-ring-spin`,
    `typewriter-blink` (renamed from `tw-cursor-blink`; kebab-case canonical).
-   `Pulse.vue` -7 lines; `TypewriterText.vue` -11 lines.
-   `ScrollingText.vue`'s `scrolling-text-pan` remains inline (out of Lane A
    bounds; documented exception).

#### Lane B — Aurora chrome Option-A unification (closes K cross-tranche-debt)

-   **`useConfiguratorState<T>` API gains `cloneMode?: 'commit-on-write' |
'per-preset'` option** (default `'commit-on-write'` — metaballs preserved).
    `per-preset` semantics: each preset slot holds an independent live clone
    seeded from baseline; `selectPreset` snapshots the outgoing slot via
    `toRaw` + clone then loads incoming slot into reactive `config`;
    `resetCurrent` re-clones from preset definition.
-   **`useConfiguratorState<T>` API gains `cyclePreset(direction?: 1 | -1)`**
    for keyboard handlers.
-   **Real bug fix surfaced during lane**: `defaultClone` hardened with `toRaw`
    to unwrap Vue reactive proxies before `structuredClone` (which throws
    `DataCloneError` on a Proxy).
-   **`ConfiguratorCloneMode` type exported** from configurator barrel.
-   **`useAuroraStudio` REMOVED** (Option I disposition). Aurora chrome
    (`demo/stories/aurora.vue`) now consumes `useConfiguratorState<AuroraConfig>`
    with `cloneMode: 'per-preset'`. The previously demo-private
    `useAuroraStudio.ts` parallel-chrome implementation retires.
-   Configurator family second-consumer maturity: ACHIEVED. 3 consumers at HEAD
    (metaballs commit-on-write; aurora per-preset; primitives/configurator demo
    catalog). K cross-tranche-debt for configurator-family fidelity CLOSED.
-   F-ε-3 (Configurator recursion warning at `/motion/metaballs`): Playwright
    probe post-Lane-B clean (zero "Maximum recursive updates exceeded" errors).
    Lighthouse re-reproduction still surfaces under specific load timing —
    routed to M-tranche for further investigation. Not a v1.0 release blocker
    (Best-practices Lighthouse score 96; non-blocking advisory).

### L.W5 — Doc cohort + K residual absorption (Lane A)

L.W5 Lane A closes the v1.0 doc cohort + absorbs K residuals R3 + R4.

-   **CLAUDE.md / README.md / DESIGN.md aligned with v1.0 HEAD** — composables tree
    reflects the L.W2 8-sub-tree restructure; Subpath surface section enumerates the
    flat v1.0 surface (38 flat subpaths + `/styles` + `/api`); custom-package
    cherry-pick rationale, naming-pair disambiguation (`dock` vs `dock-group`;
    `glass-carousel` vs `carousel`), and CSS cascade order all documented.
-   **K R3 absorbed** — wave-spec status lines bumped from "open / pending /
    planned" to "CLOSED `<commit>`" across `docs/tranches/K/waves/W*.md` (matching
    K PROGRESS.md commit hashes) and the closed `docs/tranches/L/waves/W{0..6}.md`.
-   **K R4 absorbed (Option A — define new rungs)** — new `--surface-tint-{35,40,70}`
    rungs in `src/styles/tokens.css` + `src/styles/theme.css` Tailwind bridge.
    4 P1 sites migrated to canonical tokens: `Slider.vue:163` (slider thumb border),
    `GlassTimeline.vue:172` (timeline thumb hover background),
    `UnderlineTabs.vue:110` (tab hover color), `glass.css:220` (input-pill
    placeholder). Canonical token vocabulary now covers every literal
    `color-mix(in srgb, var(--foreground) N%, transparent)` site at HEAD.
-   **MIGRATION.md** — Lane B authors the canonical v0.9.x → v1.0 migration path.
    Cited from CHANGELOG v1.0 header.

## v0.9.4 — 2026-05-11 — subpath dts publication gap (K.WS regression patch)

L.W0 Lane III patch — fixes a typing-publication gap surfaced by the K.WS
additive subpath split (v0.9.3). At v0.9.3, consumer `vue-tsc` could not
resolve `@mkbabb/glass-ui/composables/dark` or
`@mkbabb/glass-ui/composables/keyboard` because the published
`dist/composables/{dark,keyboard}.d.ts` files emitted a broken
`export * from '../src/composables/<name>'` re-export — and glass-ui does
not ship `dist/src/`, so the path resolved to nothing. Consumers got
`TS2305: Module has no exported member`.

### FIXED

-   **Subpath dts publication gap** — `vite-plugin-dts` `rollupTypes: true`
    has a pathing bug for nested entry-keys (containing `/`): the
    synthetic-stub-then-rollup flow writes a broken `'../src/...'` re-export
    at `dist/<key>.d.ts` and the rolled-up self-contained dts at
    `dist/<basename>.d.ts`. Cohesion fix: rebound the two nested entry-keys
    (`composables/dark`, `composables/keyboard`) to flat dist names
    (`dark-subpath`, `keyboard-subpath`) in `vite.library.ts`. The
    consumer-facing subpaths `@mkbabb/glass-ui/composables/{dark,keyboard}`
    are preserved verbatim via `package.json` `exports` + `typesVersions`
    pointing to the flat dist outputs.
    Source implementations were also lifted into the subpath barrels
    (`src/composables/{dark,keyboard}.ts`) — the legacy
    `src/composables/{useGlobalDark,useKeyboardShortcuts}.ts` files become
    one-line re-export shims that keep all internal `./useGlobalDark` and
    `./useKeyboardShortcuts` imports compiling without churn.
    (L.W1 will flatten the consumer-facing subpath names to
    `./dark` / `./keyboard` as the final breaking gestalt.)

### ADDED

-   **`scripts/release.sh` subpath-probe block** — runs a `node -e
"import('@mkbabb/glass-ui/<sp>')"` resolve check for every published
    subpath after `npm run build` and before `git tag`. Aborts the release
    if any subpath fails to resolve. Closes the silent-miss class that
    produced the K.WS publication gap.

## v0.9.3 — 2026-05-09 — vueuse SCC trap (Phase 1: additive subpath split)

K.W-S patch — additive subpath carve for the vueuse-bearing surface of
glass-ui. Closes the upstream half of the speedtest W3.b.1 vueuse
manualChunk deferral; the trap-breaking fix lands in Phase 2 (root-barrel
removal, breaking, scheduled for v1.0).

### ADDED

-   **`@mkbabb/glass-ui/forms`** subpath barrel at `src/forms.ts`. Re-exports
    `Input`, `Textarea`, the full `Combobox*` family (Combobox, ComboboxAnchor,
    ComboboxCancel, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem,
    ComboboxItemIndicator, ComboboxList, ComboboxSeparator, ComboboxTrigger,
    ComboboxViewport). These are the form primitives that import `useVModel` /
    `reactiveOmit` from `@vueuse/core` and so propagate the vueuse → Vue
    runtime SCC into any consumer that reaches them through the root barrel.
-   **`@mkbabb/glass-ui/composables/dark`** subpath barrel at
    `src/composables/dark.ts`. Re-exports `useGlobalDark` (`createGlobalState`
    -   `useDark` + `useToggle` consumer).
-   **`@mkbabb/glass-ui/composables/keyboard`** subpath barrel at
    `src/composables/keyboard.ts`. Re-exports the keyboard-shortcuts registry
    surface (`registerShortcut`, `useRegisteredShortcuts`, `formatCombo`,
    `formatComboParts`, `isMac`, type aliases).

### WHY

The speedtest W3.b.1 disposition surfaced a Strongly-Connected-Components
(SCC) trap in Rollup: when a consumer applies a `"vueuse": ["@vueuse/core",
"@vueuse/shared"]` `manualChunks` rule and ALSO depends on Vue elsewhere
(e.g. App.vue, router), Rollup hoists `@vue/shared` + `@vue/reactivity` +
`@vue/runtime-core` into the vueuse leaf to satisfy both consumers. The
entry chunk then imports from vueuse to access Vue, and Vite emits a
`<link rel="modulepreload">` to satisfy the eager dependency — the same
mechanism V.W1.T7 retired for vue-echarts. Net: the consumer's eager
critical path _grows_ despite the manualChunk's intent.

The architecturally-correct fix is to keep vueuse-bearing surfaces off
the consumer's tree-shake walk unless they explicitly reach for them.
Phase 1 ADDS the subpath barrels without REMOVING the root-barrel
re-exports — that's the additive prerequisite that lets Phase 2 (the
breaking removal at v1.0) land without surprising consumers.

### MIGRATION

Root-barrel imports keep working at v0.9.3:

```ts
// Still resolves at v0.9.3 (Phase 1 keeps backward compat)
import {
    Input,
    Textarea,
    Combobox,
    useGlobalDark,
    registerShortcut,
} from "@mkbabb/glass-ui";
```

Consumers that want to apply a vueuse manualChunk should migrate to the
subpath shape ahead of v1.0:

```ts
// v0.9.3 recommended shape (and v1.0 required shape)
import { Input, Textarea, Combobox } from "@mkbabb/glass-ui/forms";
import { useGlobalDark } from "@mkbabb/glass-ui/composables/dark";
import { registerShortcut } from "@mkbabb/glass-ui/composables/keyboard";
```

### KNOWN LIMITATION

Phase 1 alone does NOT close the SCC trap. The K.W-S evidence transcript
(`docs/tranches/K/audit/W-S-bundle-evidence.md`) confirms that with v0.9.3
linked in the speedtest consumer and a `"vueuse": ["@vueuse/core",
"@vueuse/shared"]` manualChunk applied, the entry chunk drops 30.78 KB gz
but a new 33.58 KB gz vueuse leaf appears with `@vue/shared` +
`@vue/reactivity` + `@vue/runtime-core` hoisted in, dragging the modulepreload
directive back into `dist/index.html`. Net eager-path: regression of ~2 KB.

The trap-breaking fix completes at Phase 2: REMOVE the vueuse-bearing
re-exports from `src/index.ts` (and `src/components/ui/index.ts` for the
form primitives + carousel internals). That's a breaking change scheduled
for v1.0 / L tranche.

### CHORE

-   `package.json`: version bump 0.9.2 → 0.9.3; `exports["./forms"]`,
    `exports["./composables/dark"]`, `exports["./composables/keyboard"]`
    added; matching `typesVersions` entries.
-   `vite.library.ts`: `libraryEntries` extended with the three new entry
    points.

## v0.9.2 — 2026-05-08

W.W3.b.2 patch — two library-internal fixes that unblock the speedtest
W3 perf push: a browser-safety repair on the root barrel and an A5 §3
Split 6 swap of `tailwind-merge` for a hand-rolled deduplicator.

### FIX

-   **Root barrel no longer re-exports `./freshness`** (the build-blocker).
    `src/freshness.ts` imports `node:fs` / `node:path` / `node:url`; Vite's
    browser bundler externalises these as `__vite-browser-external` and
    fails when a consumer's worker pulls anything off `@mkbabb/glass-ui`'s
    root export. The speedtest worker at `src/utils/speedtest/index.ts:1`
    was hitting this path: the symptom was
    `"existsSync" is not exported by "__vite-browser-external"` during
    `npm run build`. The fix removes line 19's `export * from "./freshness"`
    from `src/index.ts` and leaves the helper reachable at the subpath
    `@mkbabb/glass-ui/freshness` (`exports["./freshness"]` was minted in
    v0.9.1). The library-external list in `vite.library.ts` keeps the
    Node-builtin externals so the subpath still bundles correctly.

### PERF

-   **`cn()` swaps `tailwind-merge` for `clsx` + a hand-rolled deduplicator**
    per A5 §3 Split 6 and `feedback_library_gaps.md`. `tailwind-merge`
    ships ~22 KB gzipped of full Tailwind config tables to resolve every
    conflict pair across the framework; glass-ui exercises a small,
    enumerable subset. The replacement walks the joined class string
    left-to-right, computes each token's bucket via a ~30-rule regex
    table (font-size, font-weight, padding axes, margin axes, gap, sizing,
    bg-color, text-color, border-color, border-width, ring, rounded,
    display, position, overflow, flex, items, justify, opacity, z-index,
    cursor, shadow), and keeps the last-write per `(prefix-scope|bucket)`
    pair. Variant prefixes (`hover:`, `md:`, `dark:`) scope the bucket so
    `text-sm md:text-lg` keeps both tokens. Estimated consumer-side delta:
    −10 to −18 KB gzipped on the speedtest entry chunk after re-link
    (A5 §3 Split 6).

### TEST

-   **18 new `cn.test.ts` cases** (5 variadic + clsx normalisation,
    13 conflict-pair last-wins) at `src/utils/__tests__/cn.test.ts`.
    Suite total moves from 322/322 (W2 close) to 340/340.

### CHORE

-   `package.json`: `tailwind-merge` removed from `peerDependencies` +
    `devDependencies`; `clsx` retained.
-   `vite.library.ts`: `tailwind-merge` removed from `libraryExternal`.

## v0.9.1 — 2026-05-08

W.W2 patch — ScrollingText lift + freshness-gate substrate + Section
storybook + opportunistic StorySection migration sweep. Six glass-ui
commits + two cross-repo commits (keyframes.js + value.js) close the
post-V drift surfaced by audit A3.

### NEW

-   **`<ScrollingText>` overflow-marquee primitive** lifted from the
    speedtest consumer per A3 §3.1. Subpath: `@mkbabb/glass-ui/scrolling-text`.
    Mirrors the typewriter / pulse / status-dot custom-composite shape.
    Test coverage: 3 vitest cases against the `data-overflows` boolean
    threshold (delta > 1 px).
-   **`<Section>` storybook entry** at `demo/stories/primitives/section.vue`
    closes the V.W3.T7 unification primitive's missing demo (A3 §5.1).
    Exercises tone (heading · title · subheading · label) × gap (tight ·
    regular · loose) plus the custom header slot.
-   **`<ScrollingText>` storybook entry** at `demo/stories/data/scrolling-text.vue`
    shows the overflow threshold across narrow / mid / wide hosts using
    long IPv6 + org-name samples.

### INFRASTRUCTURE

-   **`scripts/freshness-gate.mjs` + `prebuild` hook** close the V.W8
    stale-dist drift class per A3 §4.3 / V.FINAL.md:104-106. Strict-mode
    invocation (CI / hard-gate) exits 1 when newest src mtime exceeds
    `dist/glass-ui.js` or `dist/index.d.ts`. `--pre` permissive mode warns
    and exits 0 so the upcoming `vite build` can rebuild without the gate
    blocking it.
-   **`prepare: test -f dist/glass-ui.js || npm run build`** lifecycle hook
    (npm-canonical build-on-install path).
-   **`assertDistFresh()` helper** exported from `@mkbabb/glass-ui/freshness`
    for downstream `vite.config.ts` consumer wiring (W3 wires speedtest;
    W2 ships the helper alone). 1 vitest sanity case in
    `scripts/__tests__/freshness-gate.test.ts`.
-   **`@types/node` + tsconfig `types: ["vite/client", "node"]`** added so
    the freshness module typechecks. `node:fs` / `node:path` / `node:url`
    added to vite's `libraryExternal` list (Node-only consumer helper —
    must not be bundled into the browser ESM output).
-   **Cross-repo prebuild gate** mirrors land at `keyframes.js@<HEAD>`
    (branch `w.w2.1-keyframes-prebuild`, scripts/freshness-gate.mjs +
    `prebuild` script — `prepare` already present) and `value.js@<HEAD>`
    (branch `w.w2.1-value-js-prebuild`, scripts/freshness-gate.mjs +
    `prebuild` + `prepare`). Per A3 §4.4 same-bug-class. Version bumps +
    publish ceremonies are owned by W5.T1 (value.js) / W5.T2 (keyframes.js).

### MIGRATIONS

-   **StorySection sweep** — opportunistic mechanical migration of 16
    `<section class="flex flex-col gap-3"><p class="section-label">…</p>`
    pairs onto `<StorySection :label="…">` across 5 stories:
    `feedback/progress.vue` (4 sites), `feedback/skeleton.vue` (3),
    `primitives/pulse.vue` (4), `primitives/status-dot.vue` (2),
    `primitives/separator.vue` (4 top-level; nested label-paragraphs
    inside the 4th section's sub-divs left as-is — those are inner-row
    labels, not section heads). Bound by W2.md §Format budget; further
    sites roll forward to the next opportunistic touch.

### CONSUMER MIGRATION (speedtest)

-   `src/components/AppSettingsButton.vue:81` rewrites
    `import ScrollingText from "@src/components/ScrollingText.vue"` →
    `import { ScrollingText } from "@mkbabb/glass-ui"` (named import —
    ScrollingText now ships from the root barrel + `/scrolling-text`
    subpath). Deletes `src/components/ScrollingText.vue` (115 LOC).
    Five template-level call-sites unchanged.

## v0.9.0 — 2026-05-08

The V-tranche bundled release — V.W2 foundation polish + V.W3 structural
unions + V.W4 storybook + composables expansion. Consolidates twenty-plus
load-bearing patches surfaced by the 14-agent W0 audit cohort and the
R-tranche refining synthesis.

### Foundation polish (V.W2)

-   **Icon-size tokens minted** — `--icon-2xl: 2rem`, `--icon-3xl: 2.5rem`,
    `--icon-hero: 3.5rem` complete the icon-size rung set; `theme.css`
    bridges the new tokens through `@theme` so consumers compose
    `size-icon-2xl`, `size-icon-3xl`, `size-icon-hero` Tailwind utilities.
-   **`--z-behind: -10`** — Aurora background-tier z-index for elements
    that intentionally render below the document flow.
-   **Notification + Slider canonical glass-blur** — both primitives adopt
    the canonical per-tier glass-blur tokens.
-   **Notification + Toast canonical tier shadows** — retire literal
    `shadow-lg` overrides in favour of the canonical tier-shadow tokens.
-   **Card + Label titles** → typography ladder (admin-label / display-N).
-   **Avatar / Badge / Button / Toggle radius sweep** — remaining raw
    radius literals migrate onto the `--radius-*` token rungs.
-   **Resource hints + .browserslistrc floor** — `<link rel="preconnect">`
    for `api.fontshare.com` lands in the demo shell; `.browserslistrc`
    declares the canonical baseline.
-   **`.gold-shimmer` PRM bracket** — wraps the slide animation in a
    `prefers-reduced-motion: no-preference` bracket per R1 §3 + R4 §5.1.

### Structural unions (V.W3)

-   **`<ModalOverlay>` collapses 3 scrim declarations onto a shared SFC** —
    AlertDialogOverlay + DialogOverlay + SheetOverlay compose the new
    primitive reading `--overlay-scrim` (with `tier='strong'` for the
    destructive variant).
-   **`menuItemVariants` CVA collapses 9 primitives** — DropdownMenuItem,
    ContextMenuItem, SelectItem, ComboboxItem, CommandItem and their
    Sub variants share a single CVA recipe with `data-[disabled]`,
    `data-[highlighted]`, and `data-[state=checked]` branches.
-   **`.popover-content` utility** — collapses 2 W1-survivor popover hosts
    onto a single shared utility.
-   **`<LabeledField>` parent SFC + `.labeled-field-label` utility** —
    the four labeled-field wrappers (Input / Select / Slider / Switch)
    now compose a single parent that owns the IconTooltip + label
    layer; the four wrappers stay as 3-line forwarders for back-compat.
-   **`<Section>` sectioning primitive over the typography ladder** —
    semantic sectioning host that paints the canonical
    `text-display-N`/`text-title`/`text-prose` typography pairings.
-   **Active-state vocabulary canon** — BouncyToggle + UnderlineTabs adopt
    `aria-pressed` / `data-active` per R4 §2.4 reconcile.
-   **Density-rail unification** — GlassDock + DockGroup + MetricPill
    unify on `data-density` attribute + a CVA-driven density token set
    (StackedIconGroup intentionally excluded per B5 §2.1 — size-axis only).
-   **Popover-animation grammar** — `popover-animate` + `slide-in-from-side`
    standardised on `@utility`; HoverPopover + the floating-panel host
    unify on the canon.
-   **Surface-tint tier aliases** — `--surface-tint-quiet/floating/modal`
    bridge the 9-rung numeric scale into named tiers consumed by
    component-level styles.

### Storybook + composables expansion (V.W4)

-   **5 chassis primitives** — `<StorySection>`, `<ShowcaseFrame>`,
    `<DockShowcaseFrame>`, `<TokenLadder>`, `<ToneSwatch>` collapse the
    ~233-site demo-host duplication. `<ShowcaseFrame>` carries a 5-rung
    `pad` knob (xs=p-3 / sm=p-4 / md=p-5 / lg=p-6 / xl=p-10) including
    the p-4 most-frequent close-variant.
-   **`useStoryDemo` composable** — canonical play / reset / status
    harness for storybook demos. Mirrors `useStagger`'s timer-set
    discipline: cleanup callbacks registered inside the play handler
    fire on `reset()` AND `onScopeDispose`. Async-aware. Generic over
    the live-state shape.
-   **9 missing primitive entries** — configurator, controls/DarkModeToggle,
    expandable-container, icon-tooltip, labeled-field, paper-backdrop,
    stacked-icons, toggle-chip, glass-panel.
-   **Toaster.vue story** — the `ui/toast/Toaster.vue` drop-in primitive
    that consumers (the speedtest, the demo itself) compose at the layout
    root. Per B4 §3.3 — A4 missed `ui/`-orphan primitives.
-   **Badge `success | warning | info` variants demo** — the v0.8.6 CVA
    branches gain a dedicated `semantic tones` row in the badge story.
-   **23 composable storybook entries** — useGlobalDark (with singleton
    invariant demo per B4 §3.5), useKeyboardShortcuts (registerShortcut
    -   useRegisteredShortcuts pair), useResizeObserver, useGlassRenderer,
        useAnimatedNumber, useDarkModeSync, useIntersectionPause, useRAFLoop,
        useScrollProgress, useSpringOrchestrator, useStaggerReveal,
        useOffsetPagination, useVirtualSectionWindow, useWindowedStore,
        useSortable, useScrollTracker, useSidebarFollow, useSidebarState,
        useTreeIndex, useTouchGate, useTimer, useInterval, useInfiniteScroll,
        plus the new useStoryDemo entry. Per R4 §4.3 — all 23 are publicly
        exported (no internal-only composables in the cohort).
-   **3 token-tour foundation pages** — Surface Tints (9-rung tint scale +
    V.W3 tier aliases), Overlays & Scrims (three scrim weights + motion
    -   lift offsets), Chart & Chassis Palette (chart aliases + chassis-tier
        opacities + specular tokens; resolves the pre-V `--viz-topology` /
        `--viz-recursion` non-existent token references).
-   **Toast story tone migration** — retires raw `bg-emerald-*` /
    `bg-amber-*` / `bg-red-*` Tailwind ladders for the canonical
    `--success` / `--warning` / `--destructive` token plates.
-   **Storybook smoke gate** — `tests/stories.smoke.spec.ts` asserts every
    manifest entry resolves to a valid component (no MissingStory
    placeholder), catching manifest-vs-file drift in the existing test
    suite.

### Test surface

-   24 test files / 311 tests pass (was 22 / 301 at v0.8.6 baseline).
-   New: `useStoryDemo.spec.ts` (6 tests covering cleanup-on-reset,
    cleanup-on-unmount, state-resets-to-initial, sync-status-cycle,
    async-status-cycle, no-op-without-handler).
-   New: `stories.smoke.spec.ts` (4 tests over the manifest).

### Migration notes

-   Consumers of `<DialogOverlay>` / `<SheetOverlay>` / `<AlertDialogOverlay>`
    see no API changes — these primitives now compose the new
    `<ModalOverlay>` internally.
-   `<LabeledInput|Select|Slider|Switch>` consumers see no API changes —
    the four wrappers now forward to the new `<LabeledField>` parent.
-   Demo-side authors should compose the new `<StorySection>` and
    `<ShowcaseFrame>` primitives in new stories; existing stories will
    migrate progressively in a future cleanup pass.

## v0.8.6 — 2026-05-07

The U-tranche W1 cohort — fifteen load-bearing patches surfaced by the
14-agent W0 audit (cohorts A through C). Drives the speedtest progress
overflow fix, retires the last v0.7-vocab custom citizen, and lifts
several primitives onto the canon they advertise.

### Composable repairs

-   **`useAnimatedNumber` — progress mode no longer overshoots backward
    through the rail.** Audit U.W0.A5 §1 isolated the smoking gun at line
    87: `clamp: false` for progress mode let `SmoothProgress.currentValue`
    hold a stale 100 across phase boundaries, then damp 100 → 0 when the
    consumer's target dropped to the next phase's first-tick value. The
    composable now keeps the underlying smoother in `[0, 1]` and scales
    at the consumer-facing boundary, so the smoother's internal clamp is
    the exact mirror of the `[0, 100]` external contract.
-   **`useStagger` — `prefers-reduced-motion` short-circuit.** Per audit
    A5 §"library gaps", the timer cascade ran unconditionally. The
    composable now defaults to honouring `prefers-reduced-motion: reduce`
    with a synchronous flush of every reveal slot. Opt out via
    `respectReducedMotion: false`.

### Primitive repairs

-   **`GlassPanel` — retired-tier migration (v0.7 → v0.8 5-rung ladder).**
    Audit C-b axis 4 #21. The last custom citizen still shipping
    `default | medium | elevated` migrates to
    `wash | quiet | resting | floating | overlay`. Default is now `resting`
    (matches the prior `default → glass-resting` resolution exactly).
    Scoped fallback CSS adopts canonical `--glass-bg-{wash,floating}` and
    `--glass-border-floating` handles instead of raw `color-mix(--card N%, ...)`.
-   **Popover-class `shadow-md` retire (7 components).** Audit C-a §1 +
    §5.2 / U10. PopoverContent, SelectContent, ComboboxList,
    ContextMenu{,Sub}Content, DialogContent (`shadow-xl`), CommandDialog
    (`shadow-lg`) all double-stacked Tailwind shadow utilities atop
    `.glass-floating`, clobbering the canonical `--glass-shadow-floating`.
    The literal shadow drops; the canon paints.
-   **`ContextMenu*Content` — drop opaque `bg-popover` over glass-floating.**
    Audit C-a §2.2 / §gap.10. The opaque `bg-popover` declaration negated
    the `glass-floating` translucent background.
-   **Notification — status-color foreground tokens.** Audit C-a §1.4 /
    §7.2 / §gap.5 (and U11). The four-row variant map now consumes
    `text-{success,warning,info,destructive}-foreground` instead of
    baking `text-white` (which misread against the luminous amber plate
    particularly).
-   **`Button.glass` — canonical `.glass-wash` composition.** Audit C-a
    §2.1. The variant re-implemented `.glass-wash` inline AND mixed tiers
    (bg-wash + border-quiet — self-contradictory). Compresses onto the
    canonical class.
-   **`Sheet` — canonical `.sheet-animate` adoption.** Audit C-a §2.3 /
    §7. The `sheet-animate` utility was authored explicitly for Sheet
    but bypassed via raw `data-[state]:duration-300/-500`.
-   **`Badge` — `success | warning | info` variants.** Audit B-b
    §"glass-ui gaps". The semantic-colour CVA branches now compose the
    canonical `--success / --warning / --info` plates with their
    `--*-foreground` glyph counterparts.
-   **`DarkModeToggle` — focus-visible affordance.** Audit C-b axis 3
    #16. Composes `focus-ring` so keyboard navigation paints
    `--focus-ring-shadow` over the pill geometry.

### Foundation repairs

-   **Typography ladder dedup — `--type-leading-*` / `--type-tracking-*`
    canonical.** Audit C-c §1.1 / Union 2 (and U13). `typography.css`
    declared duplicate `--leading-*` / `--tracking-*` tokens with the
    same numeric values as the canonical `--type-*` rungs. Retires the
    duplicates and migrates every in-file `@utility text-*` consumer to
    the `--type-*` form. theme.css continues to bridge the
    `--leading-*` / `--tracking-*` Tailwind utilities through the canon.
-   **Cartoon-shadow dual-system collapse.** Audit C-c §1.3 / Union 1
    (and U14). The token-driven `--shadow-cartoon-{sm,md,lg}` rungs
    (auto-darking via `--shadow-color`) were silently shadowed at every
    consumer site by the `utilities.css` `.shadow-cartoon-*` class set
    reading raw `--shadow-cartoon-color{,-soft}` literals (pure
    black/white). The utility-class shadows now consume the token rungs;
    the bezel border + translateY stamp geometry stays.
-   **`metric-badge` + `input-bar` adopt the canonical glass tier.**
    Audit C-c §7.2. Both utilities painted raw
    `color-mix(--card N%, transparent)` plates with hand-rolled
    `backdrop-filter` — bypassing the 5-tier ladder and silently
    no-op'ing the PRT / no-backdrop-filter fallbacks. metric-badge now
    composes `--glass-bg-quiet` (rest) → `--glass-bg-resting` (hover);
    input-bar composes `--glass-bg-floating` + `--glass-blur-floating`.
-   **`--opacity-disabled` Tailwind bridge + sweep.** Audit C-a §1.2 /
    §gap.4 / U12. theme.css adds the `--opacity-disabled` (0.5) and
    `--opacity-icon-muted` (0.8) bridges so consumers compose
    `disabled:opacity-disabled` instead of literal `disabled:opacity-50`.
    The 11 ui/ + custom/ sites that hardcoded the literal — plus the
    Button base composing the arbitrary `disabled:opacity-[var(--opacity-disabled)]`
    form — sweep onto the canonical utility.

### Demo

-   **`foundations/paper-glass.vue` — 5-tier completion + retired-vocab
    fix.** Audit C-d §4.2 / §1.1. Adds the missing `overlay` tier to the
    ladder enumeration; migrates the embedded `GlassPanelVariant` type
    to the v0.8 vocabulary; swaps the invalid `--viz-topology` /
    `--viz-recursion` accents for declared `--viz-{chebyshev,fourier}`.

### Verification

-   `npm run typecheck` exit 0
-   `npm run build` exit 0
-   `npm test` 291/291 (was 288/288; +3 regression tests across
    `useAnimatedNumber` and `useStagger`)
-   `dist/index.d.ts` re-exported with the v0.8.6 surface

## v0.8.5 — 2026-05-07

### Fix — backdrop-filter Lightning CSS dedup

The W2-W6 stacked surface ladder authored both unprefixed `backdrop-filter` and the legacy `-webkit-backdrop-filter` declaration on every glass-tier rule. Lightning CSS in the consumer's Tailwind v4 pipeline deduped the pair and kept the **prefixed** form only — modern Chromium then dropped that legacy alias from the CSSOM, leaving every `.glass-{wash,quiet,resting,floating,overlay}` rule **without** an applied `backdrop-filter` at runtime.

Live evidence captured at `https://speedtest.friday.institute/`:

-   `.glass-resting` rule shipped with `-webkit-backdrop-filter: var(--glass-blur-resting)`
-   `getComputedStyle(card).backdropFilter === "none"` and `.webkitBackdropFilter === "none"`
-   The translucent fill survived (still consuming `--glass-bg-resting`); only the 12px blur was missing

Fix: drop the manual `-webkit-backdrop-filter` from every glass-tier rule in `src/styles/{glass,floating-panel,dock,hover-popover,instrument-chassis,dock-group,utilities}.css`. Single-source-of-truth authoring lets Lightning CSS / autoprefixer emit the legacy form when browserslist requires it.

The `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` feature-detection check at `glass.css:267` keeps both form names in its parenthesised support-query (a feature-name reference, not a declaration; safe).

Files swept:

-   `src/styles/glass.css` (8 paired declarations across the 5-rung ladder + `.glass-card` + `.glass-cartoon`)
-   `src/styles/floating-panel.css`
-   `src/styles/dock.css`
-   `src/styles/hover-popover.css`
-   `src/styles/instrument-chassis.css`
-   `src/styles/dock-group.css`
-   `src/styles/utilities.css`

## v0.8.4 — 2026-05-07

Composable promotion — three patterns the speedtest consumer carried inline now land in the library so any consumer reaches them through one import. Tranche T audit F-architectural-gestalt §"Library gaps" wave W6.

### `useTokenColor`

-   New composable at `src/composables/useTokenColor.ts`. Reads a CSS custom property as a reactive `Ref<string>` and re-resolves on dark-mode transitions via `useGlobalDark`. Replaces the ad-hoc `getComputedStyle(html).getPropertyValue("--xxx")` reads scattered across canvas + Aurora consumers (the `useMeterRenderer.ts:84-85` pattern).
-   Accepts a `MaybeRefOrGetter<string>` token name (so consumers can swap `--accent-warm` ↔ `--accent-cool` reactively), an optional element-scoped resolve target, and a fallback for SSR / unset properties.
-   The reactive seam lives at the cascade root: CSS custom properties don't fire change events on the platform, so the composable tracks `useGlobalDark`'s ref + exposes a `refresh()` knob for manual cascade mutations.

### `useStagger`

-   New composable at `src/composables/useStagger.ts`. One-shot staggered reveal-flag array — `revealed.value[i]` flips true at `initialDelayMs + i * delayMs`. Replaces hand-rolled `setTimeout` cascades (the climax row-tint sweep at speedtest's `SpeedtestResults.vue:251-267` is the source pattern).
-   Distinct from the existing `useStaggerReveal`: that one gates on IntersectionObserver thresholds for entrance choreography; this one fires on a pure timer for unconditional cascades. The two compose.
-   Each timeout handle is tracked in a `Set<TimeoutHandle>`; both `reset()` and the `onScopeDispose` hook drain the set so no orphan callbacks fire after dispose.

### `useAnimatedNumberMap`

-   New composable at `src/composables/motion/useAnimatedNumberMap.ts`. Wraps `useAnimatedNumber` per key into a single `Record<K, ComputedRef<number | null>>`. Replaces the static N-up fan-out where consumers declare four `useAnimatedNumber` instances side by side (the `MetricPillCluster.vue:125-134` pattern, post-W4 internalised inside `useMetricResult`).
-   The library gap: `useAnimatedNumber` cannot run inside a `v-for` because the surrounding reactive scope is the wrong owner. The fan-out had to be static. This composable lifts that fan-out behind one call.
-   Null propagation is preserved: when a source resolves to null, the corresponding ref returns null rather than freezing on the last smoothed sample.

### Storybook

-   New "Composables" category in the demo manifest with three entries: `use-token-color`, `use-stagger`, `use-animated-number-map`. Each shows the composable's contract with a live interaction.

### Verification

-   `npm run typecheck` exit 0
-   `npm run build` exit 0
-   `npm test` 288/288 (was 276/276; +12 new tests across the three composables)
-   `dist/index.d.ts` carries `useTokenColor`, `useStagger`, `useAnimatedNumberMap` exports

## v0.8.3 — 2026-05-06

The library uplift the speedtest stacked-pill directive needs. Three additions land together: a container-query host knob on `<GlassDock>`, a 2-row refinement of `<MetricBadge labelPosition="stacked">`, and a new `<MetricPill>` primitive that bakes the stacked-pill defaults into a thin composition over MetricBadge. Tranche T audit B-dock-pill-cluster wave W2.

### `<GlassDock>` containerName prop

-   New optional `containerName?: string`. When set, the dock root emits inline `container-type: inline-size; container-name: <value>; overflow: visible` plus a `data-container-name` structural marker.
-   The base `overflow: hidden` shell gates on `:not([data-container-name])` so non-host docks keep the default clip — a backward-compatible extension. Consumers query the named container via `@container <value> (...)` rules without wrapping the dock in a sibling subject.
-   Lifts the container subject onto the primitive (the audit-B §1.3 gestalt move). CSS Containment L3 §3.2: a container subject must be a peer or ancestor of the dock, never an interior descendant whose intrinsic size the dock relies on.

### `<MetricBadge labelPosition="stacked">` 2-row refinement

-   Template wraps `<span class="metric-badge__amount">` + `<span class="metric-badge__unit">` in a single `<span class="metric-badge__row">` when stacked. Layout becomes 2 rows: row 1 label/abbreviation, row 2 amount + unit baseline-aligned via `display: inline-flex; align-items: baseline; gap: 0.25rem`.
-   The pre-T 3-row layout (label / amount / unit on three separate rows) was the bug, not the contract — users reasonably expect the value+unit pair to read together as a single quantity. The inline branch keeps the flat sibling order so the single-row baseline reads unbroken.
-   Two new tokens land in `tokens.css`: `--metric-badge-min-height-stacked: 2.625rem` and `--metric-badge-padding-block-stacked: 0.375rem`. The stacked variant consumes both so the taller register has breathing room above the baseline pair.
-   Existing consumers are zero — the refinement is safe.

### New `<MetricPill>` primitive

-   Lives at `src/components/ui/metric-pill/MetricPill.vue`. Composition-only over `<MetricBadge>` with `labelPosition="stacked"` + `density="spacious"` + `size="lg"` baked in. Same prop surface (label, abbreviation, amount, unit, color, size, density, placeholder, class), but stacked-pill defaults pre-applied.
-   The `density` prop is the dock-tier knob lifted onto the pill: `spacious` (default) widens block padding for chassis-strip rhythm; `comfortable` keeps the tighter compact register where pills nest in a denser dock. The CSS modifier (`.metric-pill--density-{value}`) adjusts the local metric-badge padding tokens; the underlying badge stays unchanged.
-   Storybook entry at `demo/stories/primitives/metric-pill.vue` shows the size ladder, density toggle, the GlassDock containerName-host cluster composition, and empty/placeholder rendering.

### Verification

-   `npm run typecheck` exit 0
-   `npm run build` exit 0
-   `npm test` 276/276 (was 269/269; +7 new tests across the three additions)

## v0.8.2 — 2026-05-06

The v0.8.1 dev-pipeline pivot (`development` exports condition + `preserveSymlinks` retire on the speedtest consumer side) exposed glass-ui's source-level alias coupling: `src/` files import via `@utils` and `@/`, and the consumer's vite resolver doesn't know about glass-ui's per-package aliases. Workspace-source consumption requires the source to be self-contained.

### Internal alias sweep

-   Every `import … from "@utils"` (~132 lines) and `import … from "@/X"` (3 sites) under `src/` rewritten to the corresponding relative path. Quote style and trailing punctuation preserved per file.
-   `tests/` and `demo/` swept the same way (105 files) so the demo dev server and the vitest suite stop depending on alias substitution.
-   `vite.library.ts` retires `libraryAliases()`; `vite.config.ts` and `vite.iter.config.ts` drop their `resolve.alias` blocks. `vitest.config.ts` drops its `@`/`@utils` aliases.
-   `tsconfig.json` `paths` cleared of `@/*`, `@utils`, `@utils/*`.

Glass-ui source now compiles standalone for any consumer (workspace symlink under `development`, `node_modules` `dist` under `import`, future SSR runtime). The speedtest consumer's 210/210 client-test baseline is preserved through the workspace symlink without any speedtest-side resolver shim.

### Verification

-   `grep -c '@utils\|from "@/' src/` → 0
-   `npm run build` exit 0
-   `npm test` 269/269 green
-   speedtest `npm run test:run:client` 210/210 green

## v0.8.1 — 2026-05-06

Bundles the `862c1e7` MetricBadge dual-slot back-compat fix (adjacent-sibling selector that hides `--abbr` only when paired with `--full`) and corrects the v0.8.0 release-commit oversight: the `package.json` version bump 0.7.3 → 0.8.0 was lost between `git add` and `git commit` at v0.8.0's release commit `28b79b3`, so the workspace symlink continued resolving to v0.7.3 even though every artefact downstream claimed 0.8.0. v0.8.1 ships the bump as 0.7.3 → 0.8.1 (the v0.8.0 tag stays archival).

### Workspace dev-pipeline

-   `exports.<subpath>.development = "./src/<entry>.ts"` added across all 33 object-shaped entries. Dev-mode consumers reading the workspace symlink resolve directly to source, so HMR and symbol changes surface without a manual `dist` rebuild. The `import` condition keeps pointing at the production-built `dist/<entry>.js`, so package-published consumers are unaffected.

### Bundled

-   Every commit between `28b79b3` (v0.8.0) and the v0.8.1 release commit, including the `862c1e7` adjacent-sibling MetricBadge fix and the tranche-J library work that landed in the interim (`tranche-j/w0` through `tranche-j/w7`).

## v0.8.0 — 2026-05-06

The bundled glass-tier ladder rename + Card API redesign + dual-slot MetricBadge + canon retire. One breaking-change release per `feedback_architectural_approach.md`'s "no quick fixes, no parallel codepaths" edict; speedtest is the live consumer driving the lift.

### Breaking changes

-   **Glass-tier ladder renamed** — the four-rung `subtle / default / medium / elevated` ladder retires in favour of the five-rung `wash / quiet / resting / floating / overlay` canon. `quiet` is a new mid-low rung; `overlay` is a new modal-over-modal rung. Mapping for upstream migrations:

    | Pre-v0.8         | Post-v0.8        | Note                                                 |
    | ---------------- | ---------------- | ---------------------------------------------------- |
    | `glass-subtle`   | `glass-wash`     | lightest                                             |
    | `glass-default`  | `glass-resting`  | (no direct prior — `default` was the canonical tier) |
    | `glass-medium`   | `glass-resting`  | collision into the canonical tier                    |
    | `glass-elevated` | `glass-floating` | popover-class surfaces                               |
    | _(none)_         | `glass-overlay`  | NEW — modal-over-modal                               |

    Same renames apply to `--glass-{bg,blur,border,shadow}-{tier}` token families and to the Tailwind v4 `--{shadow,blur}-glass-{tier}` bridges in `theme.css`. **No legacy aliases ship.**

-   **`<Card>` API redesigned**. The `variant="subtle | default | pane | cartoon"` enum retires. The new shape:

    ```ts
    interface CardProps {
        tier?: "wash" | "quiet" | "resting" | "floating" | "overlay"; // default 'resting'
        shadow?: boolean; // default true
        grain?: boolean; // default true
        as?: string; // default 'div' — polymorphic root via reka-ui Primitive
        asChild?: boolean;
        class?: HTMLAttributes["class"];
    }
    ```

    Migration codemod for callers:

    ```vue
    <!-- v0.7 -->                                      <!-- v0.8 -->
    <!-- v0.7 -->                                      <!-- v0.8 -->
    <Card variant="default">                          → <Card>
    <Card variant="medium">                           → <Card tier="resting">
    <Card variant="elevated">                         → <Card tier="floating">
    <Card variant="subtle">                           → <Card tier="wash">
    <Card variant="pane" class="overflow-hidden">    → <ScrollPane class="overflow-hidden">
    <Card variant="cartoon">                          → <CartoonCard>
    ```

-   **`<ScrollPane>` and `<CartoonCard>` sibling primitives** ship at `src/components/ui/scroll-pane/` and `src/components/ui/cartoon-card/`. They lift the `pane` and `cartoon` register out of `Card`'s variant ladder. `<ScrollPane>` is `glass-wash` + `overflow:auto` + `scrollbar-hidden` + grain disabled. `<CartoonCard>` resolves through `.glass-cartoon`.

-   **Library popover family migrated**. `TooltipContent`, `HoverCardContent`, `DropdownMenuContent`, `DropdownMenuSubContent`, `DialogContent`, `ContextMenuContent`, `ContextMenuSubContent`, `PopoverContent`, `SelectContent`, `SheetContent`, `GlassPanel` — every popover-class surface that hard-coded `glass-elevated` now hard-codes `glass-floating`. Consumer-side tier overrides fall through.

-   **`Button` `glass-subtle` variant renamed to `glass-wash`**. Same surface, new name to align with the canon.

-   **`--shadow-card` canon** routed to `var(--shadow-md)` (soft-Gaussian drop). The cartoon offset stamp lives only at `--shadow-cartoon` and is consumed by `.glass-cartoon` + `<CartoonCard>`.

### Additions

-   **Dual-slot `<MetricBadge>`** — passing `label` AND `abbreviation` together renders both as sibling spans (`metric-badge__label--full` + `metric-badge__label--abbr`). Default visibility shows `--full`; the consumer toggles via container query (the speedtest consumer in S.W3 does this with `@container pill-cluster (max-width: 600px)`). Single-slot use stays back-compat.

-   **`.metric-badge__label` letter-spacing canon**: 0.18em on md/lg/xl tiers, 0.10em on sm tier (was 0.05em / 0.025em).

-   **`<DockTabButton>` density-keyed height tokens** — new `--dock-tab-h-{compact|comfortable|audacious}` token family analogous to `<DockIconButton>`'s height token. Compact value 32 px.

-   **`--dock-label-size` mobile carve** — density-audacious mobile media-query introduces `--dock-label-size` (16 px at <480, 14 px at 480–719) consumed by dock label spans.

-   **Storybook stories** — new `demo/stories/primitives/{card,scroll-pane,cartoon-card}.vue` walk the redesigned API; `demo/stories/primitives/metric-badge.vue` extended with a dual-slot example. Legacy `demo/stories/containers/card.vue` retired.

### Internal

-   The reka-ui `Primitive` import lands on `<Card>`, `<ScrollPane>`, `<CartoonCard>` — polymorphic-root + slot-binding contracts come standard.
-   `cn(tierClass, props.class)` is the single class-merge seam on `<Card>`. No JS-side ladder duplicating the CSS-side ladder.

### Migration impact

Speedtest (the live consumer) migrates in S.W4 (this same wave). One workspace package; one same-wave bump; no feature flag.
