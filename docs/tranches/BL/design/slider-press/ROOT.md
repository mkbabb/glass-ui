# The held slider's press sign (11.2.0-rc.4): the root

Round 3, build seat (claude-opus-5-5), 2026-12-04, from 17:55. Round 2's critic (17:15 to 17:53, `critique.md`) found two blocking items in the thumb layer round 2 added. The layer was a background image on every scrubber thumb at rest, which keyframes.js's and fourier-analysis's thumb specs read. A translucent site thumb took 2.6 times the fill's step. The orchestrator's ruling (17:54) adds two residues to cure or name, a context-menu rule, and the records.

This round keeps round 2's hold gate, exits cell and the unit test's frame, and replaces round 2's fill step and thumb layer with one construction: the Dialog close plate, laid on both parts of the segment. Base: release/11.2.0 at `b172fbfed` (rc.4's version commit `0c8e590a6` and its ratchet rebind; no tag), read at 17:55 and again at 20:09. One patch, `cure.patch`, in five files.

## Cause

rc.4's release stopped before its tag on one exits cell, "still · a Slider holds still under reduced motion" (`tests-visual/release-11-1-1-reduce.spec.ts:481`), red in both desktop engines and green on rc.3. The cell filmed the fill's computed `transform` through a held mouse press under reduced motion and asked for three runs, rest, pressed, rest.

- Row 150 (`1520836d4`) removed the held fill's scale, the reduced-motion `scale(1, 0.97)` included, so the fill holds `transform: none` on every frame. That is the cure it was landed for: a scaled fill ran its end past the thumb.
- Row 219 (`0ade24dd8`) removed the other press sign the fill had, the grasp register's ink shed.

After both, a held slider showed the hand only by its value moving, against the breath-of-life law. The cell was filming a channel the press no longer used. The ruling (11:57): a held slider shows its press in its fill's ink, never in its shape.

### What round 2 met, at its root

Round 2 stepped the fill's paint channel, `color-mix(in oklab, var(--liquid-fill-tint), var(--foreground) 12%)`, and laid the same step over a site's thumb as a background image of that channel. Each item the critic and the ruling name comes from those two choices:

1. **The thumb's own background (blocking 1).** The layer was the thumb's `background-image`, so every scrubber thumb read `linear-gradient(rgba(0, 0, 0, 0), …)` at rest where the base reads `none`. keyframes.js's `test/e2e/slider-thumb.spec.mjs:84` and fourier-analysis's `web/e2e/o41-shell-rows.spec.ts:34` assert `none`.
2. **A translucent thumb (blocking 2).** The layer painted the whole stepped colour over the thumb's own colour. On an opaque thumb that is exact. On a translucent one (fourier-analysis's row with no hue in dark takes glass's dark fill ink, the page's ink at 22 %) it paints the thumb's colour twice, over a fill cap that has already stepped beneath it.
3. **The mixed page ink (residue 1).** In dark, glass's fill ink is itself a mix of the page's ink, so the held step mixed a mix of the ink with the ink. With a site's `--foreground` set to a `color-mix()`, both ends held mixes and Playwright WebKit's page process aborted.
4. **The passing seam (residue 2).** The fill's channel tweened from the tint to the step in oklab while the thumb's layer tweened from clear in sRGB, so the two parts ran apart while the spring settled.
5. **The rest tint clock.** The fill's channel carries rc.3's tint as well, so moving its release leg to the press clock moved a host's colour change at rest from 200 to 283 ms. It also left the comment at `liquid-fill.css:48-51` stale.

#### No private registered colour resolves the ink in WebKit

The ruling asks for a private registered colour (`@property --_…`) that resolves the ink before the mix, if one cures the crash. Read on static pages in Playwright WebKit 26.5, a fresh context per form, with html's `--fg` a `color-mix()` (`tools/r3/crash.mjs`; `readings/r3/crash-webkit.json`, `crash2-webkit.json`):

| form | light | dark |
| --- | --- | --- |
| round 2's step on glass's dark fill ink: `mix(mix(ink 22 %, transparent), ink 12 %)` | crashes | crashes |
| the step's ink end through `--_ink` (`<color>`, `--_ink: var(--fg)`) | crashes | crashes |
| glass's dark fill ink through `--_ink` as well, both ends | crashes | crashes |
| the same with the weight a literal `12%`, not a `calc()` | crashes | crashes |
| the tint itself registered (`--_tint: mix(ink 22 %, transparent)`) | crashes | crashes |
| `--_ink` registered and set to a literal `oklab()` | lives | lives |
| a literal three-deep mix of plain colours | lives | lives |
| a plain colour mixed with the mixed ink (one end) | lives | lives |

`getPropertyValue("--_ink")` serializes as a plain `oklab(…)`, but a registered colour that takes `var()` of a mixed ink still aborts the page wherever it is mixed again. WebKit keeps the mix behind the registration. So no private form cures it, and the root lies elsewhere: the step mixed a tint that can itself hold the ink, with the ink.

## Cure

### The press plate (`src/components/slider/styles.css`)

How glass already shows a press without a change of size:

| control | rest | hover | press |
| --- | --- | --- | --- |
| Dialog's close plate (`dialog/styles.css:128-151`) | a clear `::before`, `inset: 0`, `border-radius: inherit` | `--foreground` at 5 % | `--foreground` at 12 %, its `background-color` on the press clock |
| quiet Button (`button/styles.css:256-262`) | none | tone at `--fill-hover` (5 %) | tone at `--fill-selected` (12 %) |

**The rule reused is the Dialog's close plate**: a `::before` over the part, painted `color-mix(in oklab, var(--foreground) calc(var(--fill-selected) * 100%), transparent)` while pressed, with its background colour on the press clock. **The token is `--fill-selected`** (`tokens/color-radius.css:157`, 0.12), the quiet Button's press rung. Nothing new is named, public or private.

```css
/* after the held fill's transition rule */
@media not (forced-colors: active) {
    .glass-slider:not([data-variant="spectrum"]) :is(.slider-range, .slider-thumb)::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        mask-image: linear-gradient(#000, #000);
        transition: background-color var(--spring-press-duration) var(--spring-press);
    }

    .glass-slider:not([data-variant="spectrum"]) .slider-thumb::before {
        mask-image: linear-gradient(var(--slider-thumb-bg, transparent), var(--slider-thumb-bg, transparent));
    }

    .glass-slider[data-held]:not([data-variant="spectrum"]) :is(.slider-range, .slider-thumb)::before {
        background-color: color-mix(in oklab, var(--foreground) calc(var(--fill-selected) * 100%), transparent);
    }
}

/* the reduced-motion block names the plates' selector beside the others */
```

What each part of it does:

- **One plate on each part of the segment.** While held, the fill and the thumb each take the plate, laid over their paint on a `::before`. Neither part's own paint changes: the fill's background and its paint channel are untouched (`fillBgs` 1 on every film), and the thumb's background colour and image read what they read on the base.
- **A site's thumb painted in the fill's colour stays the fill's end on every frame.** Both plates take the same value at the same style change, on the same clock, so on every frame they carry one colour (`platesEqual`, every frame of every film, in both engines). An opaque thumb of the fill's colour and the fill under the same plate paint the same pixels.
- **The thumb takes its plate where it paints its colour.** The thumb's plate is masked by `--slider-thumb-bg`, so:
  - an opaque site colour takes it whole;
  - a translucent one takes a share in proportion, while the fill's own plate shows through it from beneath;
  - glass's own thumb names no colour, so its mask is clear. It is the page's ink already, which the plate would leave as it is.
- **The fill's plate is masked whole** (`linear-gradient(#000, #000)`). In Chromium, a masked layer blends by another path than an unmasked one, one 8-bit step apart. With the fill's plate unmasked, an opaque fill-coloured thumb read a held seam of 1 (red 201 against 202 in light). With both masked it reads 0 (`readings/r3/c-diag-seam.json`, `c-diag-seam2.json`). WebKit reads 0 either way (`w-diag-seam2.json`).
- **No mix of mixes.** The plate mixes the page's ink with `transparent` and nothing else, the Dialog plate's own shape. A mixed page ink makes one end a mix, which WebKit resolves (Readings: the page lives in both schemes). The fill's tint is never mixed with the ink, so residue 1 is cured at its root.
- **Only `data-held` carries the plate, never `:active`.** `data-held` is the hold `useDockHold` sets:
  - a mouse's main button sets it at the press;
  - a finger or pen sets it once the slide starts;
  - it sits on the root, so either end of a range sets it alike.
  
  A disabled slider never takes the hold. `:active` also matches a disabled press and a still finger.
- **The press clock both ways**, `--spring-press-duration` (0.28 s × tempo) on `--spring-press`, set on the plate itself, so the press and the release share it. **Under reduced motion** the plates' selector joins the reduced-motion block's list at `0s`, so each step lands in one frame.
- **The paint channel is untouched**, so:
  - the release rule is the base's, and a host's colour change at rest eases on the fast clock as on the base;
  - `liquid-fill.css:48-51` stays true;
  - the tint browser test's page needs no change (round 1's fixture fix existed only because the held paint read `--foreground` and `--fill-selected`).
- **Forced colours.** The three rules sit in `@media not (forced-colors: active)`, so no `::before` is generated there. The fill stays `Highlight`, the thumb `Canvas`.
- **The spectrum** is left out: its thumb is a clear ring and its range paints no fill.
- **The shape.** No transform, scale or size leg anywhere. The plates are absolutely placed in their part's own box, so neither part's layout moves.
- **The gate.** `tests/styles/color-mix-endpoints.test.ts` passes. The plate's two ends are `--foreground` and `transparent`.
- **The build.** lightningcss emits the held plate outside `@supports (color: color-mix(in lab, red, red))` as `background-color: var(--foreground)`, the ink whole, where `color-mix()` is missing. It does the same for the Dialog's close plate (`:where([data-slot=dialog-close]):active:before{background:var(--foreground)}`), so this is the house build's form for this rule. It also writes `-webkit-mask-image` beside `mask-image`.

### The hold takes a primary press, and a context menu ends it unless the page cancels it (`src/components/dock/composables/useDockHold.ts`)

```ts
// A context menu takes the press's release (WebKit sends none after it, for a
// Control-click as for a right press), so its opening ends the hold. A page that
// cancels it opens no menu and the release still comes, so the event is read once its
// dispatch is over, after the page's own handlers.
function onWindowMenu(event: Event): void {
    setTimeout(() => {
        if (!event.defaultPrevented) onWindowRelease(event);
    }, 0);
}

function onPress(event: Event): void {
    // Only a primary press is the hand, as for the slider's own grab. A `touchstart`
    // has no button.
    if (((event as Partial<PointerEvent>).button ?? 0) !== 0) return;
    …
    window.addEventListener("contextmenu", onWindowMenu, true); // and removed beside the others
```

- **The gate** is round 2's line, kept: it matches the slider's own grab (`Slider.vue:133`, `event.button !== 0`). A touch's or a pen tip's `pointerdown` has button 0, and a `touchstart` has none.
- **The context-menu end** follows the sheet lane's rule (`sheet-rows/cure.patch`, `endPresses`):
  - it listens in the capture phase, so a page handler that stops the event cannot hide it;
  - it reads `defaultPrevented` in a task after the dispatch, after every page handler.
  
  A page that cancels the menu keeps the hold, and its release ends it. Otherwise the menu's opening ends the hold. The release handler already ends a hold on an event with no pointer id (WebKit's `contextmenu`) or with the owner's id (Chromium's).
- A deferred read can land after the press's own release (Chromium sends `pointerup` after a Control-click's menu). Then it releases a released token, which is a no-op (`useHoldToken.release` returns when not held).
- `useDockHold` is internal: the dock barrel does not export it, and its one caller is the Slider.

### The exits cell (`tests-visual/release-11-1-1-reduce.spec.ts`, the `still` cell and its header line)

The film reads both channels on every frame:
- the fill's `transform` must be `none` throughout;
- the fill's ink, its plate's computed `background-color` (`getComputedStyle(fill, "::before")`), must fall into three runs, rest, pressed, rest.

The clocks half reads one more part, the fill's plate (`getComputedStyle(fill, "::before").transitionDuration`), so the phone forms read the plate's zero clock too. The cell's title is unchanged, so the release's resume step finds it by the same `-g "still"`.

### The unit test (`tests/components/ui/slider/press-ink.test.ts`, new)

Eight cases.

Five read the stylesheet, as `hover.test.ts` beside it does:
1. The held plate is `color-mix(in oklab, var(--foreground) calc(var(--fill-selected) * 100%), transparent)` on both parts, inside `@media not (forced-colors: active)`, masked whole.
2. No selector with `:active` paints.
3. The plate eases on the press clock, and the reduced-motion block names it at `0s`.
4. No rule on the fill moves it.
5. No held rule touches the thumb's own background, and the thumb's plate is masked by `--slider-thumb-bg`.

Three mount a Slider:
6. A right-button press takes no hold, where the main button takes one.
7. A `contextmenu` ends a hold once its dispatch is over.
8. A cancelled `contextmenu` keeps the hold until the release.

On the base six fail and two hold: the shape case (row 150 is in) and the cancelled menu (the base ignores menus).

### The CHANGELOG (rc.4's bullet "A slider's thumb and fill hold their shape")

One sentence, after "its end stays at the thumb":

> While a slider is held, with the main mouse button or once a finger starts to slide it, its fill, and a thumb coloured with `--slider-thumb-bg`, take a light wash of the text colour, as a pressed button does, easing in and out, or at once under reduced motion, and the thumb's own background stays as you set it.

The register lint finds nothing in it, and it carries no row, commit, M- or GM- ids.

## release/11.1.2

**release/11.1.2 does not carry row 150**, nor 219. It is still at `7d760cd54`, and neither `1520836d4` nor `0ade24dd8` is its ancestor. Its held fill still squashes `scale(1, 0.97)` under reduced motion (`slider/styles.css:328-330`), so its press still shows. No second patch is cut.

## Readings

All on the cure, `cure` in `trees/r3` (an archive of `b172fbfed` without `docs/`, its own git root, `node_modules` linked; branches `base`, `r2` = round 2's `cure.patch` applied alone, `cure`). The probe page is the critic's round 2 page, unchanged (`tools/r3/app/`):
- `p` glass's scrubber, `r` a range, `d` disabled, `m` disabled under the hand;
- `v` a site's thumb in the fill's colour, `g` a site's thumb of its own colour on gold;
- `t` fourier-analysis's row with no hue, `i` an image thumb by a site rule;
- `x` vertical, `k` a host's colour change, `o` and `f` in a card on an overlay plate.

Built for `base`, `r2` and `cure` with the demo's dist config and served statically (`tools/r3/build.sh`, `run.sh`, `probe.mjs`). One browser per run, a new context per reading, all closed in `finally`; each server stops on exit. Chromium 149 (Playwright's headless shell); Playwright WebKit 26.5, every WebKit run under `guarded --exclusive webkit`. Summaries: `readings/r3/c-sum.txt`, `w-sum.txt`.

### The exits cell, `still · a Slider holds still under reduced motion`

The release seat's two untracked wrappers (`driver/private-vite-cache/`), a private Vite cache, a free port, `--workers=1`, `-g "still"` (`tools/r3/cells.sh`, `webkit-chain.sh`). "base" is the cure's spec file on `b172fbfed`'s source. `readings/r3/x-*.{json,log}`, `x-summary.txt`.

| project | base | cure |
| --- | --- | --- |
| chromium-desktop | **fail** on the runs assertion: transform `none` on every frame; one ink, `rgba(0, 0, 0, 0)` × 136 | **pass**: transform `none`; rest × 2, `oklab(0.216128 … / 0.12)` × 61, rest × 73 |
| webkit-desktop | **fail** on the runs assertion: transform `none`; one ink × 70 | **pass**: transform `none`; rest × 1, `oklab(0.216129 … / 0.12)` × 31, rest × 37 |
| chromium-phone | not run (its read is the clocks) | **pass**: root, track, fill, the fill's plate and thumb on `0s` |
| webkit-phone | not run (the same) | **pass**: the five parts on `0s` |

On both legs the clocks read `0s` for every part, the plate included (on the base the fill's `::before` is not drawn and reads its initial `0s`).

### The fill: ink, shape and end (`ink`, `vert`, `range`; 1440, a mouse)

| | Chromium | WebKit |
| --- | --- | --- |
| light: the plate, rest → held | `rgba(0, 0, 0, 0)` → `oklab(0.216114 … / 0.12)`; painted [254, 206, 140] → [226, 184, 126], Δ 38.3; after Δ 0 | the same values, Δ 38.3, after Δ 0 |
| dark: the plate, rest → held | → `oklab(0.926146 … / 0.12)`; painted [82, 75, 68] → [100, 94, 87], Δ 32.3; after Δ 0 | → [98, 94, 88] from [80, 75, 70], Δ 31.8; after Δ 0 |
| the fill's own background | one value on every frame of every film | the same |
| the step with motion | in 300 to 308 ms (to the settled value, past the spring's overshoot), out 283 to 285 ms | in 283 to 284 ms, out 284 ms |
| under reduced motion | 0 frames between, each way: rest × 13, held × 146 to 157, rest × 85 | 0 frames between |
| shape | transform `none` on every frame of every film | the same |
| the far end against the thumb | ≤ 0.0156 px on every held frame (145 to 157 held frames), cross axis 0 | ≤ 0.0156 px (68 to 78 held frames) |
| vertical scrubber | the same step; end ≤ 0.0156 px (97 held frames); in and out 283 to 284 ms | the same (46 to 49 held frames) |
| each end of a range | both ends step and return, transform `none`, end 0 | the same |

Light and dark, motion and reduced, each.

### The thumb (`thumbs`, `seamfilm`)

Painted 6 px crops of the thumb and 16 px crops of the fill, hovered at rest, held 500 ms, and 600 ms after the release. The values are identical in both engines and the same under motion and reduced, except where the table names WebKit. The thumb's own computed `background-color` and `background-image` are the same at rest and held for every thumb (`ownBgKept`).

| thumb | light: thumb step, fill step, seam rest/held | dark: thumb step, fill step, seam rest/held | after |
| --- | --- | --- | --- |
| glass's own (`p`, the page's ink) | 0 (the same pixels, [28, 25, 23]), 38.3 | 0 ([233, 230, 226]), 32.3 (WebKit 31.8) | Δ 0 |
| a site's, in the fill's colour (`v`) | 25.5, 25.5, **0 / 0** | 26.2, 26.2, **0 / 0** | Δ 0 |
| fourier-analysis's row with no hue (`t`) | 38.3, 38.3, 0 / 0 (the warm capsule, opaque) | **30.6, 32.3**, 59.5 / 57.8 (WebKit **29.4, 31.8**, 59.5 / 57.2) | Δ 0 |
| a site's, its own colour (`g`) | 46.2 ([249, 245, 236] → [222, 218, 210]) | 3.5 | Δ 0 |
| an image by a site rule (`i`) | 0, its image kept ([255, 255, 255]) | 0 | Δ 0 |

- **The opaque thumb in the fill's colour** keeps a held seam of 0 in both engines, light and dark, motion and reduced.
- **The seam film** (`v`, every frame from rest through the press and the release) reads the fill's plate and the thumb's plate on every frame. They are the same computed value on every frame of every film (143 frames in Chromium, 72 to 73 in WebKit), with motion and reduced. Each part's colour with its plate laid over, drawn on a canvas, differs by 0 on every frame. The passing seam round 2 left (up to 5.5) is gone.
- **The translucent thumb** (`t` in dark, glass's dark fill ink at 22 %) steps less than the fill: 30.6 against 32.3 in Chromium, 29.4 against 31.8 in WebKit. Its seam to the fill, 59.5 at rest (the base's own), reads 57.2 to 57.8 held. Round 2 read 82.6 against 31.8, with a seam of 110.3.
- **The thumb's plate clock** is the fill's: the plates are one value on every frame.

### The hold (`right`, `ctrl`, `ctrlCancel`)

| press | base, Chromium | base, WebKit | cure, Chromium | cure, WebKit |
| --- | --- | --- | --- | --- |
| right button | held for the press (47 to 48 frames), cleared by its release | held, and still held 2000 ms after the release | **never held**; the ink never moves | **never held**; not held at 2000 ms or after a left click |
| Control and the main button | held at 400 ms; `pointerup` clears it | held at 400 ms and 500 ms after the release (no `pointerup` comes) | **no hold read** at 400 ms; the menu's opening ends it | **no hold read** at 400 ms or 500 ms after |
| Control and the main button, on a page that cancels the menu | held at 400 ms, cleared by `pointerup` | held at 400 ms, cleared by `pointerup` (which comes once the menu is cancelled) | **held at 400 ms**, cleared by `pointerup` | **held at 400 ms**, cleared by `pointerup` |

Light and dark, motion and reduced, each. A right press still moves the value through reka on the base and the cure alike.

### What shows nothing

- **A disabled press** (both engines, light and dark, motion and reduced): `:active` matches, 0 held frames, one plate value through the film, painted Δ 0, transform `none`.
- **A slider disabled while held** (`m`) keeps the plate until the release, then reads rest. This is the hold's existing behaviour.
- **A touch swipe** (Chromium, CDP touch, 390): the page scrolls 301 to 359 px, 0 held frames, one plate value, rest after.
- **A touch tap** (Chromium, 390): 0 held frames, one plate value, rest after. The value moves once and commits once (`update` 1, `commit` 1).
- **A finger** held still is not held, and the plate is clear. Once it slides it is held and the plate is the step. After the lift it is clear. End ≤ 0.0156 px while held.

### Forced colours (Chromium)

For `p` and `v`, light and dark: the fill is `Highlight` at rest and held (light `rgba(5, 0, 73, 0.8)`, dark `rgba(26, 235, 255, 0.8)`). The fill's `::before` is not generated (`content: none`). The thumb is `Canvas` (light `rgb(255, 255, 255)`, dark `rgb(0, 0, 0)`). Painted Δ 0 for both parts.

### A host's tint change at rest (`tint`, motion)

On the fast clock, as on the base: Chromium 200 to 208 ms (base 200 to 208), WebKit 216 to 230 ms (base 217 to 218). Round 2 had moved it to 283 to 301 ms.

### A site whose page ink is a mix (`mixink`; WebKit, Playwright WebKit 26.5)

html's `--foreground` set to a `color-mix()`, then `p`, `v`, `t` and a range end each held 450 ms (`readings/r3/w-probe.json`, `w-mixink-r2.json`):

| | light | dark |
| --- | --- | --- |
| base | lives | lives |
| round 2 (`47d01a5f`) | lives | **the page process crashes** at the first hold, with motion and reduced |
| cure | lives; the plate is the mixed ink at 12 % | lives |

### The consumer specs (B1)

The critic's round 2 `sitespec.mjs` reads keyframes.js's `test/e2e/slider-thumb.spec.mjs:84` and fourier-analysis's `web/e2e/o41-shell-rows.spec.ts:34` assertions on the probe page, with each site's paint on `v`, at rest, light and dark.

As the critic wrote it, its keyframes read takes every scrubber thumb on the page, the page's own image-thumb fixture `i` included. So it reads "a thumb's image is not none" on the base as on the cure. The critic's own base reading has the same line (`readings/critic-r2/c-sitespec.json`). The cure's set of thumb images equals the base's: `none`, and `i`'s own image.

The round 3 copy (`tools/r3/sitespec.mjs`) leaves `i` out of that read and changes nothing else. With it (`c-sitespec-noi.json`, `w-sitespec-noi.json`):

| | Chromium base | Chromium cure | WebKit base | WebKit cure |
| --- | --- | --- | --- | --- |
| keyframes.js, light and dark | holds | holds | holds | holds |
| fourier-analysis audit 14, light and dark | holds | holds | holds | holds |

### Units and types

- **The new test** (`readings/r3/u-press-ink-{cure,base}.txt`): on the cure, 8 of 8, with the colour-mix gate 3 of 3. On the base, 6 failed and 2 passed (the shape case and the cancelled menu).
- **The slider's unit files** (`units.sh slider`): the `tests/components/ui/slider/` folder, `slider.contract`, `slider.range-end-ring`, `slider.stream`, `styles/slider-cursor-affordance`, `styles/slider-thumb-bg`, `styles/glass-subtlety`, `styles/no-overshoot-past-panel`, `styles/typed-track-seam`, `styles/color-mix-endpoints`, `a11y/coarse-target`, `a11y/focus-visible` and `gates/orphan-css-partial`. The cure passes 185 in 21 files; the base passes 177 in 20.
- **The two slider browser tests** (Chromium, `liquid-fill.tint-tween` and `slider.size-tokens`): 6 of 6 on the cure and on the base, the tint test's page unchanged.
- **The typechecks** (`vue-tsc --noEmit`, `readings/r3/tsc-{src,test}-{base,cure}.txt`): `tsconfig.json` (src and demo) has 0 errors on the base and the cure. `tsconfig.test.json` has the same 2 errors on both, in `FourierField.smoke.test.ts`, whose package import resolves to `dist/`, which the archive lacks.

## Residue

1. **An image given through the token.** A thumb drawn as an image through `--slider-thumb-bg` takes the plate whole: the mask's gradient is invalid there, so the mask falls to none. A thumb drawn as an image by a site rule, with no token, takes none (`i`). The token is documented as a colour, and no consumer paints its thumb with an image.
2. **Where `color-mix()` is missing,** the build's fallback makes the held plate the ink whole, as it does for the Dialog's close plate (Cure, "The build").
3. **The loupe's fill** (`.glass-loupe-fill`) takes no plate. With `loupe` set, the lens shows the fill without the step. No consumer sets `loupe`.
4. **value.js before its boot writer stamps the ink.** Its fill and thumb are the page's ink then (`--ink-slider-fill` unset), so a plate of the ink over them does not show. It shows once the ink is stamped.
5. **The step's interpolation.** The fill's step is now the Dialog plate's sRGB composite of the ink at 12 %, not round 2's oklab mix. It is slightly lighter in light (Δ 38.3 against round 2's 41.6 on glass's warm fill) and the same in dark (31.8 to 32.3).

## What was not run

- **Safari itself,** and any headed browser: machine law. Every WebKit reading is Playwright's WebKit 26.5.
- **Touch in WebKit:** Playwright WebKit has no CDP touch. **Forced colours in WebKit:** not read.
- **The base's exits cell at the phone forms.** Their read is the clocks; the cure's legs read the plate's clock there.
- **The new exits cell on rc.3,** and the release's A-B-A on it: the release seat's step (LANDING).
- **The package, the bundle ratchet and CI:** no `npm pack` here (LANDING, "Ratchet").
- **The full unit suite** with `docs/` and `dist/` present. The archive lacks both, so this round ran the slider's files, the gate, the browser tests and the typechecks, not the whole suite. Round 2's whole-suite run (39 failures, each reading `docs/` or `dist/`, name for name on the base) is not repeated.
- **The consumers' own spec files.** Their assertions were read on the probe page with each site's paint.

## The trees

This round deleted its four trees at 20:10:06, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `r3` 28M, `r3dist` 1.5M, `r3vite-cells-base` 10M, `r3vite-cells-cure` 10M. At 18:02:21 it also deleted, and logged, the eight trees rounds 1 and 2 of this seat had left when the permission check refused `rm -rf`: `r1`, `dist`, `vite-cache-base`, `vite-cache-cure`, `r2`, `r2dist`, `r2vite-cells-base` and `r2vite-cells-cure`. The four trees left in `trees/` (`critic-r1`, `cdist`, `cvite-cells-base`, `cvite-cells-cure`) are round 1's critic's.

No server, probe or browser of this round is left running. One WebKit run was queued at 19:22 and stopped by the seat at 19:44 before it took the lock: it had started nothing. The same run was queued again at 19:47 and ran at 20:08. No `git fetch`; nothing written outside `slider-press/` except the deletion log.

### The commits in `trees/r3`

- `base` (`fa56368`): the archive of `b172fbfed`.
- `r2` (`f3808ae`): round 2's `cure.patch` applied alone, for the crash page.
- `cure`: the final cure, amended in place as the round went:
  - `dfc8687`: the plates, the fill's unmasked; its Chromium readings are kept as `readings/r3/c-probe-interim-dfc8687.json` and show the held seam of 1;
  - then the fill's whole mask;
  - then the plate's clock in the cell.

The patch is `git diff base cure`.
