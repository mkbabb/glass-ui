# The held slider's press sign (11.2.0-rc.4): the root

Round 2, build seat (claude-opus-5-5), 2026-12-04, from 15:31. Round 1 (11:57 to 14:48) cut the fill's step. Round 1's critic (14:48 to 15:31, `critique.md`) found it held after two fixes: a seam between the held fill and a thumb a site paints in the fill's colour, and a hold that a right-button press takes and, in WebKit, never gives back. This round keeps round 1's fill step, exits cell and fixture fix, and cures both items at their root. Base: release/11.2.0 at `b172fbfed` (rc.4's version commit `0c8e590a6` and its ratchet rebind; no tag), read at 15:31, 16:08 and 17:07. One patch, `cure.patch`, in six files. On the way the repo's own `color-mix()` gate refused the critic's thumb sketch, and a page whose ink is a mix showed which forms WebKit survives; both shaped the thumb's rule (below).

## Cause

rc.4's release stopped before its tag on one exits cell, "still · a Slider holds still under reduced motion" (`tests-visual/release-11-1-1-reduce.spec.ts:481`), red in both desktop engines and green on rc.3. The cell filmed the fill's computed `transform` through a held mouse press under reduced motion and asked for three runs, rest, pressed, rest.

- Row 150 (`1520836d4`) removed the held fill's scale, the reduced-motion `scale(1, 0.97)` included, so the fill holds `transform: none` on every frame. That is the cure it was landed for: a scaled fill ran its end past the thumb.
- Row 219 (`0ade24dd8`) removed the other press sign the fill had, the grasp register's ink shed.

After both, the held fill read the same as the resting one, and `data-held` painted only the cursor. A held slider showed the hand only by its value moving, against the breath-of-life law. The exits cell was right to go red; it was filming the channel the press no longer used.

The orchestrator's ruling (2026-12-04 11:57): a held slider shows its press in its fill's ink, never in its shape.

### The two items round 1's critic found

1. **The seam.** value.js (`demo/styles/foundation.css:495-507`, the owner's "capped and invisible, like you're just pulling the track"), keyframes.js (`demo/styles/style.css:253-255`) and three fourier-analysis sliders paint the thumb with the fill's colour (`--slider-thumb-bg: var(--slider-range-bg)`), so the fill's end is the handle. Round 1 stepped the fill and left the thumb, so the handle split from the fill exactly while the hand was on it: a painted seam of 26.9 in light and 30.1 in dark, in both engines. The root: glass's scrubber is one segment whose handle is the fill's end (`slider/styles.css`, "THE INTEGRATED THUMB"), and the step reached only one of its two parts. A site cannot cure it: a rule of its own would change the thumb at once while the fill eases, since the thumb's transition list had no colour leg.
2. **The right-button hold.** `useDockHold` took the hold on a `pointerdown` of any button (`useDockHold.ts:138-151`), though the slider's own grab already ignores a button other than the primary (`Slider.vue:133`). In Playwright WebKit the context menu takes the release: the page hears only `pointerdown:2` and `contextmenu:2`, so `data-held` stays set at 0, 500 and 2000 ms after the release and after a left click elsewhere. On the base that stuck hold paints only the cursor (and keeps a dock's open count); on round 1's cure it also kept the fill stepped. The root is the hold, not the slider's paint, and it has two parts. A press of another button is not the hand's grasp. And the hold assumed every press ends in a `pointerup`, `pointercancel` or `blur`, which a context menu breaks: this round read the same stuck hold from a Control-click, a press of the main button (`pointerdown:0+ctrl contextmenu:0+ctrl`, no release, in WebKit, on the base and on a cure with the button gate alone; `readings/r2/w-cure-interim-82b8183.json`, `w-base.json`, the `ctrl` cell). A two-finger trackpad tap is the same press as a right press.

### What the critic's thumb sketch meets in the repo's own gate

The critic's sketch (`readings/critic-r1/alt-thumb.diff`) mixes `var(--slider-thumb-bg, var(--foreground))` toward `var(--foreground)`. On glass's own thumb both of its ends are then `--foreground`. The repo's standing gate `tests/styles/color-mix-endpoints.test.ts` ("never gives a color-mix two endpoints that each hold a color-mix, or one property twice") fails on it: it is the one new failure in the whole unit suite on a cure that carried it (`readings/r2/at-b6e219c/u-cure-suite.txt`, 40 failures against the base's 39, name for name otherwise). The gate holds that shape because WebKit aborts the page process on a `color-mix()` whose two ends are each a mix, which a site makes of it by setting the one property to a mix. Read here with `--foreground` set to a `color-mix()` on the page (Playwright WebKit): holding glass's own slider crashes the page process with the sketch's thumb in light, where the fill's step alone lives (`readings/r2/w-mixink.json`, label `cure` = `b6e219c`; `w-iso-c54e8ae.json`, `thumbOff`). Taking the ink as `currentColor` instead passes the gate's text but crashes the same way, in light and dark with the fill's step off (`w-iso-c54e8ae.json`, `fillOff`, `thumbFallbackCurrent`): WebKit also aborts on a mix of a mix and `currentColor`, and lives where the other end is a plain colour. So the thumb's step must never be computed for glass's own thumb, which it would not change anyway.

## Cure

### The step, and where it comes from (round 1, kept)

How glass already shows a press without a change of size:

| control | rest | hover | press |
| --- | --- | --- | --- |
| quiet Button (`button/styles.css:256-262`) | none | tone at `--fill-hover` (5 %) | tone at `--fill-selected` (12 %): the transient rung's own next step |
| Dialog's close plate (`dialog/styles.css:149-150`) | none | `--foreground` at 5 % | `--foreground` at 12 % |
| menu row under reduced motion (`_shared/menu/menu.css`) | none | `--menu-row-bg` | `--glass-plate-resting`, one plate rung above its highlight |
| glass Button under reduced motion | veil rest | `+ --button-hover-veil` | `+ --glass-veil-step` |

The quiet Button and the Dialog's close plate share one grammar: a press takes `--fill-selected` of the ink. **The token reused is `--fill-selected` (`tokens/color-radius.css:157`, 0.12), mixed toward `--foreground`.** Nothing new is public: `--liquid-fill-paint`, `--liquid-fill-tint`, `--fill-selected`, `--foreground`, `--slider-thumb-bg` and `--spring-press(-duration)` all exist. The veil ladder fits a plate, not this fill: the fill's paint is a tint at a strength whose hover already takes it to 100 %, so a strength step has no room above the hover. A step toward `--foreground` deepens the warm fill in light and lifts the dark fill toward the light ink, which is where the dark Button and the dark dock seat move on a press, and it works on any colour a site gives `--slider-range-bg`.

### The rules (`src/components/slider/styles.css`)

```css
.slider-thumb {
    /* … */
    transition:
        transform var(--spring-press-duration) var(--spring-press),
        --liquid-fill-paint var(--spring-press-duration) var(--spring-press),   /* new */
        box-shadow var(--duration-fast) var(--ease-standard);
}

.glass-slider[data-held] .slider-range {
    --liquid-fill-paint: color-mix(in oklab, var(--liquid-fill-tint),
        var(--foreground) calc(var(--fill-selected) * 100%));
}

.glass-slider[data-held] .slider-range,
.glass-slider:active .slider-range {
    transition: --liquid-fill-paint var(--spring-press-duration) var(--spring-press);
}

@media not (forced-colors: active) {
    .glass-slider:not([data-variant="spectrum"]) .slider-thumb {
        background-image: linear-gradient(var(--liquid-fill-paint), var(--liquid-fill-paint));
    }

    .glass-slider[data-held]:not([data-variant="spectrum"]) .slider-thumb {
        --liquid-fill-paint: color-mix(in oklab, var(--slider-thumb-bg),
            var(--foreground) calc(var(--fill-selected) * 100%));
    }
}

/* the release rule: its --liquid-fill-paint leg moves from the fast clock to the press clock */
```

- **One step on both parts of the segment (new this round).** A thumb a site paints takes the fill's step over its own colour, on the same clock, so a thumb painted in the fill's colour stays the fill's end under the hand. The step rides the fill's own paint channel, `--liquid-fill-paint`: a registered `<color>` that does not inherit, so on the thumb it is clear (its initial `transparent`) until the held rule sets it, and it tweens. It is painted as a background image over the thumb's own background colour. The held mix names `var(--slider-thumb-bg)` with no fallback. Glass's own thumb sets none, so the mix is invalid at computed-value time and the channel keeps its clear initial value: glass's thumb takes no step (it is the page's ink, which the step would leave as it is), and the ink is never mixed with itself. A thumb a site paints a colour of its own (daraksha's paper knob on gold) steps too. A site that paints its thumb with an image gets no step, since the mix is invalid there as well.
- **Forced colours.** Both thumb rules sit in `@media not (forced-colors: active)`, so the system thumb stays `Canvas` with no layer over it. The forced-colours fill rule replaces the layered liquid-fill background whole, so the fill stays `Highlight`.
- **The spectrum** is left out: its thumb is a clear ring and its range carries no fill. Its held read is its thumb halo, as before.
- **Only `data-held` carries the step, never `:active`.** `data-held` is the hold `useDockHold` sets: a mouse's main button sets it at the press, a finger or pen once the slide starts, either end of a range alike, since it sits on the root. A disabled slider never takes the hold, and a press left to the page takes none. `:active` also matches a disabled press and a finger that has not moved, so it carries the fill's transition and never the step.
- **The press clock both ways.** The fill's step and the thumb's layer both tween `--liquid-fill-paint` on `--spring-press-duration` (0.28 s × tempo) on `--spring-press`. The release rule's paint leg moves from `--duration-fast` (0.2 s) to the press clock. The fill's paint channel also carries rc.3's tint, so a host's `--slider-range-bg` change at rest now eases on the press clock; that is the one side effect. `liquid-fill.css:48-51` still says the tint "tweens on the fast clock", which is now true of Progress only; the comment is left, to keep the row to its lines. The thumb's layer tweens from clear, so while the spring settles it runs a little lighter than the fill; the seam film reads by how much (Readings).
- **Reduced motion.** The reduced-motion block already names the three fill rules and `.slider-thumb` at `transition-duration: 0s`, so both steps land in one frame each way. No new line.
- **The shape.** No transform, scale or size leg anywhere on the fill or the thumb. The rules change paint only.
- **The gate.** `tests/styles/color-mix-endpoints.test.ts` passes: the thumb's mix names two different properties, and glass declares no `--slider-thumb-bg`. A site that set both its thumb colour and the page's ink to mixes would make both ends mixes; that is the two-property case the gate leaves to sites, as it does everywhere in glass.
- **The build.** lightningcss emits each `color-mix()` rule inside `@supports (color: color-mix(in lab, red, red))`. Its fallback for the fill is the rest tint and for the thumb's layer the site's thumb colour (no step), both harmless where `color-mix()` is missing; the thumb's rules stay inside `@media not all and (forced-colors: active)`.

### The hold takes a primary press, and a context menu ends it (`src/components/dock/composables/useDockHold.ts`, new this round)

```ts
// … A context menu takes the press's release (WebKit sends none after it, for a
// Control-click as for a right press), so its opening ends the hold too.
function onWindowRelease(event: Event): void { … }          // unchanged

function onPress(event: Event): void {
    // Only a primary press is the hand, as for the slider's own grab. A `touchstart`
    // has no button.
    if (((event as Partial<PointerEvent>).button ?? 0) !== 0) return;
    …
    window.addEventListener("contextmenu", onWindowRelease); // beside pointerup, pointercancel, blur
```

- **The gate** is the line the critic named. It matches the slider's own grab (`event.button !== 0`). A touch's or pen tip's `pointerdown` has button 0, a `touchstart` has none, and the press the slider hands reka once a finger shows its axis is dispatched with `button: 0`, so touch, pen and tap are unchanged.
- **The context-menu end** is `contextmenu` beside the three release events the hold already listens for, in each of the four places they are added or removed (five lines with the gate's). The release handler already ends the hold on an event with no pointer id (WebKit's `contextmenu` is a `MouseEvent`) or with the owner's id (Chromium's is a `PointerEvent`). A Control-click takes the hold at the press and gives it back when the menu opens, at once (no hold read 400 ms into the press or 500 ms after it, in both engines). A long press that opens a menu on a touch screen ends a hold the same way; a finger that slides opens none.
- Both cure the base's stuck hold as well (the cursor and a dock's open count), not only round 1's stuck step. `useDockHold` is internal (the dock's public barrel does not export it, and no consumer's source imports it); its one caller is the Slider.
- **Left as they were.** A right press still moves the value through reka, on the base and the cure alike, and in WebKit its slide never commits. A Control-click's slide is reka's too. On a page that suppresses its context menu, a Control-drag on a Mac now shows no press sign for that drag. Each predates this row or is outside it.

### The exits cell (`tests-visual/release-11-1-1-reduce.spec.ts`, the `still` cell and its header line; round 1, kept)

The film reads both channels on every frame: `transform` must be `none` throughout, and the ink, the fill's computed `background-color`, must fall into three runs, rest, pressed, rest. The clocks half and the phone forms are unchanged. Its title is unchanged, so the release's resume step finds it by the same `-g`.

### The unit test (`tests/components/ui/slider/press-ink.test.ts`, new)

Seven cases. Five read the stylesheet, as `hover.test.ts` beside it does: the held fill mixes its tint toward `--foreground` by `--fill-selected`; no selector that carries `:active` declares the paint or a background colour; the held and release rules ease the paint on the press clock; no rule on the fill moves it; and a site's thumb takes the same step through the paint channel, laid over its colour inside `@media not (forced-colors: active)`, with the channel's leg on the press clock. Two mount a Slider: a right-button press takes no hold where a main-button press does (and the release clears it), and a `contextmenu` on the window ends a main-button hold. On the base six fail and one holds, the shape case, since row 150 is in.

### The tint browser test's page (`tests/components/liquid-fill.tint-tween.browser.test.ts`; round 1, kept)

Its page defined only the motion tokens. Without `--foreground` and `--fill-selected` the held paint is invalid at computed-value time and falls to transparent, so the "tweens under the hand" case passed on a fade to transparent, not on the tint (`readings/fixture-check.txt`). The page gains the two tokens, and the case lets the press step settle (400 ms) before it films the tint.

### The CHANGELOG (rc.4's bullet "A slider's thumb and fill hold their shape")

One sentence, after "its end stays at the thumb": "While the slider is held, it shows the hand in its colour instead: its fill, and a thumb painted a colour of its own, take one step toward the text colour, from a press of the main mouse button and once the slide starts with a finger, eased in and out on the press spring, or at once under reduced motion." The register lint (`driver/register-lint.pattern`) finds nothing in any line the patch adds (`readings/r2/added-lines.txt`), and a scan for row, commit, M- and GM- ids finds none.

## release/11.1.2

**release/11.1.2 does not carry row 150** (nor 219): neither `1520836d4` nor `0ade24dd8` is an ancestor of its head `7d760cd54`. There the held fill still scales (`slider/styles.css:301`), still squashes `scale(1, 0.97)` under reduced motion (`:330`), and still sheds its ink through the grasp register (`Slider.vue:208`, `grasping`). Its press still shows, so no second patch is cut. Its `useDockHold` also takes the hold on any button (`onPress` calls `acquire()` with no check), so by the code a right press in WebKit leaves that press sign stuck there too; not read in a browser, and not this row's patch.

## Readings

All on the final cure, the tree's `cure` commit `772c316` (`trees/r2`, an archive of `b172fbfed` without `docs/`, its own git root, `node_modules` linked; `base` is `4b9b0b9`), unless named otherwise. The probe page is the critic's round 1 page with one slider added (`g`, a site's thumb of its own colour on gold), built for `base` and `cure` with the demo's dist config and served statically (`tools/r2/`: `build.sh`, `run.sh`, `probe.mjs`, `right.mjs`, `iso.mjs`, `cells.sh`, `webkit-final.sh`, `chromium.sh`). One browser per run (per variant in `iso.mjs`, so a crashed page cannot strand the run), a new context per reading, all closed in `finally`; each server stops on exit. Chromium 149 (Playwright's headless shell); Playwright WebKit 26.5. Every WebKit run held `guarded --exclusive webkit`. Summaries: `readings/r2/{c,w}-sum.txt`, `{c,w}-base-sum.txt`.

### The exits cell, `still · a Slider holds still under reduced motion`

The release seat's two untracked wrappers (`driver/private-vite-cache/`), a private Vite cache, a free port, `--workers=1`, `-g "still"`. "base" is the cure's spec file on `b172fbfed`'s source. `readings/r2/x-*.{json,log}`, `x-summary.txt`.

| project | base | cure |
| --- | --- | --- |
| chromium-desktop | **fail** on the runs assertion: transform `none` on every frame; one ink, `oklab(0.88 0.0258819 0.0965926)` × 138 | **pass**: transform `none`; rest × 2, `oklab(0.800335 0.0231962 0.0856239)` × 61, rest × 73 |
| webkit-desktop | **fail** on the runs assertion: transform `none`; one ink × 68 | **pass**: transform `none`; rest × 1, `oklab(0.800335 0.023195 0.085623)` × 31, rest × 36 |
| chromium-phone | not run (its read is the clocks) | **pass**: root, track, fill and thumb on `0s` |
| webkit-phone | not run (the same) | **pass**: the same |

### The fill: ink, shape and end (`ink`, `vert`, `range`; 1440, a mouse)

| | Chromium | WebKit |
| --- | --- | --- |
| light, rest → held | `oklab(0.88 0.0259 0.0966)` → `oklab(0.800334 0.0232 0.0856)`; painted Δ 41.6 held, Δ 0 after | the same values |
| dark, rest → held | alpha 0.22 → 0.3136, same colour; painted Δ 31.8 held, Δ 0 after | the same |
| the step with motion | in 283 ms, out 283 to 284 ms | in 282 to 295 ms, out 280 to 285 ms |
| under reduced motion | 0 frames between, each way | 0 frames between |
| shape | transform `none` on every frame of every film | the same |
| the far end against the thumb | ≤ 0.0156 px on every held frame (145 to 156 held frames), cross axis 0 | ≤ 0.0156 px (68 to 70 held frames) |
| vertical scrubber | the same step; end ≤ 0.0156 px (96 to 98 held frames) | the same (46 to 47 held frames) |
| each end of a range | both ends step and return, transform `none`, light and dark, motion and reduced | the same |

### The thumb (`thumbs`, `seam`, `seamfilm`)

Painted 6 px crops of the thumb, hovered at rest, held 500 ms, and 600 ms after the release; identical in both engines, motion and reduced:

| thumb | light, rest → held | dark, rest → held | after |
| --- | --- | --- | --- |
| glass's own (the page's ink) | [28, 25, 23] → the same, Δ 0 | [233, 230, 226] → the same, Δ 0 | Δ 0 |
| a site's, in the fill's colour (`v`) | [226, 73, 71] → [200, 68, 66], Δ 26.9 | [226, 73, 71] → [230, 96, 90], Δ 30.1 | Δ 0 |
| a site's, its own colour (`g`) | [249, 245, 236] → [219, 215, 207], Δ 51.4 | → [247, 243, 235], Δ 3 | Δ 0 |

- **The seam** between `v`'s held fill and its thumb, painted: 0 at rest, held and after, in both engines, light and dark, motion and reduced (round 1's cure: 26.9 and 30.1 held). The base reads 0 throughout.
- **The seam film** (every frame from rest through the press and the release; the fill's computed colour against the thumb's colour with its channel laid over it, both drawn to sRGB on a canvas): 0 on every frame under reduced motion; with motion 0 at rest, settled held and after, with a passing seam while the spring settles, at most 5.5 in light and 4.6 in dark, in both engines (`c-cure.json`, `w-seamfilm.json`). The peak frames (`c-seamfilm-peaks.json`) show why: the press spring overshoots a little, the fill's colour runs just past the stepped colour, and the thumb's layer, which tweens from clear, overshoots in its premultiplied colour while its alpha stops at 1, so it runs lighter (light: layer L 0.580 against the fill's 0.5708, stepped 0.5715). An exact tween needs the layer to start from the site's own colour, which paints a translucent site thumb twice at rest (fourier-analysis's rows without a hue fall back to glass's translucent dark ink), or the `background-color` form, which the gate refuses and WebKit crashes on with a mixed ink. Left as it is; the critic's films can judge it.
- The thumb's channel steps on the fill's clock: in 283 ms and out 281 to 284 ms, in both engines, as the fill in the same films.

### The hold (`right`, `ctrl`, `right.mjs`)

| press | base, Chromium | base, WebKit | cure, both engines |
| --- | --- | --- | --- |
| right button | held for the press (46 to 48 frames), cleared by its release | held and never cleared (56 frames, and at 0, 500 and 2000 ms after, and after a left click; critic round 1) | **never held**: 0 frames, the ink never moves; `right.mjs` reads no hold at 0, 500 and 2000 ms or after a left click |
| Control and the main button | held at 400 ms, cleared by its release (`pointerup:0+ctrl` arrives) | held at 400 ms and still at 500 ms after the release (no release arrives) | **no hold read** at 400 ms into the press or 500 ms after it; the ink at rest at both |

Light and dark, motion and reduced, each. A right press still moves the value through reka (base and cure alike); in WebKit its slide does not commit.

### What shows nothing

- **A disabled press** (both engines, light and dark, motion and reduced): `:active` matches, 0 held frames, one ink through the film, transform `none`. A slider disabled while held keeps the step until the release, then reads rest.
- **A touch swipe** (Chromium, CDP touch, 390): the page scrolls 309 to 327 px, 0 held frames, one ink, rest after.
- **A touch tap** (Chromium, 390): 0 held frames, one ink, rest after; the value moves once and commits once.
- **A finger** held still is not held and keeps the rest ink; once it slides it is held and the ink steps (light `oklab(0.800334 … / 0.88)`; dark alpha 0.1936 → 0.275968, the step at the touch rest strength of 88 %), and after the lift the ink is the rest ink. End ≤ 0.0156 px while held.

### Forced colours (Chromium)

The fill is `Highlight` at rest, held and after: light `rgba(5, 0, 73, 0.8)`, dark `rgba(26, 235, 255, 0.8)`; painted Δ 0. The held thumb stays `Canvas`: light `rgb(255, 255, 255)`, dark `rgb(0, 0, 0)`.

### A host's tint change at rest (`tint`, motion)

Eases on the press clock: Chromium 283 to 285 ms, WebKit 300 to 301 ms (base: the fast clock, 200 and 216 ms, round 1).

### A site whose page ink is a mix (`iso.mjs`, `w-iso.json`, `c-iso.json`)

`--foreground` set on the page to a `color-mix()`, then glass's own slider and the `v` slider each held:

| | light | dark |
| --- | --- | --- |
| WebKit, the cure as built | lives | **the page process crashes** |
| WebKit, the fill's step alone | lives | crashes |
| WebKit, the thumb's step alone | lives | lives |
| WebKit, neither step | lives | lives |
| Chromium, every variant | lives | lives |

The thumb's step is safe here. The crash in dark is the fill's step from round 1, read for the first time this round: glass's dark fill ink is itself a mix of the page's ink (`--slider-fill-ink`, `color-mix(in oklab, var(--foreground) 22%, transparent)`), and the held step mixes it toward the ink, so a mixed ink makes both ends mixes. The gate does not see it, since it follows a shared name through fallbacks but not through producers. No consumer sets the ink to a mix today: value.js, keyframes.js, daraksha, atlas, fourier-analysis, gaggle and Home Assistant at origin/master set `--foreground` to no `color-mix()`. Curing it means resolving the ink through a registered colour before the step mixes it, which is a new name, so it is left for the orchestrator's ruling (Residue).

### Units and types

- **The new test** (`readings/r2/u-press-ink-{cure,base}.txt`): cure 7 of 7; base 6 failed, 1 passed (the shape case, as row 150 is in).
- **The slider's unit files** (`units.sh slider`; the `tests/components/ui/slider/` folder, `slider.contract`, `slider.range-end-ring`, `slider.stream`, `styles/slider-cursor-affordance`, `styles/slider-thumb-bg`, `styles/glass-subtlety`, `styles/no-overshoot-past-panel`, `styles/typed-track-seam`, `a11y/coarse-target`, `a11y/focus-visible`, `gates/orphan-css-partial`): cure 20 files, 181 passed; base 19 files, 174 passed.
- **The two slider browser tests** (Chromium): 6 passed on the cure.
- **The gate** `tests/styles/color-mix-endpoints.test.ts`: passes on the cure (with `slider-thumb-bg`, 13 of 13 in one run).
- **The whole unit suite on the cure** (`readings/r2/u-cure-suite.txt`, `--maxWorkers=2`): 2823 passed, 39 failed in 12 files; the 39 are the base's 39, name for name (round 1's base list, the same commit; `u-cure-fail-names.txt`). Each reads `docs/`, `dist/`, the built demo or the release scripts, which the archive lacks. A cure carrying the critic's thumb sketch failed one more, the gate (`at-b6e219c/u-cure-suite.txt`).
- **The typechecks** (`vue-tsc --noEmit`, `readings/r2/tsc-{src,test}-{base,cure}.txt`): `tsconfig.json` (src and demo) 0 errors on the base and the cure; `tsconfig.test.json` the same 2 errors on both, in `FourierField.smoke.test.ts`, whose import of the package's own `fourier-math` entry resolves to `dist/`.

## Residue

1. **A site whose page ink is a mix crashes WebKit's page when a slider is held in dark** (the fill's step, round 1's rule; above). Not cured: it needs the ink resolved through a registered colour, a new name. Today no consumer sets the ink to a mix.
2. **A passing seam of at most 5.5 while the spring settles** on a thumb a site paints in the fill's colour (above). Settled, it is 0.

## What was not run

- **Safari itself,** and any headed browser: machine law. Every WebKit reading is Playwright's WebKit 26.5. A Control-click and a right press in Safari open the native menu at the press, as Playwright WebKit does; not read.
- **Touch in WebKit:** Playwright WebKit has no CDP touch. **Forced colours in WebKit:** not read.
- **The base's exits cell at the phone forms.** Their read is the clocks, which the patch leaves alone.
- **The new exits cell on rc.3,** and the release's A-B-A on it: the release seat's step (LANDING).
- **The package, the bundle ratchet and CI:** no `npm pack` here (LANDING, "Ratchet").
- **The full unit suite with `docs/` and `dist/` present:** the archive lacks both, so the failures that read them fail on the base and the cure alike.

## The trees

Round 1's four trees (`r1` 28M, `dist` 6.4M, `vite-cache-base` 10M, `vite-cache-cure` 10M) were not deleted: the permission check refused `rm -rf` by literal path at 15:43, as it did twice in round 1; not tried another way, logged as not deleted in `~/.dev-logs/disk-reclaim/DELETED.tsv` at 15:43:48. This round's four (`r2` 28M, `r2dist` 1.5M, `r2vite-cells-base` 10M, `r2vite-cells-cure` 10M) were not deleted either: the check refused `rm -rf` by literal path at 17:13; not tried another way, logged as not deleted at 17:13:05. All their readings are taken and the cut is `cure.patch`, so each can go with no loss. The critic's four round 1 trees are the critic's. No server, probe or browser of this row is left running: the one run that stalled (the first `iso.mjs`, after its first crash, 16:31 to 16:41) was stopped by the seat, and since its guard's parent had gone, its five processes were stopped by pid (`readings/r2/webkit-iso-c54e8ae-stopped.log`).

### The intermediate commits in `trees/r2`

`82b8183` (round 1's patch, the critic's thumb sketch and the button gate), `b6e219c` (+ the context-menu end; its full readings are kept in `readings/r2/at-b6e219c/`, where its suite shows the gate's failure), `c54e8ae` (the thumb through `currentColor`, label `alt`; crashed with a mixed ink, `w-iso-c54e8ae.json`), `772c316` (the final cure). The patch is `git diff base cure` at `772c316`.
