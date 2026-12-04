# Surfaces lane, round 4: landing

Every patch is source and tests only (row 86 is a README) and applies with `git apply` from the repo root. The base is release/11.2.0 at `49cc730ea`, its head at 07:48 (unchanged since round 3), where every cell was read. Each patch applies there alone, and all eleven apply stacked in the order below (`readings/r5/stack5.txt`). At 08:44 the head had moved to `908a3d985` (the slider's three commits and the Blob's and canvases' five); there too each patch applies alone, all eleven stack, and the rows' units pass (`readings/r5/apply-908a3d985.txt`). Of the patches' files only `sheet/detents/use.ts` moved, by a comment. The readings behind each state are in ROOT.md. Round 3's records are in `r3/`, round 2's in `r2b/` and `r2a/`, round 1's in `r1/`; round 3's row 85 patch is kept as `readings/r5/r85.round3.patch`.

## The patches

| row | patch (sha256, bytes) | state | stacks with |
| --- | --- | --- | --- |
| 85 | `r85.patch` (`362045cd…`, 31,692) | **ready to land.** Changed this round: the close watch asks whether the content holds focus across shadow roots (`holdsFocus`), so focus inside a web component in the content goes to the opener on the first leaving frame, in the page and inside shadow roots (the critic's item 1). Round 3's `focusedElement()` is gone. Nothing else in the row changed. | MB-08: does not meet it. |
| 71 | `r71.patch` (`635ea815…`, 2,159) | **ready to land.** Unchanged. Lands with row 65 for the tall sheet. | — |
| 68 | `r68.patch` (`786bedd6…`, 16,217) | **ready to land.** Unchanged. SITES now names daraksha's Leaf desk, which pads for the home bar itself. | MB-08: one line in `SheetContent.vue`, keep `data-flush`. |
| 203 | `r203.patch` (`200cf0db…`, 7,345) | **ready to land.** Unchanged. Lands before MB-08. | MB-08: sheet-rows' `rows/mb-08.over-r203.patch` is cut over it. |
| 167 | `r167.patch` (`7a7a8359…`, 9,261) | **in review with sheet-rows.** Unchanged. It changes one test sheet-rows landed (`sheet-detents.test.ts`, the header's bare surface), as round 2 said. | MB-08: two hunks in `detents/use.ts` (`startDrag`). |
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

Row 203 lands first. MB-08's cuts are sheet-rows' to name: its LANDING gives the current hashes of `rows/mb-08.over-r203.patch` (over the head with row 203) and `rows/mb-08.over-surfaces.patch` (over this lane's nine). The hashes this file named at 06:57 (`71c5bb4b`, `9e4894cc`) no longer apply.
- `SheetContent.vue`, the attribute pair: MB-08 drops `data-past-edge`; keep row 68's `data-flush`. Row 68's gap block, listeners and observer do not meet it, and neither do row 85's changes in that file.
- `detents/use.ts`, two hunks: row 167's armed press beside MB-08's `takeOver(); spring?.stop();`, which move into `beginDrag`, where the press becomes a drag.

If MB-08 lands first, rows 68 and 167 are re-cut over it in those two places.

## Routed this round

- **A non-modal Dialog or Sheet takes focus back to its opener as it unmounts**, even when the person moved focus out of it on purpose: a press or a focus outside dismisses it, focus sits where they put it for the whole exit, and on the frame the content unmounts glass's quiet return (`_shared/overlay/focus-return.ts`, `returnFocusQuietly`) focuses the opener. reka's own non-modal content leaves focus where it went once a person has interacted outside; glass's handler runs first and overrides it. The same on the base and on the cure, in the page and inside a shadow root, in Chromium and WebKit ("r5 outside", ROOT). Not row 85's: the close watch keeps focus outside on every leaving frame. A fault with no API, a few lines in the quiet return; routed to the orchestrator as a new 11.2.1 row, with "r5 outside" (its end asserted) as its witness. Nothing built here.
- **An open Dialog or Sheet rendered on a server throws on the base** (`window is not defined`), as round 3 routed it: one guard in the shortcut registry (`composables/keyboard/useKeyboardShortcuts.ts:351`). A new 11.2.1 row; nothing built here.
- **Row 68's flip is one step.** When a plate reaches or leaves its edge while open, its two corners and its pad change on one frame. Home Assistant, the one site that moves an open sheet, moves it in one step too, so only the move shows. A tween means a transition on the corners and on the pad (a layout per frame) beside the slide's own inline transition; it goes to a later minor. SITES says so.

## What they stack with

- **phone-register** and **sheet-rows' G-HS-3 and G-HF-SCROLL-1**: in the base, as round 2.
- **sheet-rows' MB-08**: above.
- **The slider lane:** on `49cc730ea`, `149-touch-intent.1120.patch` and `M-15-touch-target.1120.patch` apply over the stack; 148 and 150 are in the base; 152 and 219 do not apply to the base either and touch no file here. The slider's touch intent, disabled press and touch target have since landed (`48226de2a`, `0ade24dd8`, `237e9fa69`), and the eleven apply over them.
- **Dock-rail:** `cure.patch` and `rows/GM-12.patch` apply over the stack; GM-4b, GM-5 and GM-8 are in the base.
- **Blob:** rows 122, 124, 127a, 209 and 127d's test apply over the stack; 121, 126, 126b, 127b and 127d are in the base; 127c does not apply to the base either (`readings/r5/siblings.txt`).
- **The train on the head:** `trees/st5` is the base with all eleven; its cells are in ROOT ("The stack").

## Trees

At the round's end `trees/b5`, `trees/r85-r3`, `trees/r85-5`, `trees/st5`, `trees/h5` (the eleven on `908a3d985`) and their Vite caches are deleted and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`; each is a `git archive` of `49cc730ea` (`h5` of `908a3d985`), with the patches above where named. The round 3 critic's `trees/c3-base`, `c3-st`, `c3-one` and their caches, which its own `rm` could not remove, were deleted and logged at 07:51.

## Not reached

As round 2 routed them (ROOT.md, "Rows not reached").

## Landed (orchestrator, 2026-12-04)

Rows 85, 67, 65, 71, 68, 203, 167, 218 (b) and 86 land on release/11.2.0 over 908a3d985, in that order, one commit each. Row 85 carries round 4's critic's holdsFocus test (`critic-r4/holds-focus.test.ts`, as `tests/components/dialog/dialog-holds-focus.test.ts`). Row 68 carries that critic's spec change (`critic-r4/r68-standing-outside.patch`): the standing exits cell's outside press on a top or left Sheet moves to the screen's far corner. 64c waits on LF-9, and LF-2 waits on the owner. SITES no longer lists the single blur, which is 64c's. Its focus line names open shadow roots only. Round 4's critic's other notes stand for the release: the atlas minor's `5-M-4.over-phone.patch` Dialog hunks apply to the base but not over row 85, and the release spec's 'routes · a CommandDialog keeps its list through its exit by pick' is red on the base and the stack alike.
