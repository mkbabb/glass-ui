# Letters

Drafts, one a site. Each says what the site will see on its own pages, read at these refs on 12-24. Each site's own tests were read for the lines a letter changes and
the looks it names (`tools/site-tests.sh`), and the ones that go red are named.

| Site | Ref | Glass it is on |
| --- | --- | --- |
| atlas | `u/o95-r12-atlas` `be90b8da` | ^11.3.0 |
| sci-report | `u/school-grades-sci` `6944eca90`, `u/o95-r12-sci` `0e29a45c0` | 11.3.1 |
| value.js | `val-431` `8d68b2a4f` | 11.1.0 |
| keyframes.js | `kf662` `d1265c38` | 11.1.0 |
| fourier | `f62g` `fdee343` | 11.1.4 |
| daraksha | `origin/master` `33b37e7` | 11.1.4 |
| gaggle | `site-r-w6` `fde26852` | 11.2.2 |
| Home Assistant | `apx/ui-w6` `411e70945` | 11.3.0 |
| slides | `npig` `3cec2cb` | 10.1.4 |
| the invitation | `notes-1223` `64bd5ea` | 11.2.2 |
| speedtest | `glass-10.1` `4af04ba0` | 11.0.1 |
| parkway | `npig/v3` `cc8e18a` | 10.1.4 |
| gregg | working tree | 11.1.0 |

---

## atlas

Hi,

Glass's next minor, the one after 11.4.0, settles how parts are sized and padded. It removes nothing. The filter drawer wants an edit from you on a phone.

A Sheet and a Dialog now keep 20px of padding at every width, where they dropped to 12 under 768px. `FilterPanel.vue` pulls its scrollers out by that amount using `--space-family` (lines 641, 642, 659 and 661), which still steps down to 12. Use `--pad-room` in all four and the scrollbar stays on the drawer's edge. Line 563, the foot of the sheet on a phone, wants it as well, or it keeps 12px beside sides of 20. The feet you set in `DataDialog.vue` (204) and `GlossaryDialog.vue` (223) want the same token if you'd like them to match the sides.

Four of your tests go red with this:

- `o1123-16-filter-scroll-bar.spec.ts`, lines 22 and 23, and `dp1-filter-drawer.spec.ts`, line 16, hold the text of the `FilterPanel.vue` lines above. Give them `--pad-room` along with the lines.
- `FilterPanel.drawer.browser.spec.ts`, line 418, wants the drawer's head 12px from the top on a phone. It's 20 at every width now.
- `w6-appendix-floor.spec.ts`, line 39, reads glass's own sheet for `--type-small: clamp(0.875rem,`. The step still starts at 14px, but it's written `clamp( calc(0.875*var(--ui-base-size,1rem)),` now.

Page titles are bigger on a phone. `--type-display-1` now starts at 32.9px, where it started at 25.9, and it's unchanged from about 860px up. You use it in `recipes.css`, `type.css` and `DashboardEssay.vue`, so look for a title that now takes one more line.

The dataset picker in `DataViewerRoute.vue` is as wide as its value on a wide window, since a select no longer fills its container by itself. Add `w-full` to it if you want it full. Everything else you have sets its own width.

On touch, a labelled Button is now its own size, 50px at the default, where it was held to 44.

The setting for the size glass is drawn at arrives here too, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## sci-report

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing.

One line for your build. `dashboards/vite/critical-css.mjs` copies glass's touch block into the inline CSS, and that block has a new token in it, `--type-micro-floor`. It travels with the rest on its own, but if a test of yours lists the block's tokens, add it.

Two of your tests need a line. `n7-critical-css-caption-floor.spec.ts` looks in glass's sheet for `--type-caption-floor: 0.875rem` (42), and expects it back from your build (44). The value is still 14px, written `calc(0.875*var(--ui-base-size,1rem))` now. And `n30-scroll-10-ecf-window-values.browser.spec.ts:58` reads the text of `--type-title` as a number and multiplies by 16. That text is an expression now, so put the token on an element's `font-size` and read that, the way `tool-layout.browser.spec.ts` does for its step.

A select is now as wide as its value unless you ask for more, so the `w-auto` on yours does nothing extra. Leave it: `tool-select-fit.spec.ts` asks for it on every trigger in `ToolDocks.vue`, `TableDock.vue` and `ToolMap.vue`. If you'd like it gone, change that test too. The ones in `EcfFilter.vue` that say `w-full` still fill, and so do the two in `FilterColumn.vue`.

What you'll see:

- Menu and select rows are 32px tall under a mouse, where they were 44. On touch they're still 44.
- A Dialog or a Sheet on a phone has 20px of padding, where it had 12. That includes the enlarged map in `ToolBody.vue`.
- A segmented control's labels are the size of a button's, 14 to 16px, and under 640px each tab is at least 44px both ways. You have a lot of these, so check the ones with four or more choices at 390.
- A page title in `--type-display-1` starts at 32.9px on a phone, where it was 25.9.

I'd told you a setting for glass's drawn size would come with 12.0.0. It's in this one: `:root { --ui-base-size: 16px }`. I read your styles for a scale of your own that it would replace and didn't find one. Your root is 16px, so glass is already at that size and you can leave the line out.

Thanks,
Mike

---

## value.js

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing, and there's one place I'd ask you to look at.

A select is now as wide as its value, unless it's in a LabeledField, where it fills. Your mix and generate selects are in one, so they don't change. The four in `AuroraPane.vue` (188, 208, 222 and 236) sit beside a plain Label in a grid, and they'd stop at their own width. Add `w-full` to them.

`--pane-title-size` in `PaneHeader.vue` holds the title at a full step above the headings on a phone. Glass does that now: `--type-display-1` starts at `--type-title`. So `var(--type-display-1)` alone gives the same size. `header.css:87` uses the token on its own, so the condensed space name is 32.9px on a phone, where it was 25.9.

That turns one test red. In `o10-type-locks.spec.ts`, the 390 case expects `--type-display-1` to equal `--type-heading` (181). Compare it with `--type-title` there, which that case already reads as `titleRung`.

Your dialogs and the version history sheet have 20px of padding on a phone, where they had 12. Menu rows are 32px under a mouse and 44 on touch.

If your right-to-left tests pass `dir` to glass's parts, they can stop. A part reads the direction of the place it's in, and turns with it.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## keyframes.js

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing. The mobile pane needs two small edits.

The Sheet's padding is 20px at every width now, where it dropped to 12 under 768px, and it has a name: `--pad-room`. You subtract it as `--space-family`, which still drops. Change it in `ControlsPaneWrapper.css:86` and in the page gutter in `layout.css:296`. Then the stage's cards and the sheet's cards keep their shared edge, both 8px further in on a phone. With no edit the sheet's cards move in and the stage's don't. `page-gutter.test.ts` holds the old name in both, at 53 and 103, so change it there as well.

The easing and layer selects fill their fields as before, since they're in a LabeledField. Menu rows are 32px under a mouse and 44 on touch. The Copy button keeps its own size on touch, 50px, and the comment at the top of `CopyButton.vue` about the touch floor is out of date.

I'd told you a setting for glass's drawn size would come with 12.0.0. It's in this one: `:root { --ui-base-size: 16px }`. I looked for a scale of your own that it would replace, and there's only a comment in `TransportDock.vue` about the dock's. Your root is 16px, so you can leave the line out.

Thanks,
Mike

---

## fourier

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing, but a few of your touch rules were written around the old sizes.

- **`GalleryCardModal.vue`, the Like.** Nothing to do, but the comment above `.modal-stat` goes out of date. On touch glass used to hold a labelled button's box at 44px. Now the button keeps its own size, 45px at `sm`, and its 44px target is an area around it that stops where the next control starts.
- **`NotFoundCard.vue`.** Delete the `@media (pointer: coarse)` block that sets `--text-link-box` to the touch target. The link's box is `--control-h-sm` on touch too. And set `--card-pad` to `--pad-room`, not `--space-family`, to keep 20px on a phone.
- **`web/e2e/coarse-pointer.spec.ts`, lines 102 and 103.** They expect the text of `--control-floor` and of `--touch-target` to be `2.75rem`. Both are expressions now, so take the two lines out. The two after them, 104 and 105, read the same tokens as lengths on an element, and they still get 44px.

The six switches in `ExportModal.vue` have a horizontal layout. That now stacks when the field is under 576px wide, whatever the window is, and your dialog is 512px at its widest. So on every screen, a desktop too, each label sits above its switch. If you want them side by side again, the dialog has to be about 620px wide, or the rows can be a Label and a Switch of your own.

`--type-display-1` starts at 32.9px on a phone, where it was 25.9. That's the title on the morph, paper, visualization and not-found pages. Dialogs have 20px of padding on a phone, where they had 12.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## daraksha

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded, and it makes them read right to left where the page does. It removes nothing.

`PickerDrawer.vue:150` takes 0.75rem off the Sheet's padding, which it reads as `--space-family`. That still drops to 12px on a phone, while the Sheet's own padding is now 20px at every width. Use `--pad-room` there, so the plate lines up with Close.

A glass part inside one of your `dir="rtl"` blocks now runs right to left by itself: arrow keys, menus, sliders. At the moment those blocks hold only words, so nothing changes. The docks are outside them and stay as they are.

Menu rows are 32px under a mouse and 44 on touch.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## gaggle

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing. The report's popup needs an edit.

A Dialog keeps 20px of padding at every width now, where it dropped to 12 under 768px. `popup.css` places Copy link beside glass's Close using `--space-family` (181, 182 and 210), and that still drops, so on a phone the two would be 8px apart in height. Change the three to `--pad-room`.

The order select in the ledger, `ledger__sort`, is as wide as its value now. Add `w-full` if you want it to fill.

`--type-display-1` starts at 32.9px on a phone, where it was 25.9. In the report that's the title in `Head.vue` and the figure at `data.css:368`. `Failed.vue` uses the size above it, which hasn't changed.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## Home Assistant

Hi,

This is the one you've been waiting for. Glass can now be told what size to draw itself, and it's in the next minor, after 11.4.0, where I'd said 12.0.0:

    :host { --ui-base-size: 16px; }

It gives every size glass sets in rem its 16px value under your 14px root, and that includes the sizes the generated file couldn't reach, such as Tailwind's spacing inside glass's parts. The dock follows it as well.

**What it replaces.** In `frontend/src/styles/scale.css` it takes the place of the generated part, everything above "The dashboard's settings through glass-ui's own hooks" (lines 1 to 160). The rest of that file is yours and has to stay: the dock's 8px tab padding, its folded seat at 44 on touch, the rail's touch target, and the two `--pill-name-pad` lengths that `rows.css` reads. So keep the file where it is, put the line at the top, and look after it by hand from here. `core/sheet.ts` and `library_reach_rows.ts` go on finding it.

`codegen-scale.ts` and `gates/scale_drift.ts` can then go, with their two scripts in `package.json` (26 and 29) and the gate's place in `gates` (30). So can `residual_rem.ts`, which lists the lengths you couldn't reach. These tests read them:

- `gates/scale_drift.test.ts` and `gates/residual_rem.test.ts` go with their scripts.
- `r13/shell.test.ts` imports `SETTINGS` (11, 212). Its other checks read the file's text, and pass if you keep those rules and their comments as they are.
- `r14/lights_look.test.ts` imports `LENGTHS` and the generator (13, 132, 137, 138). It can look for the two lengths in the file.
- `tiles/glyph_sizes.test.ts` runs the generator for the three icon sizes (10, and 55 to 58). They're glass's own now.
- `component/core/board_sheets.component.ts` expects the dock's 40px and 44px on `:host` (24 to 27). It can expect `--ui-base-size` there.
- `gates/bundle_budget.test.ts` names the file's allowance, `R12U1bScale` (112 and 166), if you take that out of `bundle_allowance.ts`.

`scale.component.ts`, which measures the drawn sizes at a 14px root, should pass as it stands, and it's the one to run first.

**Your own spacing.** The line covers your Tailwind spacing too, because `--spacing` is in glass's theme now. A `p-4` of yours goes from 14px to 16. Don't put `--spacing` back in your own `@theme` to stop that, because glass's parts read the same step and would drop to the 14px root with yours. If one of your lengths should stay as it is, write it out, `p-[1rem]`. The widths in `@media` and `@container` rules don't follow the line, since CSS reads those from the root.

**Padding.** A Dialog, a Sheet and a room Card keep 20px at every width, where they dropped to 12 at 768px and under. The names are `--pad-room` (20px) and `--pad-plate` (12px). `--space-family` and `--space-body` still step down, as gaps. So use `--pad-room` in these:

- `sheet.css`, lines 51 and 55: the height of `.sheet-frame`, which takes the dialog's padding off twice. If you leave them, a dialog between 601 and 768px wide comes out 16px too tall.
- `sheet.css`, lines 109 to 111: the margins and padding of `.sheet-body`. `--sheet-foot` (104) can be `var(--pad-room)` without its `max()`.
- `plate.css:19`: `--card-pad`. With it the plates have 20px on a phone, as the sheets do. `head.css` (14 and 91) lines up with that pad and goes with it.

`r13/library_parts.test.ts` holds the text of that `--card-pad` line (75), so change it there too. `u7_reads.ts:160` parses `--card-pad` as a number. It'll be an expression, so read the card's computed padding.

Menu rows under a mouse are 32px, where they were 44. On touch they're still 44, and so are your buttons, since you hold glass's touch scale at 1.

Thanks,
Mike

---

## slides

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing, and I don't expect a deck to change. The gate's dialog has 20px of padding on a phone, where it had 12, and its button is 50px on touch.

Glass has a setting for the size it's drawn at, which I'd said would come in 12.0.0: `:root { --ui-base-size: 16px }`. The scaling you have in `DeckView.vue` is the dock's own, 0.78 on a phone, and this doesn't replace it. Keep those lines until 12.0.0. Your root is 16px, so you can leave the new line out. If you ever want glass larger on a projected deck, `18px` there does it, dock included.

You're on 10.1.4, so 11.0.0's changes come first.

Thanks,
Mike

---

## The invitation

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing and asks nothing of you.

On the invitation, menus have 32px rows under a mouse and the same 44 on touch. The Arabic and Urdu on the menu page is all words, with no glass parts inside, so it stays as it is.

In the admin pages, the message and reply cards set their own padding and keep it. The labels in the segmented controls are the size of a button's, and under 640px each tab is at least 44px both ways, so glance at that row at 390.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike

---

## speedtest

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing, but five of your selects need a class.

A select is now as wide as its value. These five have no width of their own and would shrink, so give each `w-full`:

- `ResultsFilters.vue`, lines 59 and 115
- `SubnetAddDialog.vue`, lines 44 and 57
- `SurveyField.vue`, line 65

Dialogs, and the result sheet, have 20px of padding on a phone, where they had 12. The timeline's marks are 24px on touch, as they are with a mouse, with a 44px target around each, so the rail takes less height there.

Glass has a setting for the size it's drawn at, which I'd said would come in 12.0.0: `:root { --ui-base-size: 16px }`. The scaling in `Dock.vue`, `--dock-local-scale` and the two lines that carry it to the dock, is the dock's own, and this doesn't replace it. Keep them until 12.0.0. Your root is 16px, so you can leave the new line out.

Thanks,
Mike

---

## parkway

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing and asks nothing of you.

Your drawers set their own padding, so they stay as they are. `InsightPane.vue` pulls its rule out by `--space-body`, which is also the padding it set, so that still meets the edge. The order select in the places list grows to fill its row, as it did.

The segmented controls' labels are the size of a button's now, 14 to 16px. In the places drawer that's three tabs in 288px at the narrowest, so look at it there.

Your root is 93.75%, so glass is drawn at 15px with the rest of the page, and that carries on. The setting for the size glass is drawn at arrives here, ahead of 12.0.0. If you ever want glass's own parts back at 16 with your type still at 15, it's `:root { --ui-base-size: 16px }`. Touch targets came out at 41px under your root, and they're a full 44 now.

You're on 10.1.4, so 11.0.0's changes come first.

Thanks,
Mike

---

## gregg

Hi,

Glass's next minor, after 11.4.0, settles how parts are sized and padded. It removes nothing and asks nothing of you.

Your cards set their own padding with `--plate-pad` and keep it. The menus in the dock, the hearing figure, the calendar and the step filter have 32px rows under a mouse, where they had 44, so they open a good deal shorter. On touch they're still 44.

The setting for the size glass is drawn at arrives here, ahead of 12.0.0. Your root is 16px, so you don't need it.

Thanks,
Mike
