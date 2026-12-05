# Dock and rail: root

Round 17 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-16 critic (`critique.md`, "Round 16": does not hold, on B1, a `filter` the page writes into a persistent seat's style during the fade, which the fade takes away for good, and B2, a `box-shadow` in the dock root's own style, which the first change under Reduce Motion takes away for good; S1, S2), under the orchestrator's ruling of 19:50: this is GM-12's last round; take the critic's read cure, `readings/critic-r16/alt.diff`, as it reads, with the critic's three unit cases; read B1 and B2 in both engines and the fade's own cells again; name any new case as a residual for 11.2.1's reduced-motion lane unless it is a regression against `b172fbfed` for a site that exists today. Round 16's record and patches are under `r16/`, round 15's under `r15/`, and so on back to `r1/`. This round's tools and readings are under `tools/r17/` and `readings/r17/`. The seat began at 20:38.

**Base.** `release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 20:39 and at 21:03, the round's end: its head is `b172fbfed`, as in round 16, and the newest tags are `v11.1.4` and `v11.2.0-rc.3`. GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`) are in it, each with the patch-id of its row (`readings/r17/stack.txt`). Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`), and its release form `0f76cef5b` is an ancestor of `b172fbfed`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive of `b172fbfed` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/r17/tree.sh`).

- `b17-cure`: the release with round 16's `cure.patch` (`c141ea8c…`, kept as `r16/cure.patch` and `readings/r17/r16-cure.patch`) committed, then `alt.diff` (`1e8e53a7…`) committed, then the critic's `unit-cases.diff` committed. `rows/GM-12.patch` and `cure.patch` are its diff against its root (`tools/r17/cut.sh`); they are the same file (`d9774934…`). Its change against round 16's row is `alt.diff` and the three cases, line for line (`readings/r17/r17-change.diff`).
- `b17-r16`: the release with round 16's `cure.patch` committed, for the three cases over round 16's source and as the browser control.
- The release control is the round-14 critic's `cr14-base` (`b172fbfed` with no GM-12, and that critic's build), read only.

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and cell, each closed in `finally`; no two of my browser runs overlapped. `tools/r17/chain.sh` ran WebKit's nine parts in one run under the lock, queued at 20:43:32 and admitted at 20:44:03 after a wait on the machine's load, run to 20:48:54; then Chromium's nine in one run, admitted at once, 20:48:54 to 20:52:52 (`readings/r17/chain.log`). The guard refused or stopped none of them. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on. The machine's load stood at 30 to 50 through the round.

- The page: the round-7 critic's (`tools/r10/slim`, fourier's dock shape `pdock`, with the fold on scroll and daraksha's veil rules as `pd-veil`), built from each tree's own source under `guarded --light` at 20:42 (`readings/r17/build.log`).
- For B1 and B2, the round-16 critic's probes as they stand: `tools/critic-r16/probe-c16w.mjs` (the page writes `filter: brightness(0.5)` into the real seat's own style in the fold's own task, its first frame or its fourth, and in the first frame with the dock opened again in that frame; read to 1.5 s after the fold) and `probe-c16s.mjs` (the page puts `box-shadow: 0 0 0 3px rgb(0, 160, 0)` in the open dock root's style, as `<GlassDock style="…">` does, and folds it; read to 1.2 s after), on `cr14-base`, `b17-r16` and `b17-cure`.
- For the fade's own cells, the probes round 16 and its critic read, as they stand, on `b17-r16` and `b17-cure` side by side: `probe-c16.mjs` (a fold alone, and the dock opened again in the fold's first frame, and folded again one frame after that), the round-14 critic's `probe-c14.mjs` (held clock, pixels) and `probe-c14rt.mjs` (the page's clock), `tools/r15/probe-s3.mjs`, `tools/r14/probe-veil.mjs` and `tools/r14/painted/probe.mjs` (`fold`, and `rj8` with the dock opened again two frames in).

## The critique, item by item

1. **B1, cured as the critic wrote it** (`alt.diff`, its filter part). Each entry of `regionFades` keeps the filter the fade wrote into the face's style beside the face's own, and `ownFilters()` gives the face its own back only while its style still holds what the fade wrote. A filter the page has written since is the page's. Read in both engines.
2. **B2, cured as the critic wrote it** (`alt.diff`, its shadow part). The fade keeps the root's own `box-shadow` while it holds the shadow off, writes the stand-down as `none !important`, so that a write of the page's (which drops the priority) can be told from it, and gives the root's own value back only where the stand-down still stands, for the read and at the end. Read in both engines.
3. **The critic's three unit cases**, as written (`readings/critic-r16/unit-cases.diff`). Each fails on round 16's source and passes on the cure (below).
4. **S1.** ROOT and SITES say that a filter a site sets on a seat before the change stays, with the fade's after it, and one it sets during the fade shows when the fade ends, in one frame; and that a `style` a site puts on the dock is kept.
5. **S2**, a note: round 16's unit case reads the order of calls, so it passes only when the face's style is resolved by `getComputedStyle`. A cure that resolved it by a layout read would fail it while doing the same in WebKit. It is a case on the order, as round 16 said.
6. **The critic's note on what B1's cure leaves**, accepted by the ruling as a named residual for 11.2.1: a filter the page writes on a seat during the fade lands in one frame at the fade's end, and a site's own transition of that filter shows no frame of it (in Chromium it does not start). Read below, and named in SITES.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-12 | Round 12's fade set its strength as the opacity of the plate and of each seat region, which held a host's fade of the dock off and cut to it at the end; its copies kept their animations; every plate copy took the veil's tier from the dock. Round 14 moved the strength to an `opacity()` filter on each child of a region, which reaches no box through a `display: contents` child, and whose first-keyframe write starts a site's own filter transition in WebKit that outlives the fade. A hold let go by a change that is not a change back fell back to its first keyframe. Round 15's `letGo` cancelled a face's fade and gave the face its own filter back in one style change, which in WebKit starts a site's filter transition from the first keyframe when the dock changes again in the fade's first frame. Since round 14 the fade wrote each face's filter from before the change back without looking at what was there, and since round 12 it removed the root's own `box-shadow` for the read and at the end, so a site's own inline filter or shadow was taken away for good. | The fade's strength is an `opacity()` filter on each box a region's content makes, through a `display: contents` wrapper; each takes its own filter back on the fade's second frame, or, on a change before it, under its fade before the fade is cancelled, and only while its style still holds the fade's write; the root's own shadow is kept while the fade holds it off and given back where the stand-down, written `none !important`, still stands; the plate's copies follow the plate's opacity; a copy goes with its animations; each plate copy keeps the tier it was cut at, and the overlap's eases on the fade's clock; a hold let go keeps the look it showed. |
| GM-5 | Every new value restarted a clip-path glide on the dock spring. | Landed as `49cc730ea`. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

### Round 17, B1: a filter the page writes into a seat's style during the fade

**Cause.** Where each face's fade is set, round 16 recorded `own`, the face's own inline `filter` before the change (`""` for a seat whose filter comes from a stylesheet), and `start()` wrote the fade's first keyframe into the face's style. `ownFilters()` then wrote `own` back without looking at what was there: on the fade's second frame, and from `letGo()` when the fade ends or the dock changes again. A `filter` the page wrote into the seat's style at any time in those 140 ms (a `:style` binding whose value changes, or a script) was overwritten with the value from before the change, or removed, and nothing gave it back: Vue writes a binding again only when its value changes again. The release never writes a seat's `filter`.

**Cure** (`dockMorphMeasure.ts`: `regionFades` gains a fourth field, `ownFilters` a guard, and the push records the write; code +5 −3, comments +3 −1; `readings/r17/r17-change.diff`):

```ts
let regionFades: Array<[el: HTMLElement | SVGElement, fade: Animation, own: string, wrote: string]> = [];

function ownFilters(): void {
    for (const [el, , own, wrote] of regionFades) {
        // A filter the page has written there since is the page's.
        if (el.style.getPropertyValue("filter") !== wrote) continue;
        if (own) el.style.setProperty("filter", own);
        else el.style.removeProperty("filter");
    }
}

// where each face's fade is set
const own = el.style.getPropertyValue("filter");
const fade = fadeIn(el, kept);
regionFades.push([el, fade, own, el.style.getPropertyValue("filter")]);
```

On the fade's second frame the face still holds the first keyframe, so it takes `own` back as in round 16; from then on its style is `own`, so `letGo` at the fade's end leaves it as it is. On a change in the fade's first frame the face still holds the first keyframe, so `letGo` gives `own` back under the fade, as round 16's cure has it. A face whose style the page has written since keeps the page's value.

**Readings** (`probe-c16w.mjs`; the round-16 critic's `sum-c16w2.py` and `sum-c16w.py`; `readings/r17/<engine>-write0.json`, `-write1.json`, `-write4.json`, `-write1-rf.json`, `readings/r17/sums.txt`). The page writes `brightness(0.5)` into the dot's own style during a fold; the last column is read about 1.5 s after the fold:

| cell | engine | the release (`cr14-base`) | round 16 (`b17-r16`) | the cure (`b17-cure`) |
| --- | --- | --- | --- | --- |
| written in the fold's own task, in its first frame and in its fourth (`direct`) | Chromium | shows in the next frame (32 to 55 ms after the fold); kept | never shows: 1.5 s after, the dot's own filter is empty and its computed `none`, in all three | shows when the fade ends (175 to 180 ms), in one frame; kept |
| | WebKit | shows in the next frame (100 to 132 ms); kept | never shows; empty and `none`, in all three | shows when the fade ends (247 to 267 ms), in one frame; kept |
| the same with the site's `transition: filter 200ms ease-out` (`tfilter`) | Chromium | the site's transition runs to it (by 231 to 261 ms); kept | never shows; empty and `none` | shows when the fade ends (176 to 199 ms), in one frame; the site's transition shows no frame; kept |
| | WebKit | the site's transition runs to it (by 285 to 362 ms); kept | never shows; empty and `none` | shows when the fade ends (246 to 263 ms), in one frame; the site's transition shows no frame; kept |
| written in the first frame with the dock opened again in that frame (`direct`) | Chromium | not read | never shows; empty and `none` | shows from the next frame (75 ms), under the reopen's fade (`brightness(0.5) opacity(1)`); kept |
| | WebKit | not read | never shows; empty and `none` | shows from the next frame (88 ms), under the reopen's fade; kept |

These are the critic's figures for its `cr16-alt`, read again on this round's tree: the cure keeps the page's value in every cell, in both engines, and round 16's source loses it in every cell.

**What it leaves** (a named residual, by the ruling, for 11.2.1's reduced-motion lane). The fade's keyframes hold the face at its filter from before the change for the 140 ms, so a filter the page writes during them shows when the fade ends, in one frame, in both engines, whatever transition the site gives that filter: in the `tfilter` rows above the site's 200 ms transition shows no frame of the change (`brightness(0.5)` arrives whole at 176 to 199 ms in Chromium and 246 to 263 ms in WebKit; in Chromium a script animation running on a property starts no transition of it). The release shows the write in the next frame, or runs the site's transition to it.

### Round 17, B2: a `box-shadow` in the dock root's own style

**Cause.** `GlassDock` passes its attributes to its root, so a site's `style` on the dock lands in the root's own style. Under Reduce Motion `fade()` began with `root.style.removeProperty("box-shadow")`, to lift a running fade's stand-down for its read; then set `box-shadow: none` there while the copies carried the shadow; and its `done` ended with `root.style.removeProperty("box-shadow")`. So the first change of the dock under Reduce Motion removed the site's shadow from the root's style whether or not a fade was running, and nothing put it back: from then on the dock showed the stylesheet's shadow. During that first fade the incoming glass carried the stylesheet's shadow as well, since the read came after the removal. The release never writes its root's `box-shadow`.

**Cure** (`dockMorphMeasure.ts`: `ownShadow` and `shadowBack`, and the three places the stand-down is lifted, set and ended; code +11 −3, comments +2; `readings/r17/r17-change.diff`):

```ts
/** The root's own `box-shadow` (its style's, or "") while a fade holds the shadow off. */
let ownShadow: string | null = null;
const shadowBack = (root: HTMLElement) => {
    // A shadow the page has written there since (its write drops the priority) is the page's.
    if (ownShadow === null || root.style.getPropertyPriority("box-shadow") !== "important") return;
    if (ownShadow) root.style.setProperty("box-shadow", ownShadow);
    else root.style.removeProperty("box-shadow");
};
// fade(), for the read:   shadowBack(root);
// fade(), the stand-down: ownShadow = root.style.getPropertyValue("box-shadow");
//                         root.style.setProperty("box-shadow", "none", "important");
// done:                   shadowBack(root); ownShadow = null;
```

With no fade running, `shadowBack` does nothing, so the read takes the root's shadow with the site's own value in it, and both glass copies carry it. A change made while a fade runs lifts the stand-down for the read where it still stands, and records the root's own value again for its own stand-down, so the old fade's `done`, which never runs once its clock is replaced, leaves nothing to put back.

**Readings** (`probe-c16s.mjs`, `sum-c16s.py`; `readings/r17/<engine>-shadow.json`). The page puts `0 0 0 3px rgb(0, 160, 0)` in the open dock's style, then folds it:

| tree | engine | the root's own `box-shadow` during the fade | the glass copies during the fade (arriving; leaving) | the root's own and computed `box-shadow` 1.2 s after |
| --- | --- | --- | --- | --- |
| the release (`cr14-base`) | Chromium and WebKit | the site's, throughout (the release cuts, with no copies) | none | the site's; the site's |
| round 16 (`b17-r16`) | Chromium and WebKit | `none` | the stylesheet's `0 0 12px` shadow at 0.12; the site's ring | empty; the stylesheet's `0 0 12px` shadow |
| the cure (`b17-cure`) | Chromium and WebKit | `none` (the stand-down, `important` by the source; the probe reads no priority) | the site's ring; the site's ring | the site's; the site's |

**What the cure leaves (the round-17 critic's F1, ruled 21:39 a residual for 11.2.1).** The readings above are of a shadow written into the root's style by script after Vue's render. Given through Vue (`<GlassDock style="box-shadow: …">`), GlassDock renders again in the change's own task, after `fade()` has started (`settle()` clears the leaving face), and Vue's `patchStyle` writes the site's shadow back over the `none !important` stand-down with no priority, so the stand-down never reaches a frame. The new shape's shadow then shows twice for the fade's 140 ms, and the arriving copy's share goes in one frame at the end; a site value written with `!important` comes back without its priority (the critic's S1, which also holds for a seat's `filter`). The end state keeps the site's value. No consumer puts a shadow in a dock's style, and the release cuts here. The root cure, read by the critic in both engines, is `readings/critic-r17/alt.diff`: a `data-fading` attribute and a `@layer components` `box-shadow: none !important` rule, so glass never writes the root's style. It rides 11.2.1's reduced-motion lane, with the priority recorded for a seat's `filter`.

These are the critic's figures for `cr16-alt`, read again on this round's tree.

**What it leaves** (named residuals for 11.2.1's reduced-motion lane, found this round and read in happy-dom only: `tools/r17/shadow-write-case.py`, a copy of the fade's test run once with three readings and then removed, `readings/r17/shadow-write-unit.txt`). No consumer writes a dock's `box-shadow` from script or a binding today (below).

- A `box-shadow` the page writes into the root's style during the fade replaces the stand-down at once (the root holds the page's value, its priority empty, with the six copies still up), so from that frame the root paints the page's shadow beside the glass copies' shadow for the rest of the 140 ms, and keeps it after. A page that removes the root's `box-shadow` during the fade lifts the stand-down the same way, and the root paints the stylesheet's shadow beside the copies'. Rounds 12 to 16 did the same during the fade (their stand-down was a plain `none`, which the page's write replaced), and then removed the page's value at the end; the cure keeps it.
- A `box-shadow` the page writes into the root's style with `!important` during the fade is taken for the stand-down: at the end `shadowBack` writes the root's own value from before the change over it (the reading: the page's `0 0 0 1px rgb(0, 0, 160)`, `important`, during the fade; empty after).

### Round 17: the fade's own cells, read again

On `b17-r16` and `b17-cure` side by side, one read each (`readings/r17/sums.txt`):

| cell | engine | round 16 | the cure |
| --- | --- | --- | --- |
| held clock (pixels), the dot where the region puts it: `direct`, `contents`, `tfilter`, `tall`, light, open and fold | both | 0.052 in the first frame, then at most 0.124 a frame | the same, to the thousandth |
| the same, dark: `contents`, `tfilter` | Chromium | 0.043 and 0.038, then 0.124 | the same |
| | WebKit | 0.043, then 0.124 | the same |
| `pseudo`, the region's own `::before` | both | 1.00 in the first frame (named, not cured) | the same |
| a fold alone, the page's clock, the model (`direct`, `contents`, `tfilter`, `tall`, `tdelay`): the largest one-frame step at either place | Chromium | 0.148 to 0.21 | 0.15 to 0.21; no transition on the seat |
| | WebKit | 0.21 (the fade's own step over a long frame), then 0.138 to 0.146 | 0.21, then 0.138 to 0.147; no transition |
| the dock opened again in the fold's first frame (`direct`, `contents`, `tfilter`, `tall`, `tdelay`): the seat at the open place | Chromium | 1 throughout; no transition | 1 throughout; no transition (the reopen 24 to 28 ms after the fold) |
| | WebKit | 1 throughout; no transition | 1 throughout; no transition (the reopen 38 to 49 ms after the fold) |
| opened again in the first frame and folded again one frame after (`tfilter`, `tall`): the largest step at either place | Chromium | 0.191 and 0.205 | 0.188 and 0.139; no transition |
| | WebKit | 0.146 and 0.144 | 0.146 and 0.136; no transition |
| the page's clock, the model: `contents`, `tfilter`, `tall`, open and fold | Chromium | 0 in the first painted frame, then at most 0.147 to 0.203 | 0, then at most 0.14 to 0.203 |
| | WebKit | 0, then at most 0.136 to 0.263 | 0, then at most 0.138 to 0.244 |
| S3: the hold's `--dock-t` and background alpha from the change on; its strength | both | 0.800 and 0.0920 throughout; 1, 0.91, 0.80, 0.678, 0.549, 0.419, 0.291, 0.171, 0.065, then gone | the same, frame for frame |
| daraksha's veil 60 ms before the fold: the seat where the dock goes, its largest step; the seat against the host's value times the fade's strength | Chromium | 0.063; within 0.001 | 0.075; within 0.001 |
| | WebKit | 0.038; within 0.001 | 0.022; within 0.001 |
| the veil three frames after the fold: the same | Chromium | 0.154; within 0.001 | 0.154, the host's own region falling 0.154 over the same frame; within 0.001 |
| | WebKit | 0.252, the host's own falling 0.289 over the same frame; within 0.002 | 0.251, the host's own falling 0.263 over the same frame; within 0.004 |
| the shadow's step at the fade's end, the veil three frames after (the named residual) | Chromium | 0.058 | 0.055 |
| | WebKit | 0.054 | 0.050 |
| the fold on scroll: the largest one-frame step at either place; the overlap's lowest strength | Chromium | 0.16; 1 | 0.151; 1 |
| | WebKit | 0.21; 1 | 0.21; 1 |
| the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | Chromium | 0 at 0.79; 0.16 | 0 at 0.849; 0.162 |
| | WebKit | 0 at 0.79; 0.176 | 0 at 0.79; 0.158 |

The first frame of every fold reads as before: the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0. Neither tree reads differently from the other beyond a read's own spread, and the fade's steps are as rounds 15 and 16 read them but one: in WebKit's page-clock read, on both trees, a frame that came 25 to 37 ms after a long one carried a full 33 ms of the fade where its curve is steep, 0.211 and 0.244 of the fade on the cure and 0.229 and 0.263 on round 16's (in the cure's `contents` open the frames came 74 and then 27 ms apart: 0.21 in the first, 0.244 in the second). The fade's clock carries at most 33 ms in a frame, and across the steepest 33 ms of the curve that is about a quarter of the fade; the reads of earlier rounds had their long frames land on the fade's first step, which the cap holds at 0.21. This round's change does not reach the clock.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`, +44, the round-16 critic's three cases as written). The page writes `grayscale(1)` into a seat icon's style in the fade's first frame, and in its fourth; at the fade's end the icon's style holds it. The page puts `0 0 0 3px rgb(0, 160, 0)` in the root's style and folds; at the end the root's style holds it; then the dock opens, and two frames in the page writes `box-shadow: none` and then `0 0 0 1px rgb(0, 0, 160)` there; at that fade's end the root's style holds the second. Over round 16's source the three fail (`expected '' to be 'grayscale(1)'`, twice, and `expected '' to be '0 0 0 3px rgb(0, 160, 0)'`) and the thirteen before pass (`readings/r17/r16-fade-unit.txt`); on the cure all 16 pass (`cure-fade-unit.txt`).

Round 16's section follows as written then, with its figures (`r16/ROOT.md`, `readings/r16/`), and round 15's and 14's after it; where this round read a cell again it is in the tables above.

### Round 16, B1: a change in the fade's first frame, with a site's filter transition, in WebKit

**Cause.** `start()` writes each animation's first keyframe into the element's own style. Round 15 gave a face its own filter back on the fade's second frame, while the fade's paused animation still holds the face's `filter`, and there WebKit starts no transition. A change made before that frame goes through `fade()`, which calls `letGo()`, and round 15's `letGo` cancelled each face's fade and then gave the face its own filter back, in one task. When the style was next resolved the fade was gone, so WebKit saw the face's own `filter` go from the write (`opacity(0)`, or the strength kept on a change back) to the site's value, and started the site's transition from the write. `fadeBy` then read the face's own filter from its computed style, which was that transition's first value, so the new fade ran from `opacity(0) opacity(k)` to `opacity(0) opacity(1)`: the seat showed 0 until the fade let go, and then the transition's value. Chromium starts no transition there. Round 15's B2 section below says that nothing in the seat's own style changes when the fade lets go; that holds for an open or a close, and not for a change made before the fade's second frame.

**Cure** (`dockMorphMeasure.ts`, `letGo`: code +2 −1, its comment +5 −1; `readings/r16/r16-change.diff`). The round-15 critic's `alt-letgo-flush.diff`, with the read written as its own statement:

```ts
function letGo(): void {
    ownFilters();
    for (const [el] of regionFades) void getComputedStyle(el).filter;
    for (const [, animation] of regionFades) animation.cancel();
    regionFades = [];
    handed = [];
}
```

Each face takes its own filter back first; reading its computed `filter` resolves its style while its fade still holds the filter, so the restore lands in a style change of its own, under the fade, where WebKit starts no transition; the cancel lands in the next, where the face's own filter no longer changes. The swap alone, restore then cancel with no read, does not cure it: the critic read it (`cr15-alt`), and the cancel lands in the same style change as the restore. At the fade's end `letGo` finds each face's filter already its own (the second frame gave it back), so the read there costs one style resolution and changes nothing. (Round 17: that holds where the page has not written the face's filter during the fade; where it has, `ownFilters()` wrote the face's filter from before the change over the page's value, on the second frame or here. Cured above.)

**Readings** (`probe-c15.mjs`, the page's clock, the model; `readings/r16/<engine>-rf1-1.json`, `-rf1-2.json`, `-rf2.json`, `-rf3.json`, `-rf1rc1-1.json`, `-rf1rc1-2.json`, `-rf3rc2.json`, `-rf1-region.json`, `-rf3rc2-region.json`; the round-15 critic's `sum-c15b.py` and `sum-c15.py`; `readings/r16/sums.txt`). The dock is folded, then opened again n animation frames later. The open place is where the dock opens again; the folded place where it folds to.

WebKit:

| cell | round 15 (`cr15-cure`) | the cure (`b16-cure`) |
| --- | --- | --- |
| `direct`, opened again in the fold's first frame (2 reads; the reopen 27 to 44 ms after the fold in every first-frame cell, both trees) | 1 throughout | 1 throughout |
| `tfilter`, the same | at the open place **1 → 0 in one frame** (53 and 86 ms after the fold), 0 until **0 → 0.996 and 0 → 0.972 in one frame** (231 and 282 ms); a `CSSTransition` on the seat from the reopen's frame | 1 throughout; no transition |
| `tall` | **1 → 0** at 73 and 80 ms, **0 → 1 and 0 → 0.999** at 267 and 271 ms | 1 throughout; no transition |
| `tdelay` | **1 → 0** at 71 and 90 ms, **0 → 0.963 and 0 → 0.997** at 261 and 291 ms | 1 throughout; no transition |
| `tlong` | **1 → 0** at 67 and 86 ms, 0 until **0 → 0.362 and 0 → 0.285 in one frame** (247 and 300 ms), then the rest on the site's linear 600 ms | 1 throughout; no transition |
| `tfilter`, `tall`, opened again two frames in (the reopen 79 to 90 ms after the fold) | the seat at the open place takes up its copy's 0.79 and rises, at most 0.21 a frame | the same |
| `tfilter`, `tall`, three frames in | takes up 0.745 and 0.683, at most 0.21 a frame | takes up 0.722 and 0.659, at most 0.21 |
| `tfilter`, `tall`, opened again in the first frame and folded again one frame after (2 reads each) | at the open place **1 → 0** (75 to 90 ms); at the folded place **0 → 1 in one frame** at the last fade's end (370 to 430 ms) in three reads, 0.27 in the fourth | at most 0.139 to 0.158 a frame at either place; no transition |
| `tfilter`, opened again three frames in and folded again two frames after | at the folded place **0.33 in one frame** at 376 ms; a transition from 187 ms | at most 0.21, then 0.115; no transition |
| `rfilter` (the region's own transition), opened again in the first frame; and three frames in, folded again two after | not read | 1 throughout; at most 0.21, then 0.098 |

Chromium reads clean on both trees, as the critic read it: opened again in the fold's first frame (12 to 23 ms after it), the seat at the open place is 1 throughout in all five modes, with no transition; two and three frames in, at most 0.045 and 0.116 a frame; folded again one frame after, at most 0.136 to 0.206 a frame on round 15's and 0.138 to 0.202 on the cure; three in and folded two after, 0.149 and 0.161; `rfilter` 1 throughout, and 0.15. A fold alone (`plain`: `direct`, `contents`, `tfilter`, `tall`, `tlong`, `tdelay`) reads the same on both trees: at most 0.21 a frame in WebKit (the fade's own step over a long frame) and 0.135 to 0.151 in Chromium, the seat never back down.

No cell of the cure carries more than 0.21 of the seat's change in one frame in either engine, and in none does a transition show on the seat.

**The fade's own cells**, on `cr15-cure` and `b16-cure` side by side (`readings/r16/sums.txt`; 1 read each but the page's animation, 2):

| cell | engine | round 15 | the cure |
| --- | --- | --- | --- |
| held clock (pixels), the dot where the region puts it: `direct`, `contents`, `tfilter`, `tall`, light, open and fold | both | 0.052 in the first frame, then at most 0.124 a frame | the same, to the thousandth |
| the same, dark: `contents`, `tfilter` | Chromium | 0.043 and 0.038, then 0.124 | the same |
| | WebKit | 0.043, then 0.124 | the same |
| `pseudo`, the region's own `::before` | both | 1.00 in the first frame (named, not cured) | the same |
| the page's clock, the model: `contents`, `tfilter`, `tall`, open and fold | Chromium | 0 in the first painted frame, then at most 0.114 to 0.145 a frame | 0, then at most 0.132 to 0.155, never back down |
| | WebKit | 0, then at most 0.138 to 0.21 | 0, then at most 0.147 to 0.21, never back down |
| S3: the hold's `--dock-t` and background alpha from the change on; its strength | both | 0.800 and 0.0920 throughout; 1, 0.91, 0.80, 0.678, 0.549, 0.419, 0.291, 0.171, 0.065, then gone | the same, frame for frame |
| the fold on scroll: the largest one-frame step at either place; the overlap's lowest strength | Chromium | 0.21; 1 | 0.144; 1 |
| | WebKit | 0.21; 1 | 0.21; 1 |
| daraksha's veil 60 ms before the fold: the seat where the dock goes, its largest step; the seat against the host's value times the fade's strength | Chromium | 0.091; within 0.001 | 0.071; within 0.001 |
| | WebKit | 0.023; within 0.001 | 0.039 (over a 91 ms frame); within 0.001 |
| the veil three frames after the fold: the same | Chromium | 0.21; within 0.001 | 0.118; within 0.001 |
| | WebKit | 0.211, the host's own falling 0.228 over the same frame; within 0.001 | 0.21 (over a 67 ms frame); within 0.001 |
| the shadow's step at the fade's end, the veil three frames after (the named residual) | Chromium | 0.059 | 0.051 |
| | WebKit | 0.050 | 0.050 |
| the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | Chromium | 0 at 0.85; 0.158 | 0 at 0.85; 0.153 |
| | WebKit | 0 at 0.79; 0.17 | 0 at 0.79; 0.159 |
| a page's 3000 ms animation, the dock opened again two frames in: the copy behind the page; the reopen frame's step (the page's own advance over that frame) | Chromium | 0, 0; 17.7 and 16.4 ms | 0, 0; 16.6 and 23.6 ms |
| | WebKit | 0, 0; 71 and 65 ms | 0, 0; 64 and 82 ms, over frames read 51 and 70 ms after the one before |

The first frame of every fold reads as before: the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0. The cure's Chromium fold came with even frames (its largest step 0.144); the 0.21 steps are the fade's own step over a long frame, as round 15 read.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`, +32 −1). A new case gives the seat's icon its own `filter: brightness(0.9)`, folds, runs one frame (the fade's first: the icon's style holds the first keyframe, `brightness(0.9) opacity(0)`), and opens the dock again. It logs each read of the icon's computed style, with the icon's inline filter and its fade's state, and the cancel of the fade, with the inline filter then (the cancel wrapped on the fake animation). At the cancel the icon's filter is `brightness(0.9)`, the entry just before it is a read of `brightness(0.9)` with the fade `paused`, and the new fade ends on `brightness(0.9) opacity(1)`. Over round 15's source it fails (`expected -1 to be greater than 0`: no cancel sees the icon's own filter) and the other twelve pass (`readings/r16/r15-fade-unit.txt`); over the swap alone it fails at the read (`expected 'read brightness(0.9) opacity(0), the …' to be 'read brightness(0.9), the fade paused'`, `swap-fade-unit.txt`); on the cure all 13 pass (`cure-fade-unit.txt`). happy-dom starts no transitions, so the case reads the order, not the transition.

Round 15's sections follow as written then, with their figures (`r15/ROOT.md`, `readings/r15/`); where this round read a cell again it is in the tables above.

### Round 15, B1: a seat inside a `display: contents` wrapper

**Cause.** At the place a persistent region moves to, round 14 set the fade's `opacity()` filter on each element child of the region (`facesOf`), so that a rim in the slot keeps the dock's box as its containing block. A child with `display: contents` generates no box, so a filter on it paints nothing, and what it holds painted at full strength from the change's first frame, beside its copy at the old place. daraksha's SiteDock fills `#persistent-end` with `<div id="dock-persistent-end" class="contents">`, into which its Motion page teleports Play and Throw.

**Cure** (`dockMorphMeasure.ts`, `facesOf`: code +5 −1, its comment +5 −3; `readings/r15/r15-change.diff`): the faces are the boxes the region's content makes. A `display: contents` element is replaced by its children, at any depth; any other element child is a face. The comment above it names what takes no fade: the region's own paint (a background, a border, `::before`, `::after`) and a bare text node in the region or in such a wrapper. No consumer paints the region itself or places text in it bare (daraksha's HeadDock positions its two regions and gives them no paint, and it does not fold; fourier's and keyframes' regions hold one component each; read from each `origin/master`).

**Readings** (`readings/r15/<engine>-c14.json`, `-c14-dark.json`, `-c14-base.json`, `-c14rt-1.json`, `-c14rt-2.json`, `-c14rt-dark.json`; `tools/critic-r14/sum-c14.py`, `sum-c14rt.py`; `readings/r15/sums.txt`). The dot where the real region now puts it: its share in the change's first frame, then its largest one-frame step, an open and a fold each.

| cell | engine | the release | round 14 | the cure |
| --- | --- | --- | --- | --- |
| `contents`, held clock, light, pixels | Chromium | 1.00 and 0.92 in the first frame | 1.00 in the first frame, open and fold; the copy at the old place 1.00 too | 0.052 in the first frame, then 0.124 a frame at most; the copy 1.00, then falls |
| | WebKit | 1.00 and 0.95 | 1.00; the copy 1.00 | 0.052, then 0.124 at most |
| `contents`, held clock, dark | Chromium | not read (the critic: 1.00 in the first frame) | 1.00 | 0.043 and 0.038, then 0.124 at most |
| | WebKit | not read | 1.00 | 0.043, then 0.124 at most |
| `contents`, page clock, light, the model (2 reads, open and fold) | Chromium | not read | 1 in the first painted frame in all four | 0 in the first painted frame, then at most 0.132 to 0.150 a frame |
| | WebKit | not read | 1 in all four | 0, then at most 0.152 to 0.21 a frame |
| `contents`, page clock, dark (1 read) | Chromium | not read | 1 | 0, then at most 0.136 and 0.205 |
| | WebKit | not read | 1 | 0, then at most 0.193 and 0.21 |
| `direct` (the control), held clock, light and dark | both | 1.00 and 0.93 to 0.96 in the first frame (the critic, light) | 0.052 (dark 0.043), then 0.124 at most | the same as round 14 |
| `pseudo`: the region's own `::before` | both | 1.00 (the critic) | 1.00 in the first frame; the copy 1.00 | **1.00 in the first frame; the copy 1.00**: what the region paints itself takes no fade, as named |

The 0.21 on the page's own clock is the fade's own step over a long frame: its clock carries at most 33 ms of the 140 ms in one frame (round 14's cells read the same). In every `contents` read of the cure the dot rises from 0 at its new place on the fade's own curve, as `direct` does, in both engines and both schemes.

### Round 15, B2: a site's own filter transition on a seat, in WebKit

**Cause.** `start()` writes each animation's first keyframe into the element's own style, so the change's first frame paints the start in WebKit, which can paint a frame before it applies an animation made in the same task. On a seat, round 14 wrote `filter: … opacity(0)` there and gave the seat its own filter back only when the fade ended. In WebKit that write starts a site's own transition of the seat's `filter` (`transition: all`, or one naming `filter`, unlayered so `a11y-overrides.css` leaves its clock); it runs under the fade toward `opacity(0)`, and when the fade lets go the seat shows it, about 0 in one frame, then comes back. Chromium starts no transition of a property a script animation is running.

**Cure** (`dockMorphMeasure.ts`: code +11 −3, comments +7 −2): `ownFilters()` gives each face its own inline filter back; the fade's clock calls it on the fade's second frame (`step`'s tick, once, the frame after `adopt`), and `letGo` calls it after cancelling. From the second frame the fade's paused animation paints the seat; a site's transition the write started turns back at once, under the fade, and is done long before the fade ends (it ran one frame forward), so nothing in the seat's own style changes when the fade lets go. (Round 16: that holds for an open or a close. A change made before the fade's second frame went through `letGo`, which cancelled the fades before giving the faces their filters back; cured above.) The fade's first frame is still painted from the element's own style in both engines.

**Readings.** The dot where the real region puts it, with a site's transition on it. Held clock, pixels (`<engine>-c14.json`, `-c14-dark.json`):

| cell | engine | round 14 | the cure |
| --- | --- | --- | --- |
| `tfilter` (`transition: filter 200ms ease-out`), light and dark | WebKit | 0.052 (dark 0.043) in the first frame, then **0.49 in one frame** at the fade's end (0.486 to 0.491, the tenth frame), open and fold | 0.052 (0.043), then 0.124 a frame at most |
| | Chromium | 0.052 (0.043), then 0.124 at most | the same |
| `tall` (`transition: all 150ms ease`), light | WebKit | 0.052, then **0.295 and 0.314 in one frame** at the end | 0.052, then 0.124 at most |
| | Chromium | 0.052, then 0.124 at most | the same |

Page clock, the model (`<engine>-c14rt-1.json`, `-2.json`, `-dark.json`; 2 reads of each in light, 1 of `tfilter` in dark; open and fold each):

| cell | engine | round 14 | the cure |
| --- | --- | --- | --- |
| `tfilter` | WebKit | rises to 0.931 to 0.990, then **0 in one frame** at 222 to 258 ms after the change (frames of 33 to 60 ms), back above 0.9 100 to 130 ms later, in all six | 0 in the first painted frame, then rises at most 0.157 to 0.21 a frame, never back down (its lowest after first reaching 0.9: 0.925 to 1) |
| | Chromium | 0, then at most 0.133 to 0.150 a frame | 0, then at most 0.141 to 0.21 |
| `tall` | WebKit | rises to 0.906 to 0.997, then **0 in one frame** at 223 to 265 ms, in all four | 0, then at most 0.154 to 0.21 a frame, never back down (0.906 to 0.975) |
| | Chromium | 0, then at most 0.149 to 0.150 | 0, then at most 0.150 to 0.21 |

No frame of the cure carries more than 0.21 of the seat's change in either engine: the fade's own step over a long frame, as in `direct`.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`). Round 14's case for a host's opacity now reads the seat's fade from its animation (`opacity(0)` to `opacity(1)`). A new case puts a button with its own `filter: brightness(0.9)` inside a `display: contents` wrapper in the seat and folds: the wrapper takes no animation; the button's fade runs from `brightness(0.9) opacity(0)` to `brightness(0.9) opacity(1)`; its style holds the first keyframe through the fade's first frame and is `brightness(0.9)` again from the second, the fade paused at 16 ms. Over round 14's source it fails (`expected [ FakeAnimation{ …(7) } ] to have a length of +0 but got 1`, the wrapper's animation) and the others pass (`readings/r15/r14-fade-unit.txt`).

### Round 15, S3: a hold that a change other than a change back lets go

**Cause.** A change made while a fade runs that does not return to the box the fade leaves cancels each copy's animation and fades every copy out. The hold's ease of the overlap's ink and tier was cancelled with the rest, and the hold fell back to its first keyframe, written into its style when it was made: the old posture's ink and the old veil tier, in one frame, as it began to fade out.

**Cure** (`dockMorphMeasure.ts`: code +5; the three comments that say what a change mid-fade does, +6 −5): in that branch the hold takes the `background-color`, `backdrop-filter` and `--dock-t` its computed style showed (the `look` the loop already reads before it cancels) into its own style, then fades out as before.

**Readings** (`probe-s3.mjs`, `readings/r15/<engine>-s3.json`; 2 reads per tree; the hold through the fold's first three frames, then from the change):

| | engine | round 14 | the cure |
| --- | --- | --- | --- |
| the hold's `--dock-t` and background alpha: at the fold's third frame; then from the change on | Chromium | 0.800 and 0.0920; **then 1.000 and 0.1000 from the change's own task**, held there as it fades out | 0.800 and 0.0920; then 0.800 and 0.0920 throughout its fade out |
| | WebKit | the same as Chromium, in both reads | the same as Chromium, in both reads |
| the hold's strength from the change | both | 1, 0.91, 0.80, 0.678, 0.549, 0.419, 0.291, 0.171, 0.065, then gone | the same |

The probe's dock has a live backdrop, so the tier's step reads here as the background's alpha; on a static backdrop the same step is the veil image's tier, which round 14's B3 band measured at up to 9.46 levels by day. A unit case reads the same from the hold's style with the engine's eased look stubbed in (`rgb(1, 2, 3)`, `blur(7px)`, `0.5`): over round 14's source it fails (`expected '' to be 'rgb(1, 2, 3)'`). The probe's change of size is the page's own (`min-inline-size` set in the same task as the open), so the copies at both old boxes move with the root's new layout in that frame; that is the construction's, not the fade's, and the probe reads only the hold's look.

### Round 15, S1: the dock's shadow when a site turns it off during the fade (a named residual)

By the orchestrator's ruling (17:09) this is accepted for 11.2.0 and its cure goes to 11.2.1's reduced-motion lane. With daraksha's veil set three frames after the fold (it turns the dock's shadow off with the plate), the shadow at the folded box rises with the incoming glass and then drops its whole remaining value in one frame at the fade's end: this round, 0.053 and 0.058 in Chromium (32 and 38 ms frames) and 0.056 and 0.051 in WebKit (60 and 65 ms frames) (`<engine>-veil-after3.json`, `sumveil.py`), where the shadow at rest is 0.12 to 0.14 and the release follows the site's 233 ms fade at most 0.015 a frame. Round 12 dropped 0.103 to 0.119 there. The copies carry the shadow the root had at the change while the root's own is held off, and a site's change of the root's shadow during the fade shows only when the hold lifts. With the veil set before the fold the shadow's largest step is 0.018 in Chromium and 0.059 and 0.063 in WebKit (over 31 and 39 ms frames), where round 14 read 0.013 to 0.014 and 0.040 to 0.062.

### Round 15: the fade's own cells, and round 14's cures, read again

On `b15-cure` against `cr14-cure`, the same probes (`readings/r15/sums.txt`, "the fade's own cells"):

| cell | engine | round 14 | the cure |
| --- | --- | --- | --- |
| the fold on scroll: the largest one-frame step at either place; the overlap's lowest strength | Chromium | 0.212 and 0.16; 1 | 0.21 and 0.21; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| the fold in dark | Chromium | 0.209, 0.151; 1 | 0.15, 0.21; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| keyframes' shape (Play its one persistent seat), open then close: the largest step | Chromium | 0.122 to 0.136 | 0.113 to 0.147 |
| | WebKit | 0.138 to 0.207 | 0.144 to 0.207 |
| the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | Chromium | 0 at 0.79; 0.155 to 0.157 | 0 at 0.79 to 0.792; 0.143 to 0.157 |
| | WebKit | 0 at 0.79; 0.161 to 0.167 | 0 at 0.79; 0.166 |
| a CSS entrance the page has ended, the copy at the old place: the largest step | Chromium | 0.210, 0.150 | 0.210, 0.210 |
| | WebKit | 0.210, 0.210 | 0.210, 0.210 |
| a page's 3000 ms animation, the dock opened again two frames in: the copy behind the page; the step at the reopen (the page's own advance over that frame) | Chromium | 0, 0; 26.6, 34 ms | 0, 0; 25, 33.2 ms |
| | WebKit | 0, 0; 86, 88 ms | 0, 0; 86, 108 ms |
| daraksha's veil 60 ms before the fold: the seat where the dock goes, its largest step; the seat against the host's value on its region times the fade's strength | Chromium | 0.080, 0.083; within 0.001 | 0.091, 0.083; within 0.001 |
| | WebKit | 0.018, 0.016; within 0.001 | 0.022, 0.017; within 0.001 |
| the veil three frames after the fold: the same | Chromium | 0.21, 0.187; within 0.001 | 0.15, 0.208; within 0.001 |
| | WebKit | 0.233, 0.255, where the host's own value falls 0.259 and 0.302 over the same frame; within 0.003 | 0.241, 0.273, where the host's own falls 0.281 and 0.280; within 0.004 |
| the leak cell (`inf`, 6 folds and opens): twins alive after two forced collections; removed copies | Chromium | 0; 0 | 0; 0 |
| | WebKit: twins made, their state at the read | 24, idle | 24, idle |

The first frame of every fold reads as before: the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0. The largest fold steps of 0.21 in Chromium are rows the painted read takes 2 to 4 ms after the frame before, the fade's own step over a long frame landing in them (the 33 ms cap); round 14's second fold read and this round's first dark one show 0.15 to 0.16 where the frames came evenly. B3's band (the capsule critic's `veil` cell) was not read again: this round changes no copy's tier and nothing a fold without a change mid-fade runs through.

Round 14's three cures stand as round 14 read them; its sections follow, as written then, with their figures (`r14/ROOT.md`, `readings/r14/`). Where this round read a cell again it is in the table above.

### Round 14, B1: a copy's animations outlive it

**Cause.** For each animation in a moved region the fade sets a twin on the region's copy, and a copy is taken away by `remove()` alone, on a change back and at the fade's end. A paused animation, or a running one not yet finished, stays on the document's timeline when its target leaves the document, and keeps its target alive. So each removed copy that carried one stayed in memory with its subtree, and since round 12 a page's loop ran on in every removed copy, keeping the page's frames going after the page had stopped its own.

**Cure** (8 lines, the critic's `readings/critic-r13/alt-drop.diff` as written): `drop(copy)` cancels every animation on the copy and its subtree and then removes it; `drop(left)` on a change back, and `drop(el)` for each copy at the fade's end.

**Readings.** The round-13 critic's probes as they stand (`tools/critic-r13/probe-c13.mjs` `leak`, `probe-idle.mjs`), on the three trees (`readings/r14/<engine>-leak-*.json`, `chromium-idle.json`):

| cell (6 folds and opens by script, 450 ms apart) | engine | the release | round 12 | the cure |
| --- | --- | --- | --- | --- |
| `inf`: a page's infinite Web Animation on the trailing seat, an unlayered CSS loop on its icon | Chromium, after two forced collections: twins alive; removed copies (their nodes) | 0; 0 | 24, running; 12 (24) | **0; 0** |
| | WebKit, by `WeakRef` with no forced collection: twins made, and their state at the read | 0 | 24, running | **24, idle** |
| `fin`: a page's 3000 ms Web Animation begun 100 ms before each change | Chromium | 0; 0 | 6, paused; 6 (12) | **0; 0** |
| | WebKit | 0 | 57 finished, 6 paused | **63, idle** |
| `glide`: the ring's glide in the scroll that folds the dock | Chromium | 0; 0 | 5, paused; 5 (10) | **0; 0** |
| | WebKit | 0 | 5, paused | **5, idle** |

WebKit gives a script no way to force a collection, so its cells count what is still reachable by `WeakRef` at the read; on the cure every one of them is cancelled (`idle`), so none holds the timeline or its copy.

The resting page (Chromium; 12 folds and opens with a page's loop on the seat, then the page cancels its loop, so nothing on the page moves; the main thread's task time over 2 s at about 2.5, 8.6 and 14.6 s after the cancel; then, after two forced collections, Blink's count of live DOM nodes): the release 0.1, 0.1, 0.1 ms and 141 nodes; round 12 32.8, 32.9, 33.1 ms and 358; **the cure 0.1, 0.1, 0.1 ms and 142**. No style recalculation and no layout ran in any window. These are the critic's figures for its `cr13-alt`, read again on this round's tree.

### Round 14, B2: a host's fade of the dock

**Cause.** At the place a region moves to, round 12's fade animated the region's own `opacity` from 0 to the value it read in the change's task, wrote that first keyframe into the region's style, and set the plate to `opacity: 0` and its copies' opacity from that read. A script animation on `opacity` covers the element's own opacity, CSS transitions on it included, and its keyframes were fixed at the change. So a host's transition of the dock already running at the change went on unseen under the fade, and a host's change during the fade started no transition at all (the element's own opacity was the fade's inline 0 before and after it). When the fade ended, the dock took the host's value in one frame.

**Why not the critic's direction.** `tools/r14/probe-mech.mjs` reads, on a bare page with no dock, an element at opacity 1 that a host fades to 0 on a 233 ms ease-out transition (daraksha's veil), set 60 ms before a 140 ms fade or three frames into it; the fade made five ways and cancelled at its end, as the dock does. What the element paints per frame (`readings/r14/mech-*.json`, `tools/r14/summech.py`):

| the fade | Chromium, the host's fade set 60 ms before | Chromium, set three frames in | WebKit, set before | WebKit, set three frames in |
| --- | --- | --- | --- | --- |
| round 12's: inline start, keyframes from 0 to the change's value | rises to 0.58, then 0.58 → 0.002 at the end | rises to 1, then 1 → 0 at the end | rises to 0.60, then 0.60 → 0.009 at the end | rises to 1, then 1 → 0 at the end |
| no inline write, the end keyframe left implicit (the value under the fade) | 0 throughout: the host's transition never shows | 0.28 → 0 in the frame the host sets its fade | rises to 0.18 with the host's fade and falls with it (largest step 0.10) | 0.51 → 0 in the frame the host sets its fade |
| the same with the inline start lifted a frame later | 0 throughout | 0.28 → 0 at the host's change | follows the host (0.078) | 0.51 → 0 at the host's change |
| additive, no inline write (the critic's direction) | 0 throughout | 0.28 → 0 at the host's change | 0.57 in the first frame: the fade does not show | 1 from the first frame, then 1 → 0 at the host's change |
| `opacity()` filter (the cure) | rises to 0.16 and falls with the host, through the fade's end; largest step 0.04 | rises to 0.49 and falls with the host, through the end; 0.094 | rises to 0.18 and falls with the host; 0.045 | rises to 0.61 and falls with the host; 0.176, in the rise, over WebKit's 33 ms frames |

In Chromium a script animation of `opacity` covers a CSS transition of it, and the value under the animation is the host's end value, not the transition's: the host's fade never shows while the fade runs, whatever the keyframes. WebKit composes an implicit or lifted keyframe with a running transition, but a transition begun during the fade is not started there either, and it does not apply an additive opacity at all.

Any fade that animates `opacity` itself (pinned to the change's value, with an implicit end keyframe, with an inline start lifted a frame later, or additive) either holds the host's fade off and cuts to it at the end, or drops to the host's end value in one frame when the host starts its fade during the fade. Only a fade on another channel, which the element's opacity multiplies, lets the host's transition run and show.

**Cure** (`dockMorphMeasure.ts`, `readings/r14/r14-change.diff`):

- the fade's strength is `filter: … opacity(k)`, after the element's own computed filter, on every animation it runs (`fadeBy`, which `fadeIn` and `fadeOut` call); a copy's or a seat's strength is read from that filter (`fadeOf`) where round 12 read the computed opacity;
- at the new place the strength is set on each child of a persistent region (`facesOf`), not on the region: a filter makes its element the containing block of absolutely placed descendants, and a rim in a persistent slot is placed against the dock's box. A region placed in the dock's own box (a teleported rim) takes it on itself. `letGo` gives each its own inline filter back;
- the plate stands down for the fade by `visibility: hidden`, not `opacity: 0`, so its opacity stays the host's and a host's transition of it runs. Each plate copy is made at the plate's opacity, with `transition: none !important` so that a host rule matching the copy's class does not start a transition of its own on it, and the fade's clock sets every plate copy to the plate's opacity at the start of each frame (`follow`). So the glass at both boxes and in the overlap is the plate's own opacity, as the host fades it, times the fade's strength;
- the comments above the fade and the README's sentence say so.

The rest of the fade is round 12's: the boxes, the overlap held by one copy, the copies of the regions and what each does with the page's animations, the hand-offs on a change back, and the clock.

**Readings.** `tools/r14/probe-veil.mjs`, the round-13 critic's veil cell: the witness page's `pd-veil` rules (daraksha's veil on its controls dock: the plate and both seat regions to opacity 0 on their own 233 ms ease-out transition, the dock's shadow off on its own), set 60 ms before the fold or three frames after it, on fourier's dock shape folding on scroll; 2 reads per tree. Per place, from the frame before the fold: the trailing seat where it was (the real seat until the fold, its copy from then), the seat where the dock folds to, and the glass at the folded box (the plate until the fold, then the copy that holds the overlap there). The largest one-frame step of each, with each read's figure (`readings/r14/<engine>-veil-before.json`, `-veil-after3.json`; `tools/r14/sumveil.py`):

| cell | engine | the release | round 12 | the cure |
| --- | --- | --- | --- | --- |
| the veil 60 ms before the fold | Chromium | no fade: the seat leaves its place in one frame (0.67 to 0) and is at its new place at the host's value (0.62); then the host's fall, the glass at most 0.095 and 0.138 a frame | where the seat goes it rises from 0 to 0.57 and 0.60, then **0.537 and 0.566 in one frame** at the fade's end; the glass in the overlap **0.67 to 0 in the fold's first frame** | where the seat goes it rises from 0 to 0.13 and falls with the host: **0.072, 0.070**; where it was 0.213, 0.213 (the fade's second frame); the glass **0.140, 0.144**, falling with the host from the plate's 0.67 |
| | WebKit | no fade: 0.66 to 0 where it was, the host's value where it goes, over the fold's 91 and 116 ms frames; the glass 0.459 and 0.545 over them | rises to 0.40, then **0.405 and 0.398 in one frame** at the end; the glass **0.671 and 0.653** in the fold's first frame | where it goes never above 0.055: **0.021, 0.047**; where it was 0.404 and 0.341, and the glass 0.289 and 0.244, each over the fold's own frame of 78 and 64 ms, in which the host's fade itself falls that far (the copy shows the host's value times the fade's start, 1) |
| the veil three frames after the fold | Chromium | no fade: 1 to 0 and 0 to 1 in the fold's frame; then the host's fall, at most 0.060 and 0.064 a frame | rises to 0.97, then **0.965 and 0.967 in one frame** at the end; the glass 0.430 and 0.437 | rises to 0.42 and 0.47 and falls with the host; **0.109 and 0.187** at the fade's end (below), where it was 0.161, 0.192; the glass the same as the seat |
| | WebKit | no fade, as in Chromium; then at most 0.142 and 0.159 a frame | rises to 0.99 and 0.93, then **0.992 and 0.925 in one frame** at the end; the glass 0.451, 0.483 | rises to 0.44 and 0.47 and falls with the host; **0.21** (the fade's first frame) **and 0.222** (the host's fall over the 55 ms frame after the fade's end); where it was 0.223, 0.219; the glass 0.245, 0.269 over the 49 and 55 ms frames at the end |

In every read of the cure the seat where the dock goes rises with the fade while the host takes it down, and the plate's glass in the overlap follows the plate's opacity: it never takes the host's end value in one frame, as round 12's overlap copy did (that copy carries the plate's class, so the host's rule set it to 0 under the veil).

**With each frame's own time** (the same two cells read again from 15:18, on the release and the cure, with the host's own values in each row: the frame's time on the document timeline, the host's opacity on the region and on the plate, and the fade's `opacity()` on the seat's face; `readings/r14/<engine>-veil-host-*.json`, `tools/r14/sumhost.py`). In every frame of every read of the cure, in both engines, the seat where the dock goes paints the host's opacity on its region times the fade's strength on its face, to within 0.002, and from the fade's end the host's value. In Chromium the overlap's copy paints the host's opacity on the plate in every frame (to 0.000); in WebKit it is within 0.12 of it in the fold's first frame and 0.027 after, since WebKit reports a running transition's value at the time a row is read, later in the frame than the fade's own read.

| cell | engine | the seat where the dock goes: largest step (its frame) | the host's own value over the same frames: largest step |
| --- | --- | --- | --- |
| the veil 60 ms before the fold | Chromium | 0.072, 0.062 (25, 24 ms) | 0.140, 0.129 (the same frames) |
| | WebKit | 0.029, 0.025 (87, 88 ms) | 0.387, 0.406 (the fold's own frame) |
| the veil three frames after the fold | Chromium | 0.158, 0.150: the fade's own rise over 26 and 25 ms frames; at the fade's end 0.072 and 0.068, where the host's value falls 0.084 and 0.083 over the same frame | 0.149, 0.149 |
| | WebKit | 0.255, 0.239, in the frame after the fade's end, where the host's own value falls 0.260 and 0.243: that row was read 62 and 57 ms after the one before | 0.260, 0.243 |

So the 0.109 and 0.187 at the fade's end in Chromium's first read are that end on the painted read's own clock, whose rows came 30 and 22 ms apart there; by the frames' own time the seat moves at the end by less than the host's own value does. In WebKit the seat moves at the end exactly as the host's value does, and that value falls a quarter of the way in the one frame because the frame is long. The fade's end frame is long in WebKit on round 12 as well (46 to 47 ms in the first read); the release's host value falls at most 0.125 and 0.143 in a frame over 15 to 18 ms frames.

**The shadow** (the same reads; at the folded box from the fold on, the root's shadow alpha plus each glass copy's there times what that copy paints): with the veil set before the fold the cure's largest step is 0.013 and 0.014 in Chromium and 0.062 and 0.040 in WebKit (the release 0.014 to 0.020 and 0.060 to 0.069). With the veil set after the fold, the shadow at the folded box falls **0.046 and 0.051 in one frame at the fade's end in Chromium, and 0.052 and 0.052 in WebKit** (round 12 0.111 to 0.119; the release at most 0.015 a frame). This is what B2's cure leaves: below.

**The fade's own cells beside it** (`readings/r14/<engine>-fold.json`, `-fold-dark.json`, `-kfade.json`, `-rj8-refold2.json`, `-x-ended.json`, `-x-hold-lead.json`; 2 reads per tree):

| cell | engine | round 12 | the cure |
| --- | --- | --- | --- |
| the fold on scroll: the largest one-frame step at either place; the overlap's lowest strength | Chromium | 0.136, 0.136; 1 | 0.150, 0.139; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| the fold in dark | Chromium | 0.134, 0.128; 1 | 0.138, 0.128; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| keyframes' shape (Play its one persistent seat), open then close: the largest step | Chromium | 0.073 to 0.122 | 0.068 to 0.084 |
| | WebKit | 0.137 to 0.21 | 0.144 to 0.193 |
| the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | Chromium | 0 at 0.862 to 0.902; 0.157 to 0.159 | 0 at 0.843 to 0.900; 0.080 to 0.143 |
| | WebKit | 0 at 0.79; 0.168 to 0.180 | 0 at 0.79; 0.161 to 0.169 (the release, with no fade, 0.885 to 0.908 of the jump in one frame) |
| a CSS entrance the page has ended, the copy at the old place: the largest step | Chromium | 0.149, 0.135 | 0.199, 0.133 |
| | WebKit | 0.21, 0.21 | 0.21, 0.21 |
| a page's 3000 ms animation, the dock opened again two frames in: the copy behind the page; the step at the reopen (the page's own advance over that frame) | Chromium | 0, 0; 16.6, 25.1 ms | 0, 0; 25, 16.6 ms |
| | WebKit | 0, 0; 83, 88 ms | 0, 0; 82, 93 ms |
| the fold with the dock opened again two frames in (`fold-refold`): at the open box, the lowest the seat that ends where it started reaches; the largest step at either place; the overlap's lowest | Chromium | 0.84, 0.906; 0.16, 0.094; 1 | 0.847, 0.905; 0.153, 0.095; 1 |
| | WebKit | 0.79, 0.79; 0.21, 0.21; 1 | 0.79, 0.79; 0.21, 0.21; 1 |

The first frame of every fold reads as before: the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0.

### Round 14, B3: a static plate's veil under Reduce Motion

**Cause.** A static dock (`data-backdrop-mode="static"`) paints its plate as the live plate's veil laid over `--card` as an image, `linear-gradient(var(--glass-veil), var(--glass-veil)), var(--card)` (adaptive-legibility.css), and the veil's alpha is the tier the plate lerps on `--dock-expand-t` (dock.css). Under Reduce Motion that scalar takes its new value in the change's own frame, and every plate copy is a clone of the plate under the live root, so it reads the new value too. The fade's paint record (`first()`), the leaving copy's look and the overlap's ease carried `background-color`, `border-color` and `backdrop-filter` only. In the live mode the veil is the background colour, which they carry; in the static mode the colour is `--card` in both postures, so the overlap eased nothing, and the leaving glass, the coming glass and the overlap all painted the new tier from the change's first frame.

**Cure** (`dockMorphMeasure.ts` +21 −13, of which the code is +8 −5 and the rest comments, the README +2 −1, the test +26 −1; `readings/r14/r14-veil-change.diff`):

- the paint record takes the plate's `--dock-expand-t` with its colours;
- every plate copy is cut with `--dock-expand-t` written on it: the plate's new value (`tier`, read in `fade()`), or for the copy that leaves the recorded one, through its look. So each copy keeps the tier it was cut at whatever the dock does next, as it keeps its box;
- the copy that holds the overlap reads its tier from `--dock-t` (`--dock-expand-t: var(--dock-t)`), and its ease carries `--dock-t` from the recorded tier to the new one beside its colours. `--dock-t` is the plate's registered `<number>` (non-inheriting, read only by the plate's own `clip-path`, which a copy sets for itself), so it interpolates where the dock's own unregistered scalar and a gradient image would step; on a change back the hold eases from the `--dock-t` it shows;
- the comments and the README's sentence say so.

The hold is still one copy at full strength, so the overlap never thins and never takes a second backdrop (the plate's ink rule).

**Readings.** The capsule slot critic's `veil` cell as it reads (its `tools/critic-r3/probe.mjs`, copied to `tools/r14/veilcap/` with this lane's trees and the dock alone on each tree; `tools/r14/sumvcap.py`): Reduce Motion, the dock held at the end of its row, device scale 1, Playwright's held clock one 16 ms step a frame; at rest and 14 frames of an expand and of a fold, the mean luminance (of 255) of a band 40 × 3 px, 3 px under the open plate's top edge, its trailing end 30 px inside the open plate's. The largest one-frame step against the band's whole travel over the 15 reads, and their share; the release cuts the whole change in the change's first frame (share 1.00 in every static cell). `readings/r14/<engine>-vcap.json`.

| static backdrop | Chromium: the row at 14:55 | Chromium: the cure | WebKit: the row at 14:55 | WebKit: the cure |
| --- | --- | --- | --- | --- |
| 390, light, expand | 2.81 of 5.93 (0.47), first frame | 0.73 of 3.34 (0.22) | 2.71 of 7.22 (0.38), first frame | 1.10 of 4.59 (0.24) |
| 390, light, fold | **9.57 of 12.69 (0.75), first frame** | 0.96 of 3.33 (0.29) | **8.45 of 12.69 (0.67), first frame** | 1.18 of 4.88 (0.24) |
| 1440, light, expand | 2.71 of 4.72 (0.57), first frame | 0.49 of 2.01 (0.24) | 2.54 of 6.84 (0.37), first frame | 0.97 of 4.30 (0.23) |
| 1440, light, fold | **9.01 of 11.02 (0.82), first frame** | 0.73 of 2.01 (0.36), eighth frame | **7.63 of 11.93 (0.64), first frame** | 1.04 of 4.30 (0.24) |
| 390, dark, expand | 1.61 of 11.40 (0.14) | 1.67 of 11.64 (0.14) | 1.94 of 12.98 (0.15) | 2.05 of 13.15 (0.16) |
| 390, dark, fold | 1.45 of 11.40 (0.13) | 1.84 of 11.48 (0.16) | 1.79 of 12.98 (0.14) | 2.13 of 12.98 (0.16) |
| 1440, dark, expand | 1.48 of 10.46 (0.14) | 1.53 of 10.54 (0.15) | 1.82 of 12.79 (0.14) | 1.96 of 12.80 (0.15) |
| 1440, dark, fold | 1.93 of 10.46 (0.19), first frame | 1.68 of 10.46 (0.16) | 1.76 of 12.79 (0.14) | 2.09 of 12.79 (0.16) |

The row at 14:55 reads the capsule critic's figures for GM-12 alone (9.57 of 12.69 and 9.01 of 11.02 in Chromium, 7.63 of 11.93 in WebKit). On it the band jumps by day to the folded tier's lighter veil in the fold's first frame (224.8 to 234.4 at 390 in Chromium) and comes back down to the folded rest (221.7) as the fade runs, so its travel is two to five times the change. On the cure the band moves from the open rest to the folded rest and its travel is about the release's change, 2.0 to 4.9 levels. By night the tiers differ little and the band's change is the fade's own cross-fade of the glass and its shadow, which the row at 14:55 already eased.

On the change's first frame the probe reads each glass copy's veil: on the row at 14:55 every copy shows the new tier's alpha (0.06 on a fold by day, 0.1 by night); on the cure the copy that leaves shows the old one (0.1 by day, 0.14 by night), the copy that comes the new one, and the hold starts at the old one.

The one share over a third is Chromium's fold at 1440 by day: 0.73 of 2.01 levels, in the fade's eighth frame. There the band lies partly in the overlap (the folded pill is 56 px wide at the trailing end, the band 40 px from 70 px inside the open plate's end) and partly over the open glass alone, which fades out to the page there, and the two parts move on different curves around a small net change (the band reads 224.45, 224.55, 224.51, 224.22, 224.06, 223.75, 223.84, 223.11, 222.90, 222.80). So the same cell was read again with the band parted (`VEIL_BANDS=1`, static backdrop, 15:56 in Chromium and 15:59 in WebKit; `readings/r14/<engine>-vband.json`): `in`, 20 × 3 px at the folded pill's centre, wholly in the overlap the hold covers; and `out`, 40 × 3 px 20 to 60 px before the pill, the open glass alone. The largest step against the change, the release's one-frame step:

| static backdrop | band | the release | Chromium: the row at 14:55 | Chromium: the cure | WebKit: the row at 14:55 | WebKit: the cure |
| --- | --- | --- | --- | --- | --- | --- |
| by day, 390 and 1440, expand and fold | `in` (the veil's tier, held) | 9.46 in one frame (Chromium), 7.83 to 8.43 (WebKit) | **9.46 in one frame (1.00)** | 1.85 and 1.86 of 9.46 (0.20) | **7.83 to 8.09 of 7.83 to 8.43 in one frame (0.96 to 1.00)** | 1.33 of 7.83 to 8.43 (0.16 and 0.17) |
| by day | `out` (the open glass alone) | 1.75 (390) and 7.33 (1440); WebKit 5.21 and 10.52 | on an expand 0.87 of 1.91 (0.46) at 390 and 1.49 of 7.33 (0.20) at 1440; on a fold **9.46 of 11.21 (0.84) and 9.45 of 16.78 (0.56) in its first frame**, the leaving glass taking the folded tier | expand and fold alike, 0.87 of 1.91 (0.46) at 390 and 1.49 of 7.33 (0.20) at 1440 | on an expand 1.00 of 5.21 (0.19) and 2.13 of 10.78 (0.20); on a fold **7.83 of 13.04 (0.60) and 8.17 of 18.95 (0.43) in its first frame** | 1.25 of 5.21 (0.24) at 390, 2.13 and 1.87 of 10.78 (0.20, 0.17) at 1440 |
| by night | `in` | 1.48 and 1.50 in one frame; WebKit 0.27 and 0.30 | 1.48 and 1.50 in one frame | 0.94 and 0.95 of 1.64 (0.57) on an expand, 0.71 of 1.61 (0.44) on a fold | 0.27 and 0.30 in one frame | the band wanders 0.6 to 0.8 of a level over the fade, its largest step 0.52 to 0.83 |
| by night | `out` | 13.2 (390) and 18.21 (1440); WebKit 16.4 and 21.48 | 1.90 to 2.64 (0.14 to 0.16) | 2.06 of 13.2 (0.16), 2.64 of 18.21 (0.15) | 2.44 to 3.17 (0.14 to 0.16) | 2.35 to 3.18 (0.14 and 0.15) |

In the overlap by day the hold's tier now takes 9 frames of no more than a fifth each (234.27, 234.27, 233.39, 232.50, 230.64, 229.90, 229.25, 227.41, 226.57, 225.76, 224.81 on an expand), where the row at 14:55 took the whole 9.46 levels in the change's first frame, as the release does. By night the two tiers are 1.5 levels apart, and a uniform field of 8-bit pixels can only show that in whole levels: the cure moves it in two steps of about a level, a third and two thirds of the way through the fade (41.22, 41.29, 40.35, …, 40.38, 39.65), where the release and the row at 14:55 move it in one. No ease can take a 1.5-level change across in steps under half a level there. In WebKit the two tiers by night are under a third of a level apart in that band, and it wanders by under a level over the fade on the cure. The open glass alone (`out`) moves on the fade's own cross-fade: by day at 390 its whole change is 1.91 levels, and its largest step of 0.87 is in the fade's eighth frame on the cure as on the row at 14:55, which B3 does not touch. The main band's 0.36 at 1440 is the two parts and the pill's rounded end, its edge and its shadow, which lie in it, moving on their own curves; each part reads at most 0.20 there.

**With the live backdrop** the cure and the row at 14:55 read the same in every one of the 16 cells, to the hundredth, in both engines: the change only writes custom properties that the live plate's colour ease already covers. By day the largest share is 0.15 to 0.22. By night in Chromium the band's whole change is 1.1 to 1.7 levels of 255 (the release cuts it in one frame), the fade's cross-fade moves it about a level up and down on the way, and one frame carries 0.97 of 1.75 (0.55) at 390 and 0.96 of 1.69 (0.57) at 1440; the capsule critic read the same cell on round 12's row at 1.55 of 1.81. It is not the veil's, and it is under a level; I record it as read and did not take it further. WebKit by night: 0.17 to 0.22.

**The fade's own cells on the cure** (`tools/r14/chain-v.sh` `final`: the fold in light and in dark, and daraksha's veil set 60 ms before the fold and three frames after it, on `b14-pre` and `b14-cure`, 2 reads each; `readings/r14/<engine>-final-*.json`): the cure reads as the row at 14:55. The fold's largest step at either place: Chromium 0.128 and 0.134 (the row 0.136 and 0.122), dark 0.136 and 0.137 (0.136, 0.133); WebKit 0.21 in every read of both; the overlap's lowest strength 1 in every read. With the veil, the seat where the dock goes paints the host's opacity on its region times the fade's strength to within 0.001 in Chromium and 0.005 in WebKit in every frame of every read of both, as in the reads above.

**The unit test** gains one case: on a fold the glass that leaves keeps `--dock-expand-t: 1` and the glass that comes `0`; the hold reads `var(--dock-t)`, starts at `1`, and its ease carries `--dock-t` from `1` to `0`, paused and stepped on the fade's clock. Over the row at 14:55 it fails (`expected '' to be '1'`) and the other nine pass (`readings/r14/pre-fade-unit.txt`); on the cure all 10 pass (`cure-fade-unit.txt`).

**What it left** (round 15 cures it: "Round 15, S3" above). A change made during a fade that is not a change back (each copy fades out where it stands and the new box fades in) cancels the hold's ease, and the hold then shows its first keyframe's colour and tier as it fades out, not what it showed. That was so for its colour before this round; it is not read, and a change back, which is how a dock is changed inside 140 ms, does not take that path.

### What the filter brings with it

- **A containing block.** A filter makes its element the containing block of absolutely and fixedly placed descendants, which an opacity does not. So at the new place the fade's filter is on each box a persistent region's content makes, through a `display: contents` wrapper to what it holds (round 15), and a rim in the persistent slot, placed against the dock's box, keeps its box. What the region paints itself (a background, border, `::before` or `::after` a site gives it) and a text node placed bare in the region or in such a wrapper take no filter, and show at their new place at full strength in the change's first frame (the `pseudo` cell, round 15). No consumer paints a region itself or places text in one bare: fourier's `#persistent-end` and keyframes' `#persistent` each hold a component whose root is the seat; daraksha's SiteDock wraps its `#persistent-end` in a `display: contents` div that holds the Motion page's Play and Throw, which the walk reaches; daraksha's HeadDock places its two regions and paints neither, and does not fold (each read from its `origin/master`). The copy at the old place is placed absolutely, so it is that containing block already.
- **A lens.** A filter on an element, like an opacity under 1, makes it the backdrop root of a lens inside it (morph.css's fence, "NO FILTER ON AN ANCESTOR OF A LENS", is about authored CSS at rest). Round 12's fade set the region's opacity for the same 140 ms. On a bare page (`probe-glass.mjs`, `readings/r14/glass-*.json`), a glass box at `filter: opacity(0.5)` paints as one at `opacity: 0.5` to within 2 levels of 255 in Chromium (mean 0.3) and 1 in WebKit (mean 0), and a glass box at full strength inside a parent at `filter: opacity(0.5)` paints as inside a parent at `opacity: 0.5` to within 1 level in both (means 0.13 and 0). A lens inside a seat in a dock is not read.
- **A host's own filter on a seat.** The fade's filter is the element's own computed filter at the change with `opacity(k)` after it, so a host's filter set before the change shows through, held at its value at the change for the 140 ms, and a filter in the seat's own style is back in that style from the fade's second frame. A filter the host writes into the seat's own style during the fade stays the host's (round 17): it shows when the fade ends, in one frame, whatever transition the host gives it (the named residual under "Round 17, B1"). A dock icon button's press darkening (`brightness`, at most 4 %, `icon-button.css`) on a persistent seat pressed as the dock changes takes its live value when the fade ends. A host's transition of a seat's filter that the fade's first-keyframe write starts in WebKit turns back from the fade's second frame, under the fade (round 15's B2, read); a host filter that itself ends in `opacity()` would be read as the fade's strength (not read).
- **The dock's shadow.** As in round 12, the root's `box-shadow` is off for the fade and the glass copies carry the shadow the root had at the change, at the plate's opacity; since round 17 that is the root's shadow with a site's own `style` on the dock in it, and the root has the site's value back at the end. A host that changes the root's shadow by a rule during the fade (daraksha's veil turns it off with the plate) has its own value show when the fade ends: 0.050 to 0.055 in one frame this round, where the shadow at rest is 0.12 to 0.14. Accepted for 11.2.0 as a named residual by the orchestrator's ruling, its cure for 11.2.1's reduced-motion lane ("Round 15, S1" above). A host that writes the root's shadow into its style during the fade: the residuals under "Round 17, B2".

### What a copy does with each kind of animation in the region, at the fold

As round 12's table (`r12/ROOT.md`), with one change: each runs or holds for as long as the copy is in the page, and is cancelled with it when the copy is taken away (B1).

| the region's animation at the fold | the copy, at the old place, while it fades |
| --- | --- |
| a page's, running (script, CSS animation or CSS transition) | runs on from the page's start time at the page's rate |
| a page's, running but not yet started | starts with it on the next frame |
| a page's, paused, or finished with a fill forwards | held at the page's time |
| a page's, finished with no fill forwards, or idle | none; the copy's own start of a CSS animation is cancelled |
| a page's on a scroll timeline | the copy's own, from the page's stylesheet, on the same scroll |
| a page's on a timeline of its own | held at its time |
| glass's own (a rim's glide) | held at its time, and taken back on a change back |
| a host's opacity transition set on the region while the copy fades (a veil) | the copy's own, from the page's stylesheet: the copy carries the region's classes |

The last row is new to the table and read this round (the veil set three frames after the fold, the copy at the open place).

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`) gains two cases. One: a page's loop on the seat, a fold, a change back; the copy left at the old place is out of the document and every animation that was on it is idle, and so is every animation on the copies at the fade's end. Two: the host sets the plate's and the seat's opacity to 0.4 while the fade runs; the plate's copies take 0.4 in the next frame, the fade's strength is an `opacity()` filter on what the seat holds, and at the end the plate and the seat keep the host's 0.4 and the filter is gone. Over round 12's source both fail (`expected 'running' to be 'idle'`, `expected '0' to be '0.4'`) and the seven before pass (`readings/r14/r12-fade-unit.txt`); on the cure all 9 pass (`cure-fade-unit.txt`).

### What round 12 left, as it stands

The residual paragraphs of `r12/ROOT.md` ("What S1 leaves") stand: a write the page makes after a change is not copied; the hand-off frame moves the page's animation by that frame's own advance; an animation on a timeline of the page's own is held; the clone's own effects (a `<canvas>` copies blank, an `<iframe>` or `<video>` loads again, a custom element runs its connected callback).

## GM-5: the rim draws a scroll in its frame and glides a jump

Landed on `release/11.2.0` as `49cc730ea`, byte for byte `rows/GM-5.patch` (`6372b3b2…`). The rim's own test files pass on the cure (below). Its jump and stream cells were not read again; this round reads the rim only in the fade (its hand-off).

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`). Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`). Round 6 and its critic read it in both engines (`r7/ROOT.md`). Not read again.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: the release is unchanged since round 15 (`b172fbfed`), and no carousel or deck file changed between `d515ec44b` and `b172fbfed`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`, byte for byte `r16/o29/`). GM-12 is not ported: the line has no fade.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's. Round 7 and its critic read it on the line in both engines, and the round-13 critic type-checked it and ran its test files there again (52 of 52). **Sound to port: yes**, with the five cases the release's commit names.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2677 tests without the ports and 2680 with them, the same 38 failing names in both. No new failure from the ports.

## The consumers

Read only, each from its `origin/master`, at the commits the round-16 critic read: daraksha `2ae018b`, fourier `8fa4188`, keyframes `fae4b7c4`, sci-report `bbcbd503`, value.js `b447e4304`, Home Assistant `a820751bb`, gaggle `648b2b05` (`git grep` over each). In the `.vue` files that render a `GlassDock` (value.js 1, keyframes 6, fourier 5, daraksha 4; atlas, Home Assistant and gaggle none), no `style` on the dock carries a `box-shadow` and nothing writes a seat's `filter`; across atlas's, value.js's, keyframes', fourier's and daraksha's source (tests and docs left out) I found no `style.filter`, `setProperty("filter", …)` or `:style` binding with a `filter` in it. daraksha's HeadDock and PhraseTray set `box-shadow: none` on the dock from their stylesheets, which the fade does not write: there the root's own style holds no shadow, so `shadowBack` removes the stand-down and the stylesheet's `none` stands again, as in round 16. No consumer meets B1, B2 or the residuals today.

## Unit suites on the release

- The fade's test file: 16 of 16 pass on the cure (`readings/r17/cure-fade-unit.txt`); over round 16's source the critic's three cases fail and the thirteen before pass (`r16-fade-unit.txt`).
- The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror; `tools/r17/units.sh`, each under `guarded --light`): the cure 41 files, 397 passed, 1 expected fail, 1 skipped (`readings/r17/cure-units.txt`); round 16 read 41, 394, 1, 1, and the critic's `cr16-alt` 41, 397, 1, 1. The skip is `dock-trigger-subpath.test.ts`, which waits on a built `dist/`.
- The src type-check on the cure is clean (`cure.tsc-src.txt`); the test type-check has the release's 2 errors, both in `FourierField.smoke.test.ts`'s self-import of a subpath that resolves only once `dist/` is built (`cure.tsc-test.txt`).
- The cure's whole suite (`tools/suites.sh` under `guarded`, queued at 20:53 and run to 21:02:37 after a wait on the machine's load, `readings/suites/r17-cure.*`): the src type-check clean, the test type-check the release's 2 errors, and against the release at `b172fbfed` (round 12's `r12-base` run, `tools/r11/suite-diff.mjs`, `readings/r17/suite-diff.txt`) 2890 tests against 2874, 39 failing in both, the same 42 failing names; none fails only on the cure. Against round 16's cure (2887) the same 42 names. The 16 more than the release are the fade's test file.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r17/stack.txt`). On `b172fbfed` two other lanes' patches still apply forward: the sheet lane's `cure.patch` (`5d200f87…`) and the slider press lane's `cure.patch` (now `48276b44…`). GM-12 applies alone, over each and under each, shares no file with either, and in one order (the release, the slider press row, the sheet row, then GM-12) nothing fails (`readings/r17/order-rc4-rc5.txt`). The surfaces lane's four, GM-4b, GM-8, GM-5 and dock-safari's `landing-11.1.3.patch` reverse-apply. `cure.patch`, `rows/GM-12.patch` and `b17-cure`'s committed tree give one tree (`c7330a41…`). The capsule slot's `M-26.patch` (`6af83e43…`, unchanged since 14:07, cut over round 12's GM-12) applies over round 12's GM-12 and not over this round's; a three-way merge of `dockMorphMeasure.ts` meets the same seven places as in rounds 14 to 16: this round's lines 978 to 979, 1028 to 1033, 1088, 1114 to 1117, 1129 to 1134, 1143 to 1145 and 1288 to 1290 (`readings/r17/capsule-over-gm12.txt`). Conflicts 1, 6 and 7 are this round's three writes of the root's `box-shadow`, beside M-26's lifts and sets of the capsule plate. LANDING names every hunk of GM-12 that moved since round 15's row and since round 12's, by patch line and source line, and the re-cut at each.

## Trees and readings

**Readings.** `readings/r17/` holds every browser read of the round (each named `<engine>-<cell>.json`, with its part's log), the chain log, the build log, the cut (`cut.txt`), the stack, order and capsule checks, the moved lines since round 15 and since round 12 (`moved-since-r15.txt`, `moved-since-r12.txt`), the units, the fade test over round 16's source, the type-checks, the shadow residuals' reading (`shadow-write-unit.txt`), round 16's `cure.patch` as the trees took it (`r16-cure.patch`) and this round's change against it (`r17-change.diff`). `readings/r17/sums.txt` has every figure above (`tools/r17/sums.sh`).

**Trees.** `trees/b17-cure` (the release with round 16's row, `alt.diff` and the three cases committed, and its witness page; 30 MB) was deleted at 21:03, once every reading above was taken, and `b17-r16` (29 MB) at 20:58; each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Either is remade by `tools/r17/tree.sh` (`tree.sh b17-r16 b172fbfed readings/r17/r16-cure.patch`; for `b17-cure` the same, then `git apply` of `readings/critic-r16/alt.diff` and of `readings/critic-r16/unit-cases.diff`, or `tree.sh b17-cure b172fbfed cure.patch` for the same committed tree). The critics' trees (`cr*`) are not this seat's and were left; `cr14-base` was read only.

## Deviations

- The release control is the round-14 critic's built tree `cr14-base`, read only, in place of a new archive of the same commit: it holds `b172fbfed` with no GM-12, and its build is that critic's. No file of it was written.
- The fade's own cells were read once per tree. The change-back cells beyond the first frame (two and three frames in, the reopen in the fold's own task and in the task after, `tlong`, `tbright`, `tinline`, dark) were not read again: round 16 and its critic read them, and this round's change reaches only a face whose style no longer holds the fade's write, which none of those cells has.
- The two shadow residuals were read in happy-dom only, from a copy of the fade's test run once and removed; no browser read of them.

## Not run

- The `pseudo` cell is the region's own paint, which the cure leaves at full strength by design; it is read and named, not cured.
- A seat a site puts in a region during the fade (a keyed swap, a new element) takes no fade at the new place: the faces are the boxes the region held at the change (the round-15 critic's note). Not read.
- B3's band (the capsule critic's `veil` cell), keyframes' shape, the ended entrance, a page's animation through a change back and the leak cells were not read again: this round changes only what the fade writes back into a face's and the root's own style, which none of them reaches differently. Round 15's and 16's reads stand.
- daraksha's own Motion page: the `contents` cell is its shape on my copy of fourier's dock, not daraksha's SiteDock.
- A lens inside a seat in a dock (unchanged from round 14).
- The `veil` cell with a capsule: that is the capsule slot's re-cut over this row.
- GM-5, GM-4b and GM-8 have landed and were not read again this round, nor were the ports for atlas's line (unchanged).
- Safari itself (no `safaridriver`, by the brief), and frame cost (no GPU lane). Playwright's WebKit is the engine build, not the app.
