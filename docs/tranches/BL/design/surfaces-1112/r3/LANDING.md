# Surfaces lane, round 3: landing

Every patch is source and tests only (row 86 is a README) and applies with `git apply` from the repo root. The base is release/11.2.0 at `49cc730ea`, read at 06:20 and again at 06:53. Each patch applies there alone, and all eleven apply stacked in the order below (`readings/r4/stack4-final.txt`). The readings behind each state are in ROOT.md. Round 2's records are in `r2b/` (second pass) and `r2a/` (first pass), round 1's in `r1/`; round 2's copies of the three patches this round changed are in `readings/r4/*.round2.patch`.

## The patches

| row | patch (sha256, bytes) | state | stacks with |
| --- | --- | --- | --- |
| 85 | `r85.patch` (`3bc0dd7c…`, 31,324) | **ready to land.** Changed this round: the shadow root is read without the DOM's constructors, so a Dialog or Sheet renders on a server as it does on the base (the critic's item 1): closed, it renders; open, it throws on the base too, for a cause routed below. The suite's server-render test is red on round 2's patch and green here and on the base. The shadow-root hide, focus and leave read as round 2 in both engines at both forms; Home Assistant's own test passes. | MB-08: does not meet it. |
| 71 | `r71.patch` (`635ea815…`, 2,159) | **ready to land.** Unchanged. A site's own inline overlay drawn above a short sheet's top is cut at the plate's top (the critic's should-fix); SITES says so. Lands with row 65 for the tall sheet. | — |
| 68 | `r68.patch` (`786bedd6…`, 16,217) | **ready to land.** Changed this round: the home-bar pad counts in the detented floor and the `scroll` region's bound (the critic's item 2), and the gap is read again while the sheet is open (item 3): on the window's resize and the visual viewport's resize and pan, on the frame they move the plate, and by an observer on a strip along the sheet's edge for any other move, one frame later. Green here: the floor cell in Chromium at 390 and 1440 with a 34 px home bar, and the keyboard cells and the critic's "c2 lift" in Chromium and WebKit at both forms. Red on the base everywhere, and on round 2's patch in Chromium (the floor at both forms, the keyboard at 390). | MB-08: one line in `SheetContent.vue`, keep `data-flush`. |
| 203 | `r203.patch` (`200cf0db…`, 7,345) | **ready to land.** Unchanged. Lands before MB-08. | MB-08: sheet-rows' `rows/mb-08.over-r203.patch` is cut over it. |
| 167 | `r167.patch` (`7a7a8359…`, 9,261) | **in review with sheet-rows.** Changed this round: the move that crosses the 6 px slop moves the sheet (the critic's should-fix). The patch still changes one test sheet-rows landed (`sheet-detents.test.ts`, the header's bare surface), as round 2 said. | MB-08: two hunks in `detents/use.ts` (`startDrag`). |
| 64c | `r64c.patch` (`c69c8c52…`, 2,324) | **routed with LF-9**, as round 2: the orchestrator rules whether a plate that frosts by itself where the band cannot stand meets the no-masking rule. | apart from every other patch. |
| 65 | `r65.patch` (`367607a8…`, 3,985) | **ready to land.** Unchanged. Lands with row 71. | — |
| 67 | `r67.patch` (`7f808f2a…`, 1,267) | **ready to land.** Unchanged. | — |
| 218 (b) | `r218.patch` (`f68d8268…`, 862) | **ready to land.** Unchanged. | — |
| 86 | `r86.patch` (`3b46c9b6…`, 1,164) | **ready to land.** Unchanged. | — |
| LF-2 | `lf2.patch` (`a8b4de66…`, 2,582) | **in review, the owner's look**, as round 2. | apart from every other patch. |
| 202 | none | **closed as read**, as round 2. | — |
| 218 (a), 200, 205, 72, L6 | none | as `r2a/LANDING.md` placed them. | — |

## Order

On `49cc730ea`: 85, 67, 65 with 71, 68, 203, 167, 218, 86; then 64c once LF-9 is ruled, and LF-2 once the owner picks. Each also applies alone.

## MB-08

As round 2 named it. Row 203 lands first; sheet-rows' `rows/mb-08.over-r203.patch` (`71c5bb4b…` at 07:06) goes over it. Over this round's whole stack it meets two rows (`readings/r4/mb08-over-stack4.txt`):
- `SheetContent.vue`, the attribute pair: MB-08 drops `data-past-edge`; keep row 68's `data-flush`. Row 68's new gap block, listeners and observer do not meet it.
- `detents/use.ts`, two hunks: row 167's armed press beside MB-08's `takeOver(); spring?.stop();`, which move into `beginDrag`, where the press becomes a drag.

So if rows 68 and 167 land first, MB-08 is re-cut over them in those two places; if MB-08 lands first, those two are re-cut here over it.

## Routed this round

- **An open Dialog or Sheet rendered on a server throws on the base** (`window is not defined`): the modal shortcut barrier's immediate watch calls `suspendShortcuts()`, and the shortcut registry reads `window` on its first use (`composables/keyboard/useKeyboardShortcuts.ts:351`). Not row 85's (the base throws the same). A fault with no API, one guard in the registry. Routed to the orchestrator as a new 11.2.1 row; nothing built here.

## What they stack with

- **phone-register** and **sheet-rows' G-HS-3 and G-HF-SCROLL-1**: in the base, as round 2.
- **sheet-rows' MB-08**: above.
- **The slider lane:** `149-touch-intent.1120.patch` applies over the stack.
- **Dock-rail:** GM-8 is on the head (`64ba4a8df`); no other dock-rail or Blob patch touches a file here.
- **The train on the head:** `trees/st4` is the base with all eleven. Its cells are green in Chromium and WebKit at 390 and 1440 but for one, in every run: "c2 clip", row 71's inline overlay. Units: 275 of 275 on the rows' folders and the overfit gate. The source typecheck is clean.

## Trees

At the round's end `trees/b4`, `trees/st4`, `trees/r85-4`, `trees/r68-4`, `trees/r167-4` and `cache/vite-b4`, `cache/vite-st4` are deleted and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`; each is a `git archive` of `49cc730ea`, with the patches above where named.

## Not reached

As round 2 routed them (ROOT.md, "Rows not reached").
