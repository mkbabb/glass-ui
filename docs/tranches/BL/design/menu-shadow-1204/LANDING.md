# A surface's own trigger closes it in a shadow root: landing

Written 2026-12-05 from 00:52 by this Mac's clock, by `claude-opus-5-5`, and corrected in a
second round from 03:05. Nothing on any branch was changed, staged or committed. The cause,
the list of surfaces and every reading are in `ROOT.md`; the notes to each site are in
`SITES.md`.

## What the second round changed

- **A finger (the blocking item).** The first round said a finger never set this off and
  that the fix leaves touch unchanged. For a `Dialog` or `Sheet` with `modal={false}` whose
  content is in `body`, that was wrong in Chromium: the tap's focus on the trigger read as
  outside. ROOT and SITES now say what was measured, and the browser test's touch block
  covers all four surfaces in all three places. The source didn't change. Making the new
  cases bite took one more finding: with the spring on, the default, reka's own outside
  press closed the surface again within the tap, so the tap ended closed on the base too;
  the reopen stood only with `motion="off"`, so the touch block runs the Dialog and Sheet
  that way (ROOT, "The cause").
- **The spring.** The press cases now run the Dialog and Sheet on their default spring; the
  first round's fixture had turned it off.
- **Closed shadow roots.** ROOT, SITES and the reka note now say open shadow roots, and
  ROOT's list of surfaces names the closed root as not cured.
- **The cut.** The patch is cut on `90cb12268`, the head as it stands, so its index lines
  name that commit's blobs and every hunk lands with no offset. The stack is read again
  there, with the rows as they stand now, and ROOT's dock line is `:529`.
- **Notes.** ROOT now names why the focus half holds (reka's wait is two microtasks) and
  what a right press does.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `rows/menu-shadow-1120.patch` | `b8400c52838420ee0df11c60e4c20efc4d144e3dedb5aaf737949df1e997629d` | 15,795 | `release/11.2.0` as it stands, `90cb12268` (read at 03:05), where it's cut: every hunk applies with no offset or fuzz |

`git apply` from the repo root. The patch changes source and tests only; `CHANGELOG.md` and
`.bundle-ratchet` are left alone so it can't collide with another row's entry or rebind, and
the changelog line is below. It doesn't apply to `release/11.1.2` as it stands (that line's
`SheetContent.vue` imports differ), so an 11.1.5 would need its own cut; I haven't made one.
The first round's cut (`9c00a713`, kept as `readings/r1-menu-shadow-1120.patch`) has the
same source; only the two browser-test files differ.

Eight files, 254 lines in and 1 out. The source is five files, 25 lines in and 1 out:

- `src/components/_shared/overlay/outside.ts` (+12): `keepTriggerPress(event, trigger)`,
  which cancels an outside event whose original press has the trigger on its composed path,
  and leaves an event with no original press alone. Seven of the lines are its doc comment
  and a blank.
- `src/components/_shared/overlay/index.ts` (+6 −1): the barrel exports it, one name to a
  line now that the line would pass 88 columns.
- `src/components/_shared/overlay/leaving-popper.ts` (+3): `outside()` calls it first with
  the root's own trigger, so `DropdownMenuContent` and `PopoverContent` take it unchanged;
  one line of the doc comment says so.
- `src/components/dialog/DialogContent.vue` and `src/components/sheet/SheetContent.vue` (+2
  each): the name in their overlay import, and `@interact-outside` calling it with the
  dialog root's trigger.

The tests:

- `tests/components/_shared/trigger-press.browser.test.ts` (+141) with its page,
  `trigger-press.fixture.ts` (+70). It's a browser test in the repo's own form (Playwright
  from Vitest, `*.browser.test.ts`, so `npm test` and CI skip it and `npm run test:browser`
  runs it). Its page is the fixture, built by Vite in memory in `beforeAll`, with no
  stylesheet: reka places each plate inline, and the touch layer's box is inline. It mounts
  each of the four surfaces in three places (on the page; in an open shadow root with the
  content in a layer inside it; in an open shadow root with the content in `body`) and, with
  Playwright's own mouse and touch, checks three things in 36 cases:
  - a press on the open trigger closes it, it's still closed 300 ms later, and a third press
    opens it (12 cases), the Dialog and Sheet on their default spring;
  - a press beside the trigger in its own tree, and one on the page outside the host, each
    close it (12 cases);
  - a tap on the trigger of a surface a tap opened closes it, and it stays closed (12
    cases), the Dialog and Sheet with `motion="off"`, where the tap's reopen stood on the
    base.
- `tests/components/_shared/leaving-popper.test.ts` (+18): one happy-dom case, so CI also
  holds the rule. An outside event whose path holds the trigger is cancelled, and one whose
  path doesn't is left alone. It fails with the tests alone and with the mutant, and passes
  with the patch (`readings/r2-ht-unit.txt`, `r2-hp-unit.txt`; the mutant in `hm-unit.txt`).

`GLASS_BROWSER=webkit` runs the browser test in Playwright's WebKit; with nothing set it
runs Chromium, as `scripts/release.sh` does, so a release run should add the WebKit line by
hand, and so should a reka-ui bump (ROOT, "The cure"):

```sh
npm run test:browser -- tests/components/_shared/trigger-press.browser.test.ts
GLASS_BROWSER=webkit npm run test:browser -- tests/components/_shared/trigger-press.browser.test.ts
```

Here both went through `guarded`, and WebKit through `guarded --exclusive webkit`.

## Readings

The full tables are in `ROOT.md`. On `90cb12268`, with the patch as cut, on reka-ui 2.10.1:

- with the tests alone, the browser test fails 10 of its 36 cases in Chromium: the 8 press
  cases in a shadow root, and the Dialog's and Sheet's touch cases with the content in
  `body`. In WebKit it fails the 8 press cases. With the patch it passes all 36 in both
  engines (`readings/r2f-*`);
- the unit suites over the surfaces the patch touches (51 files) pass 370 and fail 1, the
  new happy-dom case, with the tests alone, and pass all 371 with the patch;
- the src type check is clean, and the tests' type check has only the two errors the
  first round read without the patch (a smoke test that needs a built `dist`).

The first round read the same cause and cure on `76414be25` and `7985347cf` with the first
form of the test (30 cases): 8 failed with the tests alone and all passed with the patch,
in both engines on reka-ui 2.10.1 and 2.12.0, and in Chromium on 2.11.0; in WebKit on
2.11.0 it read the patch alone, which passed. The mutant, whose helper tests
`contains(event.target)` as reka does, failed the same 8. The source hasn't changed since,
so those readings stand for it.

Nothing was refused or stopped; one Chromium run waited for headroom and then ran. Every
tree was deleted once its readings were taken, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`.

## The stack (rc.5)

`tools/stack2.sh` lays each row's patch on a scratch archive of `90cb12268`, alone and with
this patch in both orders. It was read at 03:08 and again at 03:17 with the final cut
(`readings/stack-90cb12268.log` holds the second; the first, on the cut before the last
change to the browser test, read the same row by row). Each
patch is named by its sha256's first 16, as it stood at that read:

| row | patch | sha256 (16) | shares a file with this patch | on `90cb12268` |
| --- | --- | --- | --- | --- |
| the detented sheet slides in and out whole | `sheet-rows/cure.patch` | `5d200f87f8275a43` | `SheetContent.vue` | landed (`6c1f96f17`) |
| a dock fades instead of cutting under Reduce Motion | `dock-rail/rows/GM-12.patch` | `d9774934a93c6046` | none | landed (`a763218bb`) |
| the dock's capsule | `capsule-slot/rows/M-26.patch` | `744e3df20877e883` | none | landed (`a3201a55f`) |
| atlas's minor rows (the spring's step, the Dialog's origin) | `atlas-minor/cure.patch` | `20a8344d45f72f46` | `DialogContent.vue` | landed (`a3ef59df9`, `4db900890`, `76414be25`) |
| a dock trigger opened by touch lets go of its press | `dock-press-1204/rows/press-1120.patch` | `bb4a4d2bdb597253` | none | landed (`90cb12268`) |
| opening a dock moves no persistent seat | `atlas-relay-1204/rows/G-1.patch` | `33a13d4718a21205` | none | queued: applies alone, over this patch and under it |
| the dwell fold | `dock-linger/cure.patch` | `7ab178e10142c847` | none | queued: applies alone, over this patch and under it |
| the caption floors at 14 px below 768 px | `run-mark-1205/rows/gr-1-1120.patch` | `9f4c92d59559d64e` | none | queued: applies alone, over this patch and under it |
| the run mark marks only a seat | `run-mark-1205/rows/r68-1-1120.patch` | `bee5177321d8f4c2` | none | queued: applies alone, over this patch and under it |

The four queued rows applied one after another on `90cb12268` with this patch over them or
under them, and both orders gave the same tree (`37c589fc`), which keeps each of this patch's
lines. None of the four shares a file with it. The two landed rows that share a file with it
are under the patch as cut, so their hunks are its context now.

## The bundle ratchet

Not measured. The patch adds a function with a three-line body and three calls to it, so
the packed size grows by well under a kilobyte. The commit that lands it measures the tree
it lands, as the other rows' rebinds did.

## Semver

A fix in a minor's candidate. No export, prop, event or type changes: `keepTriggerPress`
lives in `_shared/overlay/`, which the package doesn't export. The focus change on a page in
WebKit is a change of behavior inside the fix.

## For the changelog

**11.2.0-rc.5** (under Fixes):

- **A menu, popover or non-modal sheet in a shadow root closes on its own trigger.** Inside
  an open shadow root, a mouse press on the trigger of an open `DropdownMenu`, `Popover`, or
  `Dialog` or `Sheet` with `modal={false}` closed it as the button went down, and the
  trigger's click opened it again, so the trigger could open it but never close it. reka-ui
  reads the press's target from the document, where a press inside a shadow root lands on the
  outermost host, so the press counted as outside. glass now reads the press's composed path:
  a press that passed through the trigger closes the surface once, on its click, and a press
  anywhere else, inside the shadow root or out, still closes it. In Chromium a tap on such a
  `Dialog` or `Sheet` did the same when its content sat outside the shadow root, through the
  focus the tap gives the trigger, and that's fixed too. In WebKit, which doesn't focus a
  button you click, closing a menu or popover with its own trigger now leaves focus on the
  trigger, where Chromium already put it.

## A note for reka-ui (draft; not sent)

The orchestrator decides whether this goes. It's written as a GitHub issue.

> **Title:** Dismissable layers test their trigger with `event.target`, which a shadow root
> retargets to the host
>
> Hi,
>
> Thanks for reka-ui. We build a Vue design system on it, and one of the sites that uses it
> is a Home Assistant dashboard, whose cards render inside open shadow roots. There a mouse
> can open a `DropdownMenu` from its trigger but can't close it: the second press closes the
> menu on pointerdown, and the trigger's click opens it again about 130 ms later. The
> Popover and the non-modal Dialog do the same. We see it on 2.10.1, 2.11.0 and 2.12.0, in
> Chromium and in WebKit.
>
> The cause is one pattern in several places. `usePointerDownOutside` and
> `useFocusOutside` listen on the owner document and read `event.target`, and
> `handleAndDispatchCustomEvent` dispatches the outside event on that target. For a press
> inside a shadow root, a listener on the document sees the target retargeted to the
> outermost host, so every `contains(event.target)` that follows is false:
>
> - `DropdownMenuContent`: `triggerElement.contains(event.target)` (and, in 2.12.0, the
>   focus branch's `target.contains(trigger)`, which doesn't cross into a shadow root);
> - `PopoverContentNonModal` and `DialogContentNonModal`: `triggerElement.contains(target)`;
> - `DrawerContent`: the same;
> - `ContextMenuContent`: `event.target === triggerElement` for a right press;
> - `MenuSubContent`: `event.target !== subContext.trigger` on focus outside;
> - `ComboboxContentImpl`: `parentElement.contains(target)`;
> - `TooltipContentImpl` with `disableClosingTrigger`;
> - and the layer itself, in `isLayerExist` (`target.closest('[data-dismissable-layer]')`)
>   and the branch test, so a press inside a nested layer that sits in a shadow root would
>   read as outside its parent.
>
> We measured the menu, the popover and the non-modal dialog; the rest are the same read,
> found in the source. The focus half bites too: in Chromium, which focuses a tapped
> button, a tap on a non-modal dialog's trigger in a shadow root, with the content in
> `body`, reads as a focus outside, so the dialog closes and the tap's click opens it again.
>
> To reproduce: render a `DropdownMenu` inside a custom element with an open shadow root,
> click the trigger to open it, and click the trigger again.
>
> What fixed it for us is reading the press's composed path, which holds every node the
> event crossed, through every open shadow root (a closed root still hides its nodes, so
> nothing outside it can tell). It's only there while the event is being dispatched, which
> is when a mouse press's handlers run, and when `useFocusOutside`'s two `nextTick`s
> resolve, inside the `focusin`'s dispatch. A touch press waits for the
> click, so its path would need to be captured at pointerdown and carried in the event's
> detail, for instance as `detail.path`; then each test above becomes
> `path.includes(trigger)` (or `path[0]` in place of the target). Would a PR in that shape
> be welcome?
>
> Thanks,
> Mike

Thanks,
Mike
