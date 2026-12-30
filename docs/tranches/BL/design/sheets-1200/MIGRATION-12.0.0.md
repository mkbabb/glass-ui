## 12.0.0

### Sheets

- **`SheetContent`'s `side` takes `start` and `end`** in place of `left` and `right`. `top` and
  `bottom` are unchanged and the default is `end`.

  | 11 | 12.0.0 |
  |---|---|
  | `side="right"` | `side="end"`, or no `side` |
  | `side="left"` | `side="start"` |
  | `[data-side="right"]`, `[data-side="left"]` on a sheet | `[data-side="end"]`, `[data-side="start"]` |

  In a right-to-left page `end` is the left edge. To keep a sheet on the right there, write
  `side="start"`. A rule that places the sheet by `left` or `right` still works; `inset-inline-start` and
  `inset-inline-end` follow the page. A Tooltip, a Popover, a menu and a `SelectContent` keep
  `left` and `right`.
- **`v-model:detent` changes when the sheet has come to rest.** It was set as the finger lifted.
  - It is reported once a rest. Code that moves something with the sheet as it is dragged reads
    the plate's box instead of the detent.
  - A detent the page sets is not reported back. Code that waited for `update:detent` after
    setting it runs its next step where it sets it.
  - In Safari before 27.3 a flick past the last detent settles late, and the detent with it.
    Don't put a timer on it.
- **The stops are resolved in pixels.** A sheet shorter than a detent stops at its own height, no
  stop is lower than its head and a line of its body, and stops within 44 px of each other are one. So:
  - Code that measured a sheet's content to compute a detent for it can go. Pass the detents, and a
    short sheet rests at its own height.
  - A reader who comes to rest where two detents are one is reported at the higher. The detent the
    page set stays as it was set until then.
- **Below the top detent a drag anywhere on a bottom sheet moves it**, and nothing in it scrolls up or
  down by a finger. At the top detent the body scrolls. On the other three edges the lists scroll at every detent. Remove a touch listener of your own that divided the
  two: one that calls `preventDefault()` on `touchmove` stops the sheet. An `overflow-y: hidden` of
  your own below the top detent has nothing left to do.
  - Glass writes `overflow-y: hidden` and `overscroll-behavior-y: auto` inline on each box that
    scrolls while the sheet is below its top detent, and takes them off again there. A test that
    reads a list's `overflow` reads it at the top. A key gives the lists back until the next press or
    wheel.
  - The box round the content, `[data-slot="sheet-content-region"]`, has `overscroll-behavior: auto`
    inline, so `contain` in a rule of yours no longer holds it. On a list of your own `contain`
    still holds at the top detent, and in a sheet with no detents: a pull there stays with the list. Delete
    it where the pull should lower or close the sheet. On a start or an end sheet it also stops a
    sideways drag from that list, as `touch-action: pan-y` does.
  - A frame's page that scrolls keeps its drags at every detent. A drag on one of another origin can
    close the sheet only on a device with no mouse, where no key or wheel can be behind it.
- **No option keeps the drag to the grip, or to the grip and the header.** The browser gives a drag
  to the sheet wherever nothing under the finger scrolls. At the top detent,
  `overscroll-behavior: contain` on your own list keeps a pull there from moving the sheet. In Safari
  that holds only while the list has something to scroll. A sideways swipe from the screen's edge is the browser's.
- **A bottom Sheet with no detents closes with a downward drag.** One that must not close by it keeps
  its `open` true in `update:open`, and the sheet goes back.
- **A `wheel` listener that kept the page still behind a sheet can go.** The sheet does that. One
  that stays does no harm: an `@wheel` on `SheetContent` is heard after the sheet's own.
- **The scroll keys are the sheet's where no list can take them.** It calls `preventDefault()` on an
  arrow, Home, End, Page Up, Page Down or Space pressed in it, unless the control in focus uses the
  key or your own code has cancelled it. A key pressed in a component whose shadow root is closed is left
  to that component. A shortcut of yours on `window` for one of those keys checks
  the key and not `defaultPrevented`.
- **What stands round the plate has changed.** From the outside in:
  `[data-slot="sheet"]`, `[data-slot="sheet-scroller"]`, `[data-slot="sheet-carrier"]`,
  `[data-slot="sheet-content"]`. A sheet with detents, or from the bottom, is laid out in the
  scroller:
  - Its own `position` is `static`. `top`, `right`, `bottom`, `left` and `z-index` set on
    `[data-slot="sheet-content"]` are still read, and move the scroller.
  - It is as long as its content, up to its top detent, at every detent. Its lower part is past the screen's
    edge. `getBoundingClientRect().height` no longer says how much of it shows: that is the
    screen's height less the box's `top`.
  - The box round its content, `[data-slot="sheet-content-region"]`, ends on the visible edge at
    every detent. A `max-block-size` of your own on that box has no effect in a sheet with
    detents: set it on the sheet. Code that adds a list's content to the plate's height less the
    list's own takes the screen's height less the box's `top` in place of the plate's height.
  - The plate's `display` is `grid` in a bottom sheet with detents, whatever a site sets.
  - Scrolling the scroller from script doesn't move the sheet: at rest it has one stop to snap to. Set
    `detent`.
  - It does not change size between detents, so a `ResizeObserver` on it, or a listener for its
    `transitionend`, hears nothing there. Watch the detent, and measure when it changes.
  - It is moved by its scroller's scroll and, on the way in and out, by the carrier's `transform`. A test
    that waits for `--detent-t` to stop, or for the plate's own animation, waits for its box to
    hold still.
  - `--detent-t` changes at a rest, not on every frame.
  - The scrim, and the region or, on the other three edges, the plate, carry animations that a scroll plays. They read as `running` at rest, so a
    wait on `getAnimations()` skips those whose `timeline` is not `document.timeline`.
  - `data-dragging`, `min-block-size` and the names that start `--_sheet-` and `--_detent-` are gone
    from the plate.
- **Removed from `@mkbabb/glass-ui/sheet`:** `useSheetDetents`, `sheetSlideTransform`,
  `settleHorizon`, `throwDistance`, `projectRest`, `nearestRung`, `resolveRelease`, `springOmega`
  and the type `ProjectionRow`. A sheet of your own with stops is a `SheetContent` with `detents`, or
  a scroller with `scroll-snap-type`. `scrimOpacity`, `scrimDetentOpacity` and `SidePlacement`
  stay.
