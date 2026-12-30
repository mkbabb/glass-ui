# Letters for the sheet release

One letter for each site this lane's changes reach, read at the refs named. Not sent.

| Site | Read at |
|---|---|
| atlas | `u/o95-r13-atlas` b8f85a55; the same places hold on `u/o95-r13-latch-atlas` 6edc7517 |
| sci-report | `u/school-grades-sci` e066f9477; `u/o95-r13-sci` 13e18c671 has the second file's lines 11 higher up |
| value.js | `val-431` 8d68b2a4f |
| keyframes.js | `kf662` d1265c38 |
| daraksha | `origin/master` 33b37e7 |
| gaggle | `site-r-w6` 97930873, `tranche-c` 830d8e6e |
| Home Assistant | `master` b688e8fd6 |
| speedtest | `glass-10.1` 4af04ba0 |
| parkway | `npig/v3` cc8e18a |

fourier, slides and the invitation use no `SheetContent` and get no letter. fourier's
`PaperTocDrawer.vue`, which the plan listed for `side="right"`, holds Tooltips, and those keep
`left` and `right`. gregg has sheets only in its built files. The wedding tracker's source was not
read; its desk has to look for `side="right"` and `side="left"` there.

## atlas

Hi all,

In glass-ui 12 a sheet's `side` is `start` or `end`, so a sheet follows the page's direction. For
you `'right'` becomes `'end'` in three places: `src/filter/ui/FilterPanel.vue:483`,
`src/interaction/EntityDetail.vue:1266` and `src/platform/provenance/DataViewerRoute.vue:363`. The
`side="right"` at `src/platform/chrome/dock/Dock.vue:355` is a list's and stays.

The phone sheets now stand on the browser's own scroller. A finger anywhere on the filters or a
detail raises the sheet, and at the top detent the rows scroll. I built the filter sheet from your
own boxes and rules, with its list four boxes deep and `contain` on it, at 0.5 and 0.92 and at 0.9
and 1. The "Show 464 schools" button stands on the sheet's visible edge at each detent and on the
way between them, and your Taller and Shorter button (`src/filter/ui/drawer/DrawerHead.vue:189`)
works under a finger. Your detail's rules, the plate that scrolls itself with `contain`, hold as
written too.

There's one choice for you. At the top detent a pull down on the filter rows stays with the rows, because
of the `overscroll-behavior: contain` at `src/filter/ui/FilterPanel.vue:664`. The head still brings the
sheet down. If you'd like a pull from the top of the rows to do it as well, delete that line and the
one at `src/filter/ui/FilterPanel.vue:645`. The dictionary sheet
(`src/platform/provenance/DataViewerRoute.vue:362`) now closes with a pull down on it.

Glass reads no `--sheet-travel`. A sheet comes from past the edge of the screen, your 20 px gap
included, so please delete `src/filter/ui/FilterPanel.vue:544` and
`src/interaction/EntityDetail.vue:1316`.

Two tests read the sheet's insides. `tests/unit/laws/rc1-sheet-exit.spec.ts:20` and `:21` look in
glass's stylesheet for a name that is gone, and that case can go with it. In
`tests/browser/at-rest.ts:23` the `--detent-t` line no longer sees movement, because the number changes only when
the sheet has stopped. The box still tells you. The slide itself now runs on the plate's parent, so have
`moving` look at `el.closest('[data-slot="sheet-carrier"]')` as well, or a sheet
about to rise can read as still.

Thanks,
Mike

## sci-report

Hi all,

One change for the place sheets in glass-ui 12. At
`dashboards/svf/tool/sheet/SheetHost.vue:154`, `'right'` becomes `'end'`.

Glass keeps a wheel on a sheet from the page now, so `@wheel="containWheel"` has nothing left to do
on either one (`dashboards/svf/tool/sheet/SheetHost.vue:163` and
`dashboards/school-grades/year/place/preview/SheetHost.vue:231`). Take it off when you're next in
there; it does no harm. The desk column at `:242` of the second file is your own box, so its
`containWheel` stays.

A finger on the rows now raises the sheet from half before the rows scroll. At full height a pull down
on them stays with them, by the `overscroll-behavior: contain` at
`dashboards/svf/tool/sheet/SheetHost.vue:191` and
`dashboards/school-grades/year/place/preview/SheetHost.vue:257`. Delete those two if a pull from the
top of the rows should lower the sheet. I tried your single-scroller layout (the
`[data-slot="sheet-content-region"]` rule in `dashboards/school-grades/styles/grades-controls.css`) on it, and the last row can still be reached. The `z-index` you set on the sheet
there is still read.

Thanks,
Mike

## value.js

Hi all,

One word for glass-ui 12: `side="right"` at
`demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6` becomes `side="end"`. It is the same edge on your
pages. The `side="left"` at `demo/picker/controls/ComponentSliders/ConsoleRail.vue:84` is a
Tooltip's and doesn't change.

Thanks,
Mike

## keyframes.js

Hi all,

The controls sheet needs four edits for glass-ui 12. A sheet's `side` is `start` or `end` now, so
the computed at `demo/components/instrument/pane/ControlsPaneWrapper.vue:672` returns `"end"` in
place of `"right"`, and the types at
`demo/components/instrument/pane/composables/useStageReserve.ts:46` and `:61` follow.

The sheet stands on a native scroller now, and it is as long as its top detent at every rung, its
lower part past the screen's edge. That reaches the stage's reserve. `minBlockSize` at `:65` and
`:143` was glass's floor and is no longer set, so both read 0. For the rung the sheet is standing at, what shows is
`innerHeight - el.getBoundingClientRect().top` on a phone, and `innerWidth` less the box's `left`
for the landscape rail. In `rowBoundaryPeek` the box's bottom is past the edge too, so the reserve
under a row has to come from the screen's height. `data-dragging` at `:86` is gone; `activeSnap`
changes only at a rest, so nothing needs it.

`scripts/observe/demo/live-session-mobile.mjs:289` waits on `--detent-t`. It still works, and it now
turns only when the sheet has stopped, so the settle wait after it can go.

On an upright phone a pull down on the controls at the full rung stays with the controls, because of
the `overscroll-behavior: contain` at
`demo/components/instrument/pane/ControlsPaneWrapper.css:72` and `:212`. Glass no longer sets it
on the region's own children, so delete both if the pull should lower the sheet.

Would you open the landscape rail once it's in? It is the only sheet with detents on a side edge I
know of. It drags sideways on the same scroller, from its grip and its head as now, and its close
button and its controls stay by the screen's edge all the way between rungs.

Thanks,
Mike

## daraksha

Hi all,

One word for glass-ui 12: at `src/palette/PickerDrawer.vue:95`, `'right'` becomes `'end'`.
In your Arabic and Urdu pages `end` is the left edge. If the picker should come from the right
there too, write `dir === 'rtl' ? 'start' : 'end'` with whatever holds the page's direction.

On a phone the picker and the leaf at `src/veil/pages/Leaf.vue:70` can now be pulled down to
close, as the grip suggests, past half their height or with a flick. I built the picker from its own
shape, with the frame in it and your `overscroll-behavior: contain` on every box
(`src/palette/PickerDrawer.vue:161`), and it closes from its head and from the frame. Nothing in it
has to change for that.

Would you try two things on a phone? One is the colour field, which keeps its own drags if its box in the
frame has `touch-action: none`. The other is a drag that starts on the frame. The slice's page is on
another origin, so the sheet can't hear the finger there and goes by its own movement. With a mouse
attached it can't tell the two apart, and such a drag goes back.

Thanks,
Mike

## gaggle

Hi all,

In glass-ui 12 a sheet's `side` is `start` or `end`. `'right'` becomes `'end'` at
`dashboard/src/App.vue:108`, `dashboard/src/parts/ItemSheet.vue:87`,
`dashboard/src/shell/FeedSheet.vue:26` and `dashboard/src/views/gaggle/SendsDrawer.vue:108`, which
has the same line on `tranche-c`. If you still build the prototypes, they are
`dashboard/proto/F0/App.vue:332`, `dashboard/proto/F1/App.vue:795`,
`dashboard/proto/F5/App.vue:576`, `dashboard/proto/F6/RecordSheet.vue:26`,
`dashboard/proto/M/App.vue:960`, `dashboard/proto/R/page/Page.vue:1132` and
`dashboard/proto/kit/Specimen.vue:619`. The selector `[data-side="right"]` at
`dashboard/src/parts/ItemSheet.vue:163` matches nothing after that. The line under it already
covers the case, so delete it.

The report's popup may get simpler. A bottom sheet shorter than its detent now rests at its own
height, which is what `fitSheet` works out (`dashboard/src/report/page/PopupHost.vue:62`). I would
try `[0.5, 0.92]` for both lenses without it. If you keep it, know that two detents that come out within
44 px of each other are one stop, and `update:detent` reports the higher.

At its full height the popup's record keeps a pull down for itself, by the
`overscroll-behavior: contain` at `dashboard/src/report/styles/popup.css:139`. Delete it if a pull
from the record's top should lower the sheet. Your other sheets, with `scroll`, do that now.

Thanks,
Mike

## Home Assistant

Hi all,

A sheet's `side` is `start` or `end` in glass-ui 12, in place of `left` and `right`. Your sheets
stand on the bottom edge now (`frontend/src/tiles/sheet.ts:389`), so nothing changes there. If a
branch of yours still has `side: "right"`, it becomes `side: "end"`.

You asked for a sheet whose grip alone drags. I've gone the other way, and I'd rather say so than
leave the request open. The phone sheet is a native scroller now, and the browser gives it every drag
that nothing under the finger can take. To keep a drag on the body or the header from it, glass
would have to listen to every touch and cancel it, which is what the scroller is there to end. So
there is no setting for the grip alone, or for the grip and the header. At the full detent,
`overscroll-behavior: contain` on your own scroller keeps a pull there from moving the sheet, and
yours has it (`frontend/src/tiles/css/sheet.css:118`). In Safari it holds only while there is
something to scroll. Your second point is met without a setting: the sheet
takes only vertical drags and captures no pointer, so a swipe from the screen's edge is the
app's.

A held sheet can stay up now as well. When it is dragged shut and `open` stays true, it goes back
to the stop it left, so `closeAsked` (`frontend/src/tiles/sheet.ts:226`) is needed only if you want
the close remembered.

`ladderOf` (`:92`) can probably go. A sheet shorter than its detents rests at its own height, so
`DETENTS` alone should do. If you keep it, one line has to change. The sheet is as long at half as
it is at full, with its lower part past the edge of the screen, so at `:214` take
`window.innerHeight - plate.getBoundingClientRect().top` in place of the plate's height. Your
`bottom` and `max-block-size` for the keyboard (`frontend/src/tiles/css/sheet.css:84`) still work,
and the sheet glides up to it.

Thanks,
Mike

## speedtest

Hi all,

One word for glass-ui 12: `side="right"` at `src/components/dashboard/ResultDetailSheet.vue:27`
becomes `side="end"`.

The map controls (`src/components/dashboard/DashboardMapControls.vue:39`) keep their three
detents. On a phone a finger anywhere on them moves the sheet now, not only one on the grip or the header, and the
controls scroll once it is fully up.

Thanks,
Mike

## parkway

Hi all,

You wrote in `src/components/board/useSheetGesture.ts:17` that the file goes when glass settles the
sheet's drag against the list by itself. In glass-ui 12 it does, by the rule you describe: below
the top detent every drag moves the sheet, and at the top the list scrolls and a pull from its top
brings the sheet down.

So the file has to go. Its `preventDefault()` on `touchmove` (`:66`) would stop the new sheet from
moving at all. With it go the import at `src/App.vue:37`, the call at `src/App.vue:134`, the
`overflow-y: hidden` rule at `src/App.vue:542` and `tests/unit/sheet-gesture.spec.ts`.

The two drawers change a word each: `side="left"` at `src/App.vue:239` becomes `side="start"`, and
`side="right"` at `src/App.vue:266` becomes `side="end"`. Your `left` and `right` insets for them
still work.

One addition, or the map will stop refitting to the phone sheet. `useOcclusion`
(`src/App.vue:130`) measures again when the sheet changes size or runs a transition, and between detents
it now does neither: the browser scrolls it. The detent is reported when the sheet has stopped, so measure then:

```ts
const phoneCover = useOcclusion("sheet-phone", phoneEl, "bottom", stage, p);
watch(() => drawers.detent, () => phoneCover.remeasure());
```

The cover itself is right as it is, since it is taken from the box's top.

Thanks,
Mike
