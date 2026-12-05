# B22: the owner's asks, as he wrote them

Design seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04 from 18:21 by this Mac's clock. Every quotation is the owner's own, typos kept, with its date and the record it was read from. Each row says what it binds here: **must** (the design does it), **keep** (the design may not lose it), **after** (it comes once the design has his word).

`IN O-n` is `docs/tranches/BL/audit/INBOUND.md`. `mem` is the memory folder `~/.claude/projects/-Users-mkbabb-Programming-glass-ui/memory/`. `P` is `docs/precepts/`.

## 1 The discrete slider (BM-14)

| # | Date | His words | Read from | Binds |
|---|---|---|---|---|
| A1 | 2026-11-23, on color.babb.dev | Sliders like Gradient's "Colors 5": "thicker and shorter, with its stops shown as dots (discrete values)", wherever a slider is discrete | IN O-438 (2); value.js quotes the same note as "thicker, shorter slider. with stops as dots" (`GenerateControls.vue:416` on origin/master `b447e4304`) | **must**: thicker, shorter, a dot at each stop, the value on a stop; the default wherever a slider is discrete |
| A2 | 2026-11-23 | "The slider magnify UI should be kept and refined, like that of our earlier chatgpt app demo screenshots and UX, wherein using a slider enlarges it for easier UX on mobile and desktop." | IN O-426; `mem/feedback_slider_grows_on_use.md` | **keep**: the discrete form grows on use, on by default, on a phone and a desktop |
| A3 | 2026-11-19 | "the thumbs should not be so fully rounded--though they should be capped and invisible, like your's just pulling the track", and the timeline slider "a bit easier to use, larger target" | IN O-408 | **keep**: no knob by default; the fill's capped end is the grip |
| A4 | 2026-11-28 | "this should happen outside of the page flow, as an element that floats above ... This is to increase interactability." | IN O-439 | **keep**: the growth takes no layout space; a short slider's grown ground overlaps, never pushes |
| A5 | 2026-11-24, on the Home Assistant dashboard | the sliders "not responsive enough", "more of that colour" | IN O-432 | **keep**: the live value on `update:modelValue`, the costly call on `valueCommit`, the fill in the site's `--slider-range-bg` |
| A6 | 2026-11-12 | "the glass-ui slider thumb should be more filled to the slider, taking up the full height" | `BL/design/slider/BRIEF.md` | **keep**: one height for the band, the fill and any knob; ends concentric at every stop |
| A7 | 2026-11-11, then 2026-11-12 | "sliders likely need a expanded granular view re-write, with popup animation that enlarges the slider to interact with it, animating in and out, and shrinking when not interacting with it."; then "the granular tap to refine view with glass-ui needs to be more rounded, well-defined, and re-designed." | IN O-254 (added at review) | **keep**: the discrete form enlarges while it is used and shrinks back, both on a tween; the grown form is rounded and has a definite edge |

## 2 The Blob's body (BM-15)

| # | Date | His words | Read from | Binds |
|---|---|---|---|---|
| B1 | 2026-11-23, on color.babb.dev | The hero Blob: "more substantial, larger satellites, less jittery." | IN O-438 (1) | **must**: a fuller body, larger satellites as drawn, and no motion that reads as jitter |
| B2 | 2026-11-09 | "satellite blobs and goo morphing needs to be more pronounced, less shaded" | value.js `demo/picker/visual/HeroBlob.vue:178-181` on origin/master `b447e4304` (the note that set the fission to 0.8) | **keep**: the satellites and the goo read more, not less; the body stays painted, not shaded |
| B3 | standing | "ALL of our animations should be SMOOTH, CONTROLLED, have INERTIA ... NO overly tight and springy animations." | `P/restraint.md`, Motion (C-13) | **must**: a split gives with weight; it does not ring |
| B4 | standing | Overshoot and goo "belong to the spatial morphs he ruled: dock fission and fusion, the blob, the card shuffle" | `P/restraint.md`, Motion; `P/motion-canon.md` P2 | **keep**: the Blob may overshoot and may split; its idle motion stops under Reduce Motion |

Not his words, but routed here with B1: color's adoption reads that the idle chroma at hue 150 is off its seed (IN O-360, O-373), which the Blob lane traced to the palette noise's span (`BL/design/blob-1112/ROOT.md`, row 122).

## 3 The thin spectrum line (BM-5)

| # | Date | His words | Read from | Binds |
|---|---|---|---|---|
| C1 | 2026-11-19 | "the slider thumbs should not be fully circles", and the colour slider's thumb on the extract page | IN O-406 | **must**: the colour slider's mark is not a circle |
| C2 | 2026-11-19 evening | The thin capped-line form for colour ramps: "yes." | `BL/audit/triage-1119/PLACED.md:42`; IN O-414 | **must**: a thin, capped line marks the value on a colour ramp. The frame he said yes to is in value.js's study, which this seat is fenced from (see the design's "What this seat could not read") |
| C3 | 2026-11-19 | "capped and invisible, like your's just pulling the track" | IN O-408 | **keep**: the mark is slight; the ramp is the control |
| C4 | 2026-11-23 | the grow on use, as A2 | IN O-426 | **keep**: the ramp's ground grows; the line grows with it as a knob does |

## 4 Haptics (O-253)

| # | Date | His words | Read from | Binds |
|---|---|---|---|---|
| D1 | 2026-11-11 | "for all of our sites, see if you can integrate haptics into every element." | IN O-253 | **must**: one facility in glass that every interactive part uses, so a site has it by adopting glass |
| D2 | 2026-11-11 | "NO shortcuts. Full and grand implementations." | IN O-253 | **must**: every engine's real route is named, with what it cannot do; nothing is faked |
| D3 | standing | "No workaround and no masking fallback" | `BM/study/DESIGN.md` §1 (the owner's standing law) | **keep**: a route the platform has closed is not built around |

## 5 The standing laws every one of the four is held to

| # | Date | His words | Read from |
|---|---|---|---|
| S1 | 2026-11-12 | "Growing instantly in height or other states is not acceptable ever--all items should be tweened." Also: "items that grow smoothly from BEGINNING TO END with START AND STOP animations in and out", "items should have weight, momentum, and breath" | `P/motion-canon.md` P0; `mem/feedback_tween_everything_intent_first.md` |
| S2 | 2026-11-12 | "we should aim to communicate intent first with hover states, design affordance with color, icons, and foremostly animation" | `P/motion-canon.md` P0 |
| S3 | 2026-07-17 | "we suffuse the breath of life into our components with affordance and facility to always display engagement; within our aristotelian proportion in the abstract." | `mem/feedback_breath_of_life_edict.md` |
| S4 | 2026-06-23 | Everything that moves carries inertia, weight and liquid quality; nothing snaps (recorded as his standing animation law, not quoted in the record) | `mem/feedback_liquid_weight_universal.md` |
| S5 | 2026-11-05 | "eliminate any small bits of text or items--suffuse no ai-markers or senseless markup, design, or over-lit and over engineered color, text, or item. KISS. Have a sense of glass proprotion. Trenchant." And: "Have a sense of proportion. Breathe of life." | `mem/feedback_trenchant_design_precepts.md` |
| S6 | 2026-10-06 | "ios27 everywhere, but a bit flatter, more refined, deft, and slightly less blur"; "This is a deft refinement and de-slopification." | `mem/feedback_deft_refinement_lighting.md` |
| S7 | 2026-11-12 | "NO overuse of shading, transition, or markup--this is an AI smell. Have touch like apple." | `P/restraint.md`, The ceiling |
| S8 | 2026-12-01 | "none of this is proper glass-ui in nature"; "dont' re-invent the wheel" | `mem/feedback_named_reference_show_early.md`: a named reference is the starting code, and he sees the work early |
| S9 | 2026-12-01 15:47 | Design by a Fable agent with the frontend design plugin, used sparingly; Opus for development and digging | `mem/feedback_fable_design_sparingly_2026_12_01.md` |

## 6 The named references, and where each design starts

- **The discrete slider** starts from the "Colors" count as color draws it today, built from glass's own parts after his note: `size="lg"`, a `step` of 1, `marks` at each count between the ends, 16rem at most (value.js `demo/workbenches/generate/GenerateControls.vue:416-436`, `:484-487`). The mock shows that form first, beside the form of 23 November.
- **The discrete slider's second reference** (added at review) is the ChatGPT app's slider, which the owner named for the grow on use on the day of his note (IN O-426): a short, thick, five-stop slider with "dots on the shell's axis, grey outside the fill and white inside it" (`BL/design/slider/MEASURE.md` §2.2; frames in `BL/design/slider/measure/crops/`). BM's study refused those dots while no site had asked for marks (`BM/study/DESIGN.md` §13.10) and records iOS 27's own as "a pill that absorbs the next stop's dot" (§13.6, S9). The two differ on a stop the fill has passed, which is the design's one question.
- **The Blob** starts from color's hero at its own values, as value.js set them after his note (body 0.29, orbit 0.40, four satellites of 0.15, fission 0.8, `morphT` 0.3; `HeroBlob.vue:186`, `:196`, `:247-259`) and as the Blob lane filmed them (`BL/design/blob-1112/readings/film-cure-chromium-gpu.json`).
- **The spectrum line** starts from glass's ring on a colour ramp (`src/components/slider/styles.css:443-452` on release/11.2.0) and color's channel sliders that wear it (`demo/picker/controls/ComponentSliders/ComponentSliders.vue:63`).
- **The grow on use** under all three sliders is BM-5's construction, ChatGPT's shell, fill and knob on one centre line with the track's own ground as the shell (`BM/study/DESIGN.md` §8.3; `BM/study/pass-10/slider/sketch/slider-expand-c.css`), with 11.2.0's held fill stepping toward the text colour (`BL/design/slider-press/ROOT.md`).

## 7 value.js's taste list (added at review)

BM records it in one line: value.js's taste questions "(the knobs, the gilt's gold, the seat's pill, the theme split, the hero preset and fission, the discrete-form exceptions, grow-while-held) went to the owner as one list. Glass's defaults stand until he answers." (`BM/answers/value-js-2026-11-27.md`). Three of them are these designs': the hero preset and fission (the Blob's §6 and §7), the discrete-form exceptions (the discrete slider's §8 census, where value.js is asked about Vividness and Extract's count) and the knobs (BM-5's prop, which both slider designs keep). No answer of his to that list is in glass's records.
