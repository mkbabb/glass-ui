# A touch-opened dock trigger lets go of its press: landing

Build seat, round 2, 2026-12-05 from 00:25 by this Mac's clock, `claude-opus-5-5`. Nothing on
any branch was changed, staged or committed. The cause, the cure and every reading are in
`ROOT.md`; what each site sees is in `SITES.md`.

## The patches

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `rows/press-1120.patch` | `bb4a4d2bdb597253f71547a6558728be2ac588088725b6e02140713a75027915` | 6,811 | `release/11.2.0` as it stands: `7985347cf`, which `v11.2.0-rc.4` tags (read at 00:26 and again at 01:17) |
| `rows/press-1112.patch` | `bb4a4d2bdb597253f71547a6558728be2ac588088725b6e02140713a75027915` | 6,811 | `release/11.1.2` at its head, `7d760cd54` (11.1.4's ratchet rebind), for an 11.1.5 |

The two files are the same bytes: `useDockClickIntegrity.ts` has not changed since 10.1.5 and
the keepalive test not since 11.1.0, so both blobs are the same on both heads (`3f4779dc30`,
`7c9bd63174`). `git apply` from the repo root. The patch changes source and one test file
only; `CHANGELOG.md` and `.bundle-ratchet` are left alone so it does not collide with another
row's entry or rebind. The changelog lines are below.

Round 1's cut (`5d63e5d2…`, 4,887 bytes) is replaced. This cut adds one rule to the guard, a
press that lifts off the dock retires its keepalive, and pins it and the lift in the test.

Files (2; 81 lines in, 3 out):

- `src/components/dock/composables/useDockClickIntegrity.ts` (+22 −2):
  - `pressPointer`, the press's pointer while it is down;
  - `onPointerUp`, one `pointerup` listener on the root's document in the capture phase, laid
    and removed with the root's own `pointermove` listener. It forgets the press's pointer,
    and when that pointerup's composed path does not hold the root, it retires the keepalive;
  - the pointerdown capture records the pointer;
  - the fold's watch arms the keepalive only while that pointer is down.

  Four of the added lines are comments.
- `tests/components/custom/dock/GlassDock.press-keepalive.test.ts` (+59 −1):
  - the mount returns its dock;
  - the case that keeps the origin live through its click now lifts the press on the dock
    before the click, and checks that the keepalive holds across the lift;
  - a new case: a press that folds the dock and lifts off it retires the origin, and nothing
    activates;
  - round 1's two cases: a fold after the press has lifted, with its click on a layer outside
    the dock, and with no click at all.

  On the base, the three new cases fail and the other three pass
  (`readings/r2-unit-b20-testonly.txt`). On the cure all six pass (`readings/r2-unit-c20.txt`,
  and `readings/r2-unit-c12.txt` on 11.1.2). A mutant that retires the keepalive at every lift
  fails the lift check and nothing else (`readings/r2-unit-mutant-lift.txt`). The base, cure and
mutant reads on 11.2.0 were taken before a two-line edit to one comment in the test (it now
says "Playwright's WebKit"); the 11.1.2 read, the suites and the stack ran on the final bytes.

## The stack (rc.5)

Read at 00:32, and again at 01:17 with the final patch, on `7985347cf` in a scratch tree
(`tools/stack.sh`, `readings/r2-stack.log`), each row at the sha given (the file's sha256, first
16; the same at both reads). `tools/stack.sh` names each row's file:

| row | sha256 (16) | touches the dock | with this patch |
| --- | --- | --- | --- |
| the detented sheet's travel and close | `5d200f87f8275a43` | no | applies on the head alone and over this patch; no shared file |
| a dock never cuts under Reduce Motion | `d9774934a93c6046` | yes: `GlassDock.vue`, `dockMorphMeasure.ts`, `useDockMorph.ts`, `useDockSpring.ts`, `layers.css`, `morph.css`, `run.css`, the README | applies alone and over this patch; no shared file. It leaves the keepalive's rules in `layers.css` and the guard's wiring in `GlassDock.vue` as they are |
| the capsule slot (re-cut at 00:12) | `744e3df20877e883` | yes: `GlassDock.vue`, `useDockState.ts`, `useDockRun.ts`, `dockMorphMeasure.ts`, `capsule.css`, `index.css` and its tests | does not apply on the bare head; it applies in rc.5's order over the rows before it, and this patch applies over it, or under it with the same tree. No shared file. See below |
| atlas's table, detent clock and dialog rows | `20a8344d45f72f46` | no | the detent clock needs the sheet row, so they do not apply on the bare head; it applies in rc.5's order; no shared file |
| opening a dock moves no persistent seat (the persistent room) | `33a13d4718a21205` | yes: `run.css`, `dockMorphMeasure.ts`, the README and its tests | applies alone and over this patch; no shared file |
| the dwell fold | `88a75ae8c32ff9b0` | yes: `useDockState.ts`, `useDockShellProps.ts`, `constants.ts`, the README and its tests | applies alone and over this patch; no shared file. It changes when an idle dock folds, not what a fold keeps |

In rc.5's order (the sheet row, the reduced-motion fade, the capsule slot, atlas's rows, the
persistent room, the dwell fold) every row applies, and this patch applies over all of them.
Laid first, with the same rows over it, it gives the same tree (`d9bfaa6d`). No row touches
`useDockClickIntegrity.ts` or the keepalive test.

**The capsule slot and this patch.** The capsule slot lands under this patch or beside it, in
either order, and the two share no file. Its capsule rules read `:has(.is-press-keepalive)` to
lift the run's clip mid-morph while a pressed seat is kept alive through a fold. With this patch
that class appears only for a fold made while the press is down, and leaves at the press's click
or cancel or as soon as it lifts off the dock, so the capsule's clip lift follows the same rule
and no longer hangs on a press the dock never saw end.

**The shadow-root menu fix** (queued at 23:14) had a draft patch at 01:17, while its build
round runs (`menu-shadow-1204/rows/menu-shadow-1120.patch`, `6e7bda36e46c559e`). It
touches the shared interaction helper, the leaving popper, `DialogContent.vue` and
`SheetContent.vue`, and no file of this patch. It applies on the head and over this patch.
Over rc.5's stack it stops at `SheetContent.vue`, which the sheet row also changes; that is
for those two to settle, not this patch.

The dock's unit suite and the src type check over the stack, both through `guarded`:

| tree | the dock's unit suite (`tests/components/custom/dock`, two workers) | src type check |
| --- | --- | --- |
| the cure on 11.2.0 (`c20`) | 36 files; 327 passed (the base's 324 and the three new cases), 1 expected fail, 1 skipped | clean |
| rc.5's rows with this patch (`stk`) | 39 files; 377 passed, 1 expected fail, 1 skipped | clean |

**For 11.1.5**: `release/11.1.2` has no other dock row waiting, so `press-1112.patch` goes on
its head alone.

## The bundle ratchet

Not measured. The patch adds a variable, a seven-line listener and one condition to the guard,
so the packed size grows by well under a kilobyte. The commit that lands it measures the tree
it lands, as the slider press's rebind did.

## Semver

A fix in a minor's candidate and in a patch release. No export, prop, event or type changes.
`DockClickIntegrity` and `UseDockClickIntegrityOptions` are unchanged; the composable is
private to `GlassDock`.

## For the changelog

**11.2.0-rc.5** (under Fixes, dock):

- **A dock trigger opened by touch lets go of its press.** On a touch screen, after you tapped a
  dock's menu or list trigger, the next fold of the dock (a pick that folds it, a scroll, its
  idle wait or a press outside) could leave that trigger drawn at full strength, and pressable,
  beside the folded dock until your next press on the dock. Since 11.1.2 the tap's click goes
  to the clear layer a touch-opened menu lays over the page, or is never sent, so the dock never
  saw the press end. A dock now keeps a pressed control drawn through a fold only when the dock
  folds while that press is still down, and lets it go at the press's click or cancel, or as
  soon as the press lifts off the dock. Two older mouse cases are fixed with it: a press dragged
  off a dock and released there no longer leaves its control drawn after the next fold, and a
  press that folds the dock and is released off it no longer leaves the dock's other seats dead
  to a press.

**11.1.5** (Fixes):

- **A dock trigger opened by touch lets go of its press.** On a touch screen, after you tapped a
  dock's menu or list trigger, the next fold of the dock could leave that trigger drawn at full
  strength, and pressable, beside the folded dock until your next press on the dock (11.1.2 to
  11.1.4). A dock now keeps a pressed control drawn through a fold only when the dock folds
  while that press is still down, and lets it go at the press's click or cancel, or as soon as
  the press lifts off the dock. A mouse press dragged off a dock and released there no longer
  does the same, and a press that folds the dock and is released off it no longer leaves the
  dock's other seats dead to a press.

Thanks,
Mike
