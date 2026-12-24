# Letters

Drafts, one a site. Each says what the site will see on its own pages, read at these refs on 12-23, and again at 01:22 on 12-24 where a ref had moved.

| Site | Ref | Glass it is on |
| --- | --- | --- |
| atlas | `u/o95-r12-atlas` `be90b8da` | ^11.3.0 |
| sci-report | `u/school-grades-sci` `6944eca90`, `u/o95-r12-sci` `0e29a45c0` | 11.3.1 |
| value.js | `val-431` `8d68b2a4f` | 11.1.0 |
| keyframes.js | `kf662` `d1265c38` | 11.1.0 |
| fourier | `f62g` `fdee343` | 11.1.4 |
| daraksha | `origin/master` `33b37e7` | 11.1.4 |
| gaggle | `site-r-w6` `fde26852` | 11.2.2 |
| Home Assistant | `master` `d8b4a6495` | 11.3.0 |
| slides | `npig` `3cec2cb` | 10.1.4 |
| the invitation | `notes-1223` `64bd5ea` | 11.2.2 |
| speedtest | `glass-10.1` `4af04ba0` | 11.0.1 |
| parkway | `npig/v3` `cc8e18a` | 10.1.4 |
| gregg | working tree | not read |

---

## atlas

Hi,

Glass's next minor is about accessibility. It removes nothing, and your API calls stay as they are. Two things will show on your pages.

Closed panels work as they do today. If you'd like the browser's find to reach them, put `:unmount-on-hide="false"` on the `<Collapsible>` in `SelectionSetPane.vue`, `FilterRow.vue` or `SelectionDrilldownPanel.vue`. Its content then stays in the page, hidden, and a find opens the right panel. The body renders with the page, so I'd leave it off where a selection can run long.

Captions no longer drop under 14px in a mouse window between 768 and 1257px wide. In `src/charts/frame/PlateReading.vue`, `--reading-caption` and the two rules around line 244 were there to do this, so they can go. `tests/component/charts/check3-reading-caption-floor.spec.ts` checks for that line and goes with it.

A Slider takes the pointer over at least 24px, where the small one took 12. Its size on the page is the same. And the select in `VizOptionsBand.vue` and the three in `YearScrubber.vue` now get taller when a reader enlarges the text, where they cut it off.

Thanks,
Mike

---

## sci-report

Hi,

Glass's next minor is about accessibility, and several of your own fixes have moved into it. Nothing is removed, and nothing breaks if you leave your lines in place.

What you can delete:

- `--dropdown-text-secondary: max(14px, var(--control-text-sm))` in `PlaceField.vue` (line 1157) and in both `SearchField.vue` files (328 in school-grades, 397 in svf). Glass holds that at 14px now.
- The `@media (pointer: fine)` rule in `grades-controls.css` that gives a slider's thumb its 24px. Glass reaches 24px on the thumb and on the band. `explore-seats.spec.ts` checks for the rule at line 559.
- Most of `RouteReference.vue`, if you want to. Put `:unmount-on-hide="false"` on its `<Collapsible>` and the closed region stays in the page and opens for a link to anything inside it, for the browser's find, and for a text fragment. Then `force-mount`, the `v-show`, `targetInside`, `revealHash` and the `hashchange` listener can go. Try an appendix link from a fresh load before you drop the `onMounted` call, since the browser only looks for the anchor while the page is loading. Without the attribute, the file works as it does now.

Your other folds, in `BeadAwardMap`, `UpdateFrontMatter`, `ToolBody` and `FilterColumn`, stay as they are. The same attribute makes any of them findable. I'd leave it off the files table in `ToolBody.vue`, which would then be built with the page.

Your own select heights hold everywhere. The five selects in `EcfFilter.vue` are 44px tall by `min-h-[44px]`, and they'd still cut a value when a reader doubles the text. Write `h-auto min-h-[44px]` and they stay 44 and grow with the words. On touch they'd be 44 too, where glass's own size makes them 50.

Captions read 14px between 768 and 1257px, where they shrank to about 13. Your critical CSS test still finds the narrow-window block it looks for, since I kept that one in the sheet.

Thanks,
Mike

---

## value.js

Hi,

Glass's next minor is about accessibility. It removes nothing, and you don't need to change a line.

Closed content still leaves the page when a Collapsible or an Accordion closes. You can now keep it there, hidden, so the browser's find opens it: put `:unmount-on-hide="false"` on the part. I'd leave it off `AdminUsersPanel.vue`, `MixSourceSelector.vue`, `PaletteInspector.vue` and the easing editor's accordion. Each repeats a panel of swatches or curves on every row or card, and they would all be built up front. `PointerDebugOverlay.vue` is light enough if you want to try it.

Your sliders take the pointer over at least 24px. The channel sliders are already that tall, so your needle on the thumb stays where it is, and your touch rules still apply. The nine selects you set to `h-(--control-h-sm)` keep that height, and get taller only when a reader enlarges the text.

Captions read 14px between 768 and 1257px, where they shrank to about 13.

Thanks,
Mike

---

## keyframes.js

Hi,

Glass's next minor is about accessibility, and nothing in it asks you for a change.

Closed sections work as they do today. If you'd like the browser's find to open them, add `:unmount-on-hide="false"` to the layer or the Collapsible. The code in `StartingStyleTarget.vue` and the "Peak overshoot" figure in `SpringHeatmap.vue` are good places to start. A layer has always kept its body in the page, so for `MatrixEditor` and the timeline panes the attribute costs nothing.

A slider's `aria-label` is now on the thumb alone. Your tests already look for `[role="slider"][aria-label="…"]`, which still matches. Its target is 24px or more under a mouse and its size hasn't changed.

Captions read 14px between 768 and 1257px, where they shrank to about 13.

Thanks,
Mike

---

## fourier

Hi,

Glass's next minor is about accessibility. It removes nothing and needs no change from you.

Closed panels work as they do today. There's one place I'd use something new: put `:unmount-on-hide="false"` on the Collapsible in `PaperTocTree.vue`, and someone who searches the paper for a word finds it in a folded part of the contents, and that part opens. It opens at its full height and fades in, so the words stay where the browser put them. The same attribute works on `<ConfiguratorLayer>`, for Coefficients and the rest of the side panel. A layer already keeps its body in the page, so nothing more is built.

The timeline's slider takes the pointer over at least 24px under a mouse. Your 2.75rem on touch still holds.

A step of the gallery's carousel is announced once. Captions read 14px between 768 and 1257px, where they shrank to about 13. The selects in the gallery search and the admin toolbar grow when a reader enlarges the text. The small easing select in `MorphPhaseConfig.vue` stays at 28px, and grows the same way. The label of the metric in `GalleryAdminBanner.vue` is a shade darker, so it reads at 4.5:1.

Thanks,
Mike

---

## daraksha

Hi,

Glass's next minor is about accessibility, and you don't need to change anything.

The size sliders in `NameDock.vue` and `PortraitsDock.vue` take the pointer over at least 24px, and look the same. The contents dialog names its list for a screen reader. Captions read 14px between 768 and 1257px wide, where they shrank to about 13.

One thing you could now drop into a page: Shift+F10 opens a glass ContextMenu from the keyboard. `ScripturePage.vue` has its own `contextmenu` handler, which this doesn't touch.

Thanks,
Mike

---

## gaggle

Hi,

Glass's next minor is about accessibility. Nothing is removed, and there's nothing you need to change.

The folded parts of the report work as they do today. I'd turn on one new thing: with `:unmount-on-hide="false"` on the Collapsible in `Plate.vue`, a reader who searches for a phrase finds it in a closed method note, and the note opens. The find goes through your own `open` value, so a fold you hold shut stays shut. A fold opened that way is at its full height at once and fades in, so a long note stays at the phrase. `Record.vue`, `F21Findings.vue` and `Figure.vue` in the prototype can take it too.

The ledger's sort select grows when a reader enlarges the text. Captions read 14px between 768 and 1257px, where they shrank to about 13.

Thanks,
Mike

---

## Home Assistant

Hi,

Glass's next minor is about accessibility. It removes nothing, and you don't need to change a line.

A shut floor still holds nothing, as today. A Collapsible can now keep its closed content in the page, hidden, so the browser's find opens it. The long choice list in `choice_list.ts` (line 39) would suit it, since it's only buttons: pass `unmountOnHide: false` beside `open`. Leave it off the floors in `floor_head.ts`, or a shut floor would draw all its rooms and keep them live.

You set `--type-caption-floor: 12px` in `scale.css` (line 30), and yours still wins, so your captions stay as they are. Glass's own floor is 14px at every width now. If you'd like it, delete that line along with the two that raise it to 14 (lines 97 and 104).

Rails take the pointer over at least 24px under a mouse. Your 44px on touch still holds. Glass doesn't change the rail's height or its place.

Thanks,
Mike

---

## slides

Hi,

Glass's next minor is about accessibility, and it won't change how a deck looks. Your caption sizes in `deck.css` are your own and still win.

A form's reset and a disabled `<fieldset>` now reach every glass field. The password form in `DeckGate.vue` uses neither, so it stays as it is.

You're on 10.1.4, so this arrives with everything since. The 11.0.0 section of MIGRATION.md is the one to read first.

Thanks,
Mike

---

## The invitation

Hi,

Glass's next minor is about accessibility. The reply form sends the same fields with the same names, and nothing about how it looks changes.

On the admin side, the drafts and message folds close as they do now. If you'd like the browser's find to open the right one, put `:unmount-on-hide="false"` on the Accordions in `DraftsCard.vue` and `MessageCard.vue`. If a name is missing in the reply editor, the browser still marks and focuses that field, as it does now.

`admin/style.css` sets its own caption sizes at 15px (from line 126), and those still win.

Thanks,
Mike

---

## speedtest

Hi,

Glass's next minor is about accessibility, and it removes nothing.

Your two tables have a ContextMenu on their rows. Shift+F10 opens it from the keyboard now, at whatever has focus. It goes through the same `contextmenu` event as a right press, so your handlers that set and clear `contextRow` run as they do today. From a row's own actions button it opens that row's menu.

The address field's list no longer hides the rest of the survey from a screen reader while it's open. A survey step with a required choice marks it and moves focus there when Next is blocked by the browser's own check.

The map's controls (`DashboardMapControls.vue`, line 99) still leave the page while that card is folded. They're a few buttons and a slider, so if you'd like the browser's find to open the card, `:unmount-on-hide="false"` on that Collapsible does it at little cost.

The admin sign-in can lose a few lines. Glass's Input now sets `aria-invalid` itself when the browser's check fails, and clears it when the field is valid again. So `useUserInvalidAria`, its `bind` and the two hooks around it in `AdminLoginView.vue` can go. They do no harm if they stay.

The two sliders on the map take the pointer over at least 24px. Captions read 14px between 768 and 1257px. The labels of your cell metrics, in `ResultDetailSheet.vue` and `SharedResultView.vue`, are a shade darker, so they read at 4.5:1.

You're on 11.0.1, so this arrives with every minor since then.

Thanks,
Mike

---

## parkway

Hi,

Glass's next minor is about accessibility, and it removes nothing.

The folded text in `InsightPane.vue`, `JourneyCard.vue` and `TownPage.vue` works as it does today. Add `:unmount-on-hide="false"` to one of those Collapsibles and the browser's find opens it. The survey puts each question in a `<fieldset>`. If you ever disable one while an answer is being sent, every glass field in it now switches off. The places sort select grows when a reader enlarges the text.

You're on 10.1.4, so this arrives with everything since. The 11.0.0 section of MIGRATION.md is the one to read first.

Thanks,
Mike

---

## gregg

Hi,

Glass's next minor is about accessibility, and you don't need to change anything.

The folded rows in the findings table work as they do today. If you'd like searching the page for a word to find it in a folded row and open that row, put `:unmount-on-hide="false"` on the Collapsible in `FindingsTable.vue`. Every row's text is then built with the page, so I'd leave it off if the table gets long. Captions read 14px in a window between 768 and 1257px wide, where they shrank to about 13.

Thanks,
Mike
