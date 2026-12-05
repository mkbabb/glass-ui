# BM-5: the thin line on a colour ramp

| field | value |
|---|---|
| seat | B22's design seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04 from 18:21 |
| order | the owner, 2026-11-19: "the slider thumbs should not be fully circles", and the colour slider's thumb on the extract page (IN O-406); the same evening, to the thin capped-line form for colour ramps: "yes." (`BL/audit/triage-1119/PLACED.md:42`; `../ACCEPTANCE.md` C1 to C4) |
| target | 11.4.0 with BM-5 if he has seen it and it is built when the candidate cuts; otherwise the ring stays and the line rides the next minor (BM-5's own rule) |
| starts from | the ring glass draws on a ramp today (`src/components/slider/styles.css:443-452` on release/11.2.0 `b172fbfed`; on BL's slider build `fe30f9882`, `styles.css:335-366`), and color's four channel sliders, which wear it with a 1 px needle of color's own at its centre, 42 % of the band tall, in the value-aware ink (value.js `ComponentSliders.vue:63`, `:406-417`, origin/master `b447e4304`) |
| mock | `mock.html` in this folder, opened in headless Chromium 149 through the guard with nothing on its console (`../shots/spectrum-line-check.json`) |
| not run | Playwright WebKit, Safari, a phone, forced colours in a browser |

## 1 What this seat could not read

The form he said yes to is a frame in value.js's cross-app study (its page 1, variant B, which glass's records call "P1's B seam"). The study lives under a path this seat is fenced from, so the design below is drawn from his words and from what glass's own records say of that frame: a thin capped line for colour ramps, whose two ends the study left unanswered ("at 100 % nothing shows where to take hold, at 0 the cap is a whole circle again", BM-5's file).

Those two phrases fit a ramp drawn as a fill: lit up to the value, ending in a cap with a line on it, so that at 100 % the cap meets the track's end and at 0 it is one whole disc. This design does not hide the ramp past the value (§2 says why). If the study's frame does, the two differ on that one point, and **someone who may open the study compares its frame with this mock before the line goes to the owner**. Until then this is this seat's line, not a copy of that frame.

## 2 The form

A colour ramp is the slider's scale: every colour on it is one a person may pick, so nothing fills it and nothing covers the part past the value. One mark says the value. Today it is a ring; the design makes it a line.

```
 the ring, today      ░░░░░░░░░░░░░░░◯░░░░░░░░░░░░░░░░    a circle the band's height
 the line             ░░░░░░░░░░░░░░░┃░░░░░░░░░░░░░░░░    a capped line the band's height
 the line, held       ░░░░░░░░░░░░░░░╿░░░░░░░░░░░░░░░░    4 px past the band each side
```

- **The line** is a capsule as tall as the band and an eighth of it wide, never under 2 px: 2 by 12, 3 by 24 and 4 by 36 px at sm, md and lg (a spectrum's band is one and a half thumb sizes, as today). Its ends are round, `border-radius: 999px`.
- **Its colour** is the page's (`--background`) over `--shadow-sm`: the ring's own paint, and one shadow in every state. On a ramp it reads as a slit to the page. A site re-inks it through `--slider-thumb-border-color`, the token the ring's edge reads on BL's slider build (`fe30f9882`, `styles.css:350`) and color already sets from the colour under the handle (`ComponentSliders.vue:217-241`), so color's value-aware ink carries over with no change on its side. The line is color's needle made the whole mark: full height, an eighth of the band wide, capped. color drops its own `::after` needle when it takes it.
- **Both ends.** The line's centre travels between the two end caps' centres, `H/2 + p·(W − H)`, the ring's own law. At 0 and at 100 it stands half a band in from the tip, where the track is a full band tall, so the whole line shows at every value and never stands proud of the round end. The half disc beyond it is the ramp's own end colour.
- **Where to take hold.** Anywhere on the ramp: the root's box is the hit region, 44 px tall on touch, as for every slider. The line marks the value; it is not the handle.
- **Under the pointer** its edge thickens by a pixel: an outline of 1 px in the line's own ink. That is the ring's whole state mark on BL's slider build ("the edge thickens by a pixel, tweened … with one shadow", `styles.css:335-366`), kept as it is. A ramp's grown ground is clear (BM-5: an image ground stays on the track's box), so without this a colour slider would give the pointer no answer at all.
- **Held, or on Tab,** it keeps that edge and grows as BM-5's knob does: one uniform `scale` to the band plus *g* (8 px), so at md it stands 32 px tall, 4 px past the band on each side.
- **The focus ring** is BM-5's: the track's outline at `outline-offset: max(2px, g)`.
- **No halo.** release/11.2.0 still draws a flat halo round the ring on hover and while held, a second shadow layer; BL's slider build removed it for the edge above, and the line follows that build.

## 3 Motion

| What changes | How | Clock and curve |
|---|---|---|
| The value | the line moves with it, on the frame the value arrives; a key's step or a press on the ramp travels as any slider's does | `--spring-press` over `--spring-press-duration` (BL's R-9) |
| Hover | the edge thickens by 1 px | `outline-width`, `--duration-fast` (200 ms), `--ease-standard`, one declaration both ways |
| Press, Tab | the edge, and `scale` to (H + g) / H | scale 200 ms on present's curve, the same both ways |
| A site's ink changes (added at review) | the line's colour tweens, as when color's value-aware ink crosses from light to dark along a ramp; it never changes in one frame | background colour and outline colour, `--duration-fast`, `--ease-standard` |

A hover runs one leg. A press from rest (a finger) runs two, one movement and one effect; a press from under a resting mouse runs one. Nothing runs at rest.

## 4 Reduced motion, forced colours, contrast

- **Reduce Motion.** The line does not scale (P6: a knob's scale stays still). Its edge still thickens, over 150 ms on `--ease-out`: an effect, not travel. So a hover and a held ramp both show the hand and nothing moves.
- **A step under Reduce Motion** (added at review). A key's step or a press on the ramp dips the line: it fades out where it is, crosses while hidden and fades in where it lands, 100 ms each way, the form `BM/study/DESIGN.md` §5.3 gives a transform that is a state's only sign of place. A drag keeps the finger. Read in the mock: the line crosses at an opacity of 0.02 or less (`../shots/review-after.json`, `reducedKey`).
- **Forced colours.** The line is `Highlight` with `forced-color-adjust: none`, on a `Canvas` track with a `CanvasText` edge, as the ring is today.
- **More contrast.** Nothing changes; a site's ink still applies.

## 5 What it keeps, and what it changes

**Keeps:** the ramp whole and on the track's own box, so a value keeps its colour; the travel between the cap centres; the hit region; `--slider-thumb-border-color` and `--glass-slider-track-background`; the ring's state mark (an edge a pixel thicker) and its one shadow; the focus ring; the touch intent and the 44 px target; the spectrum's taller band.

**Changes:** on a spectrum slider the ring becomes the line, a changed default look, so a minor.

**Keeping today's form.** No prop is added for it. BM-5 adds one boolean for a visible knob; on a spectrum slider that prop keeps the ring, since the ring is the spectrum's knob. So a site that wants the ring sets BM-5's knob prop, and one name serves both variants.

## 6 Limits

- **A pale ramp.** The page's colour vanishes on a ramp that runs to white in light, or to black in dark, exactly as the ring's edge does today. `--shadow-sm` leaves a faint edge and no more. A site with such a ramp inks the line (the mock's lightness row does, as color does). glass does not guess the ramp's colour.
- **A mid-toned ramp in the light theme** (added at review). The un-inked line reads 2.1:1 to 2.6:1 on a hue ramp at a lightness of 0.72 (computed against the page's colour; 7.4:1 to 8.9:1 in dark), under the 3:1 a value's only mark is owed. The ring's edge reads the same today, with about twice the painted area to carry it. color inks its marks, so its four ramps are not at this figure; a site that mounts a bare spectrum slider is. The owner's note says so.
- **A colour under the line is hidden for 3 px.** The ring showed the colour at the value through its centre. A person reads the value's colour from the swatch a colour slider always sits beside; where a site has none, it keeps the ring.

## 7 The one question for the owner

Whether this is the line he said yes to: a slit the band's height that leaves the whole ramp showing. Default: the ring stays in 11.4.0, and the line ships in the minor after he has seen it.

## 8 For the build

- **Files:** `src/components/slider/styles.css`, the spectrum block; nothing in `Slider.vue` beyond what BM-5's knob prop adds.
- **Bytes:** a few declarations; priced at the build.
- **Proof:** the line at 0, 50 and 100 on a ramp, light and dark, 390 and 1440, in Chromium and Playwright WebKit, its box inside the track's at each; under the pointer, a 1 px edge; held, its box (H + g) tall; one shadow layer in every state; a site's ink through the token; reduced motion (no scale, the edge's tween 150 ms or less); forced colours; G-2, G-3 and G-5 in both modes.
- **value.js's note:** the line reaches its four channel sliders and Extract's count when it shows a gradient; its ink token carries over and its own needle goes; it is asked whether any ramp wants the ring kept.

## 9 What the mock is and is not

A stand-in from glass's token values with a native range input under it. Four ramps in a card as color's console has them (L, C, h, α); the ring, the ring with color's needle, and the line side by side at 0, 50 and 100; three sizes; and a ramp to white with a site's ink. It is not glass's Slider, and its ramps are CSS gradients, not color's. Its readings are in `../shots/spectrum-line-check.json` (the `ends`, `hover` and `held` cells).

Changed at review (2026-12-04; `../REVIEW.md`): a press on the ramp and a key's step now travel on the press spring as §3 says (the line cut 214 px in one frame before; its largest step is now about 28 px of a 215 px travel); a drag keeps the finger; a site's ink tweens over 200 ms where it changed in one frame; under Reduce Motion a step dips (§4); a press on the theme toggle tweens every colour.
