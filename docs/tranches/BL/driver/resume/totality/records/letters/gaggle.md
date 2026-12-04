Notes from glass for Gaggle that should have gone with 11.2.0's first and third candidates: DataTable's cards and scroller, tooltips, dialogs and the dock's hover wait.

Hi,

These should have reached you when 11.2.0's candidates went up (rc.3 is under `next` now), and they didn't go. I read your site branch, whose dashboard pins glass 11.1.1. Nothing here changes until you move that pin to 11.2.0.

**DataTable.**
- The Ledger (`parts/Ledger.vue`) is a selectable, responsive DataTable. Under 640 px its cards change role and markup: they were a `listbox` of `option`s and are now a `grid` with a header row and one row per card. Each card keeps `aria-selected`, and now keeps the `aria-rowindex` your `get-row-index` gives it (11.1.1 dropped it on the cards). The `dl`, `dt` and `dd` inside a card are gone: each field is a `.data-table-card-field` holding a `.data-table-card-label` and a `.data-table-card-value`. `.data-table-card` and `.data-table-card-fields` stay, so your report stylesheet's rule that hides a reach row's fields, and the capture scripts that count cards, keep working. The cards sit 4 px further in. The run view's day and stock tables change the same way.
- The Ledger sits in your `InfiniteScroll` with no block size, so it stays as tall as its rows and the page scrolls it, as today; so does the sends drawer's table. A table wider than its track now scrolls sideways inside it instead of widening the track, and while it's scrolled its first column holds at the edge on the card's ground.
- One rule of yours meets that held first column. `report/styles/page.css` (line 328 on the site branch) gives every cell of the reach row `position: relative`, outside any layer, so it wins over glass's layered `position: sticky`: in a report table scrolled sideways, the reach row's first cell would scroll away while every other row's stays. If your F2 table can get wider than its frame, writing that rule for the reach row's other cells only (`td:not(:first-child)`) keeps the row together.

**Tooltips and dialogs.** The dashboard's tooltips keep 16 px from the screen's edge, and its dialogs take their centring from glass's stylesheet; they open where they did.

**The dock's hover wait.** Your site shell's dock mounts open and opens again on hover after it folds, so it now waits for the pointer to move inside it: a page scrolled under a resting pointer no longer opens it. On `site-r-w5` the report's page dock takes the same wait under a mouse. `DayHero` draws its underline with `handLine` and `strokeRibbon`, not the HandMark component, so it doesn't change. If a Playwright test hovers the dock as the page's first pointer action, add `await page.mouse.move(5, 5)` before the hover.

If anything here looks wrong against what you see, tell me and I'll check it.

Thanks,
Mike
