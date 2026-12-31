# Glass-UI Design Language

A primitive design system for glassmorphic Vue 3 interfaces. Token-driven, component-first, four-state interactive, kinetically typographic, orthogonally variant.

## Philosophy

Five principles govern the library.

**Token-first.** Every visual behavior is a CSS custom property. Consumers override via a preset CSS file imported after the library. No consumer edits library source for styling. Visual parity between consumers is a side effect of token discipline.

**Component over CSS class.** Interactive elements are Vue components, not utility-class recipes. Components bundle their four-state contract—you cannot forget a hover variant, a focus ring, a disabled style. Static patterns (glass surfaces, typography, decorative utilities) are CSS classes.

**Four-state interactive contract.** Every interactive element implements rest, hover, active, and disabled states. Focus-visible adds a ring. `aria-pressed` / `.is-active` adds semantic toggling. Scale, color, and opacity compose—never hardcoded transforms scattered across components.

**Orthogonal variants.** Surface tier (opacity + blur + border + shadow) is independent of semantic variant (intent) is independent of structural variant (shape geometry). A ghost Button sits flat on any Card variant. These axes never collapse into one vocabulary.

**Aristotelian proportion + the iOS-27 canon.** Geometry is golden, never arbitrary: the type ladder steps by √φ (≈1.272), long-form leading is φ (1.618), the rest motion-weight is 1/φ (≈0.62), and every free radius / spacing / measure derives from the φ family rather than a round px (§L6). And the library is not "iOS-inspired" — it builds **reference-grade canonical iOS-27 Liquid-Glass demos that MATCH or BETTER** the analyzed reference set (`docs/tranches/BD/viz/video-audit/IOS27-REFERENCE.md`, the bar T1–T17): perfected transmissive warm-cream glass (a colorful field behind glass + a defined edge, NEVER gray/dark/opaque, both modes), visible paper grain, audacious √φ type, cartoon flow & punch, golden proportion, and liquid weight on all motion. A primitive that merely _approximates_ the reference has not shipped. Proportion is a _bias_, not a tyranny — hit targets, optical corrections, and the 1px hairline stay literal.

---

## Liquid Glass design language

The four philosophy pillars describe HOW we ship the library. This section describes WHAT we ship — the design language those pillars carry. It is iOS-aligned (Liquid Glass material + spring physics + dynamic surface life) and idiomatic to the web (CSS custom properties, `backdrop-filter`, `linear()` easings, `@property`-typed interpolation). The reference bar is absolute and external: every surface clears or exceeds `IOS27-REFERENCE.md` (T1–T17). "iOS-aligned" is not aspiration — it is the measured floor; a primitive's spec is incomplete until it cites the reference target (`T1`…`T17`) it matches-or-betters.

Seven precepts compose the language. Each precept is canonical: when a primitive ships a surface, motion, tap response, motion tier, or a11y bracket, it consumes from this vocabulary rather than minting its own.

### §L1 — Liquid Glass

Liquid Glass is the iOS 26 material — a real-time refractive surface, not a Gaussian frost. Traditional `UIBlurEffect` _scattered_ light through a convolution; Liquid Glass _bends and concentrates_ light, closer to physical glass than to plastic. We adopt that mental model: glass-ui surfaces are lensing layers, not blur swatches.

**The six-layer composite.** Every glass surface composes six optical layers. A primitive that omits one reads as iOS-7-flat, not iOS-26-liquid. We require all six (or the documented degraded fallback under §L5):

1. **Backdrop blur + saturation** — the refraction proxy. `backdrop-filter: blur(<r>) saturate(<f>)` per tier. The saturation channel matters as much as the blur radius; it carries the "concentrated light" reading.
2. **Surface tint (rgba background)** — the light-vs-dark admit-through. Light-mode and dark-mode tints differ; the dark-mode tint is denser to compensate for the lower contrast floor.
3. **Edge rim (border)** — the boundary halo that holds the surface against its backdrop. `border: 1px solid var(--glass-border-<tier>)`. Carried by the per-tier border opacity.
4. **Inner shadow / catch-light** — the upper-edge specular streak (`inset 0 0.5px 0 0 hsl(0 0% 100% / 0.25)` via `--glass-highlight`) that reads as "this surface has an edge that catches the room light."
5. **Drop shadow** — adaptive depth shadow under the tile; depth scales with z-elevation. Per-tier `--glass-shadow-<tier>`.
6. **Grain overlay** — the micro-texture (`paper-grain-overlay`, 3.5% in light / 6% in dark, `overlay` → `soft-light` blend) that prevents the surface from reading as flat-shaded plastic.

The substrate values live in `tokens.css §11..§14` and `glass.css`; the consumer composition is `.glass-<tier>` + `paper-grain-overlay` + (optionally) the K W6 `btn-audacious` dynamic-refraction recipe for the animated end of the canon. See §Glass Surfaces for the token table.

**The seven tiers.** I promulgate seven glass tiers as the canonical surface ladder. Each tier names what the surface IS in the composition, not which utility class it happens to use. The light-α / blur / border / shadow values cascade through §Glass Surfaces:

| Tier         | Class                 | Role                                                                                                   | When it lands                                                                    | iOS analogue           |
| ------------ | --------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ---------------------- |
| **Wash**     | `.glass-wash`         | Permeable veil over a kinetic backdrop                                                                 | Dock substrate, input chrome, hover bg — anywhere the backdrop must read through | TabBar / Toolbar       |
| **Quiet**    | `.glass-quiet`        | Inline workspace chrome — present but recessive                                                        | Sidebar, inline panel, secondary chrome                                          | Sidebar / inline panel |
| **Resting**  | `.glass-resting`      | Canonical translucent + frosted plate; the default a primitive reaches for                             | Cards, sheets, the `<Surface>` default tier                                      | Sheet / Card           |
| **Floating** | `.glass-floating`     | Elevated transient surface                                                                             | Popovers, tooltips, dropdowns, context menus                                     | Popover / ContextMenu  |
| **Overlay**  | `.glass-overlay`      | Modal-over-modal; takeover surface                                                                     | Dialogs, command palette, action sheets                                          | Dialog / Action Sheet  |
| **Dock**     | `.glass-dock`         | Translucent plate over backdrop motion; `blur(0)` floor by design so the backdrop's blur reads through | DynamicIsland / Dock / floating action bar                                       | DynamicIsland / Dock   |
| **Chassis**  | `<InstrumentChassis>` | Physical sleeve for one stage, optional inspector, and optional action region                          | An application-level instrument workbench                                        | Instrument housing     |

The table above is the **vocabulary**. When I describe a primitive's surface I name the tier ("popover content is `floating`"; "dock is `dock`"; "modal is `overlay`"), and the reader knows the entire substrate cascade those words invoke.

**Tier selection rule.** Reach for the lowest tier that still meets the legibility floor. A surface that does not need to admit backdrop pixels should NOT use `wash` — use `resting`. A surface that does not need elevation depth should NOT use `floating` — use `resting`. The ladder is monotone in visual weight; over-reach (every card as `floating`) is the canonical anti-pattern.

**Glass cannot sample glass.** Two overlapping `backdrop-filter` surfaces produce a black/incorrect composite — each layer's filter sees the other's filter output, not the underlying content. Overlapping glass surfaces must share a single composition container (the iOS equivalent is `GlassEffectContainer`). At glass-ui this means: monotone Z-stack per §Composition (Aurora → Dock → Card → Modal), never two `.glass-<tier>` surfaces directly overlapping at the same z-tier without a parent container managing the composite.

### §L2 — Spring Physics

I promulgate spring physics as the canonical motion vocabulary. A spring describes feeling: response time + damping + overshoot. The substrate exposes both an **API canon** (the parameters consumers reason about) and three **named presets** (the curves consumers reach for).

**API canon — `response` + `dampingFraction`.** The SwiftUI Generation-A API (`spring(response:dampingFraction:blendDuration:)`) is the lingua franca; we adopt the same parameter names so iOS-fluent consumers don't context-switch:

- `response` — time to reach target (seconds). Lower = faster. Tap responses sit at `0.35s`; sheet entrances at `0.5s`; sidebar slides at `0.55s`.
- `dampingFraction` — `0` = pure bounce, `1` = critically damped. Tap responses sit at `0.8`; sheets at `0.85`; bouncy reveals at `0.65`; ambient transitions at `0.85+`.
- `blendDuration` — cross-fade window when interrupting another animation. Defaults to `0`; only matters for gesture-velocity continuity.

The keyframes.js `useSpringOrchestrator` composable (§Composables) accepts both this physical API and the perceptual API (`{ duration, bounce }`, iOS-17+); the CSS-only path consumes the three `linear()`-spring curves below.

**Three canonical springs.** The iOS-17 named-preset trio is the workhorse vocabulary; each names a **feeling**, not a curve shape:

| Preset            | ζ (damping) | Bounce | Overshoot | Feels like        | When it lands                                                                                      |
| ----------------- | ----------- | ------ | --------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| `--spring-smooth` | 1.0         | 0.0    | 0%        | "Sustained glide" | Pane swap, metric crossfade, sheet present, list reorder — anywhere the system speaks calmly       |
| `--spring-snappy` | 0.65        | 0.15   | ~7%       | "Confident tap"   | Tap release, toggle flip, dropdown enter, dock layer swap — anywhere the user just touched a pixel |
| `--spring-bouncy` | 0.45        | 0.30   | ~20%      | "Playful arrival" | Sheet entrance, modal entrance, toast arrival, blob morph, celebratory reveal                      |

The `--spring-gentle` curve (ζ=0.85, < 1% overshoot) lives alongside as the patient-settle variant for scroll-driven choreography and ambient transitions; it is the smooth-bouncy bridge for cases where `smooth` reads as too inert. See §Easing → Spring curves for the full `linear()` interpolation values.

**The Cartoon punch — `--ease-cartoon-punch` (§Easing).** The springs are the calm Liquid-Glass vocabulary, and nothing in glass overshoots past the panel spring (about 4%). The Cartoon register (§L4; §Shadows, the moving cast) names its loud arrival `--ease-cartoon-punch`, which is the panel spring itself. Its exaggeration lives in a surface's keyframe stops (the cel slam's anticipation and punch) and in `--motion-weight`, not in a curve past the spring fence. A line that plays the token takes the panel's own clock, `--spring-panel-duration`. PRM collapses it to `--ease-standard` (§L5).

**Two cubic-bezier fallbacks** coexist as the substrate-cheap path for micro-interactions and the iOS-native decelerate register:

- `--motion-ease-apple-spring` (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`) — single-step elastic overshoot for switches and micro-hovers that don't want the multi-stop `linear()` cost.
- `--ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) — calm decelerate; the default for non-spring exits and time-bound system-driven motion.

**Spring selection rule — "if the user's finger touched a pixel, use a spring."** A press-release is `snappy` (the user demanded the motion). A sheet entrance is `bouncy` (the surface arrived to greet). A pane swap is `smooth` (sustained, no overshoot). System-driven time-bound motion (progress bars, auto-advancing carousels, scripted onboarding) uses `--ease-standard`, not a spring — those are observer motions, not driver motions. When unsure, default to `snappy`: it is the iOS workhorse.

### §L3 — Tap Choreography

Every interactive primitive squishes on press. Tap-squish is `transform: scale()`, not opacity, not bg-tint — opacity flips and bg-tints are interactive-rest indicators, not press feedback. No primitive may ship a press-feedback that is NOT squish-press. A held slider is outside this rule: it shows its press in its ink, never in its shape, so its fill's end stays at the thumb (the slider keep-dock-open contract below).

**Canonical rung — 0.96.** The single canonical press-scale is `0.96` (the iOS `.regular` control rung). Consumers reach for `--scale-press` and get the canonical squish. The substrate ships two adjacent rungs for outlier cases, but the default — and the rung every primitive should pick unless it has a documented reason — is `0.96`:

- `--scale-press` (0.96) — **canonical**. The single rung consumers reach for.
- `--scale-press-btn` (0.97; aliased `--scale-press-sm`) — slightly softer; legacy button + slider rung kept for back-compat.
- `--scale-press-dock` (0.92) — deeper; dock-control rung that compensates for the smaller hit target.

**The choreography.** A tap is a three-phase sequence, all carried by tokens:

1. **Press (`:active`).** Surface scales to `--scale-press` (0.96) immediately. Touch-point illumination optional: a radial-gradient white at 0.15 α, ~60px radius, centered on touch — the iOS "your finger landed here" cue. Hold-without-release ≥ 1s engages shimmer (1.5s loop, 0.08 α sweep).
2. **Release.** Spring carries the return: `--spring-snappy` on a `scale(0.96 → 1)` keyframe. Duration ~`response: 0.35s`, `dampingFraction: 0.8`. The ~7% overshoot reads as the surface "popping" back, not just untransforming.
3. **Settle.** Spring damps to rest; no residual transform. Hover state (if applicable) resumes from rest, not from the press transform.

The `useTouchGate` composable mediates the pointer / touch event distinction so the squish fires on touchstart (immediate) on touch devices and on pointerdown (with hover-aware delay) on hover devices. The `useSpringOrchestrator` composable carries the release.

**Tap-squish is universal.** Buttons squish. Dock controls squish (deeper, per `--scale-press-dock`). Cards that opt into interactivity squish. Custom chips squish. A primitive that wants press feedback consumes the squish-press recipe; it does not invent a new press metaphor. A slider does not squish: while it is held its fill and its thumb take a wash of the page's text colour at `--fill-selected`, easing in and out on the press spring, or at once under reduced motion, and neither changes shape.

### §L4 — Motion Tiers

Disney's 12 principles are the canonical taxonomy for UI motion. **The library ships substrate for all twelve** — the _Liquid Weight is Universal_ law: every **driver** motion (a motion the user's finger or a route-change caused) carries weight, inertia, bounce, and squish; it anticipates, overshoots, follows through, and travels an arc, and it morphs MORE the faster it moves (`useLiquidFlex` velocity-coupled squish). Motion that snaps tight with no give — instant, fade-only, no settle — is the anti-pattern, not a style. The principles split into two tiers by **who orchestrates them** (one primitive vs a scene), never by whether the library ships them.

**`--motion-weight` (0 → 1, rest `0.62 ≈ 1/φ`).** One scalar names _how much cartoon_ a surface carries; it co-scales the squash depth, the overshoot share, the anticipation pull-back, and the cartoon-shadow travel together so they read as one proportioned deformation, never four unrelated tics. A primitive picks it once at rest (`0` = still, with a documented reason; dock / celebration push toward `1`). It is **driver-scoped**: an _observer_ content-snap — a content carousel settling, a list reordering under the user's scroll — stays calm-overdamped per the §L2 driver-vs-observer rule (an over-springy carousel reads cheap; iOS reserves the bounce for open/morph). Liquid weight is universal on DRIVERS, not on every pixel that moves. PRM → `--motion-weight: 0` (the §L5 cascade zeroes the extra squash, overshoot, anticipation, arc, and stagger in one assignment). The token's value lands in §Motion per the Feature-token-home rule.

**Universal tier — every primitive shipping driver motion honors these:**

| #   | Principle                    | iOS-27 embodiment                                                                          | Glass-ui substrate (live)                                                                                                      |
| --- | ---------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Squash & stretch**         | press → scale 0.96, bounce back; vol-preserving X·Y squish on move                         | `--scale-press` + `--spring-snappy` (§L3); `useLiquidFlex` (X·Y≈1)                                                             |
| 2   | **Anticipation**             | a control dips before it launches; a sheet pulls back before sliding up                    | the cel slam's sink-and-squish keyframe stop (§L2); `--motion-weight`                                                          |
| 5   | **Follow-through / overlap** | a child glyph settles _after_ its parent; a label cross-fades trailing the indicator glide | `useStagger` / `useStaggerReveal` per-element delay (× `--motion-weight`)                                                      |
| 6   | **Slow in / slow out**       | every non-spring decelerates                                                               | `--ease-standard`; springs carry it intrinsically                                                                              |
| 7   | **Arc**                      | a morph travels a curved path, not a straight lerp                                         | the fission `--split-dx`/`--split-dy` two-axis travel + the `useLiquidReveal` source-rect FLIP path — a real curve, not a line |
| 9   | **Timing**                   | tap < 250ms; transition 400–600ms; modal 500–800ms                                         | `--duration-fast` / `-base` / `-slow` (§Duration)                                                                              |
| 10  | **Exaggeration**             | spring overshoot; pull-to-refresh elastic; the cartoon PUNCH                               | `--spring-bouncy` (§L2), capped at the panel spring, which `--ease-cartoon-punch` names                                        |
| 11  | **Solid drawing**            | glass depth conveys z; the cartoon layered-offset shadow gives a 2.5-D pop                 | the §L1 seven-tier ladder + `--z-*`; the §Shadows Cartoon register                                                             |
| 12  | **Appeal**                   | distinctive personality — refraction, blob/meatball morph, technicolor punch               | `<Aurora>` + the meatball goo (§L7) + the Cartoon register                                                                     |

**Scene-orchestrated tier — a composition orchestrates these from the universal substrate; the library _enables_ them, no longer disclaims them:**

| #   | Principle            | Why it is scene-level                                                   | How the library enables it                                                                                                                                    |
| --- | -------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3   | **Staging**          | backdrop-dim + non-focal desaturate is a scene decision, not a widget's | the drawer `--glass-drawer-t → scrim / page-scale` coupling + `<Aurora>` tone controls — the substrate provides the scrim + scale tokens, the consumer stages |
| 8   | **Secondary action** | which sibling reacts to a primary is a cascade the scene owns           | `useStagger` / `useStaggerReveal` chains in a composition recipe + the tab-indicator glide (`--tab-indicator-*`) carrying a trailing label cross-fade         |

Principle 4 (straight-ahead vs. pose-to-pose) is not a tier — it is the §L2 spring-vs-ease decision (gestures = straight-ahead spring; transitions = pose-to-pose keyframe).

Every principle now names its **live** substrate; the difference between the tiers is orchestration scope, not whether the library ships it. A primitive's spec names which principles it exercises, which `--motion-weight` it rests at, and which spring/curve (§L2) carries the motion.

### §L5 — Accessibility brackets

Apple's HIG mandates three a11y fallbacks for Liquid Glass; glass-ui inherits the mandate. **All three are non-negotiable.** A primitive that ships a glass surface or a spring motion without honoring all three is incomplete.

Each bracket disables a specific subsystem rather than degrading the entire vocabulary uniformly. The tokens honor the media queries automatically — consumers do not roll their own checks.

| User preference                | Subsystem disabled                | Glass-ui behavior                                                                                                                                                                                                                                        |
| ------------------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prefers-reduced-transparency` | Transparency / blur               | Surface α → 1.0; `backdrop-filter` → none; grain → 0; rim → solid border. Glass becomes opaque tinted surface; legibility floor guaranteed.                                                                                                              |
| `prefers-reduced-motion`       | Springs + morphs + ambient motion | Springs → `--ease-standard` (no overshoot); rubber-band → cross-fade; `<Aurora>` pauses via `useIntersectionPause` siblings; tilt-gyro and shimmer off; tap-squish duration → instant or replaced with subtle opacity cue.                               |
| `prefers-contrast: more`       | Vibrancy + thin rim               | Rim opacity → 1.0; rim width × 2; text color → max contrast (`--text-strong` floor); vibrancy / saturation boost off; contrast ratio guaranteed against the worst-case underlying content (WCAG 4.5:1 against any backdrop pixel, not just the midtone). |

**Worst-case contrast.** The contrast requirement on glass surfaces is NOT against the midtone backdrop — it is against the **worst-case** underlying content. A glass surface over `<Aurora>` must hold WCAG 4.5:1 against the brightest pixel Aurora can paint AND against the darkest. The §Glass Surfaces accessibility fallback rules + the §Default Color Palette text-color tokens encode this floor; primitives composing glass over kinetic backdrops must verify the floor at consumer build-time (Playwright-MCP visual contrast probe is the canonical verification path).

**No silent degradation.** A glass surface MUST NOT silently fall back when `prefers-reduced-transparency` is on without also retiring the grain + the catch-light + the saturate boost — those layers are the refraction; without the blur they read as decorative noise on a solid plate. The §Glass Surfaces "Accessibility fallbacks" rules carry the cascade; primitives consume those rules by composing the tier classes (`.glass-<tier>`) rather than by hand-rolling the layer recipe.

### §L6 — Aristotelian Proportion

Proportion is a governing axis, peer to glass and motion. **Nothing dimensional is arbitrary**: radii, spacing, padding, card width, the rest motion-weight, and the type ladder derive from the golden section (φ ≈ 1.618) and its root (√φ ≈ 1.272). The type ladder already obeys this (§Typography, √φ steps) — the proven exemplar; §L6 extends the law to all dimensional tokens.

- **Type** — the √φ ladder (`--type-*`), unchanged.
- **Radius** — the √φ-derived ladder (§Border Radius); **concentric** nested radii subtract the gap (`r_inner = r_outer − gap`) so corners stay parallel (the iOS concentric-radius law; `BD.W-CONCENTRIC-RADIUS`).
- **Spacing / padding** — the canonical gaps step by √φ from a base; a card's padding and its corner radius share the proportion so it reads as one proportioned object.
- **Card width / measure** — long-form measure targets the golden ratio of its column; hero stages target φ² of the body rung.
- **Motion** — the rest `--motion-weight` is `1/φ ≈ 0.62` (§L4): present, alive, never manic.

**Selection rule.** When a primitive needs a free dimension it reaches for the nearest φ-ladder token, never a hand-picked px. A new dimension earns a √φ-indexed rung; a non-φ value that is not a documented physical constant (1px hairline, hit-target floor, 60fps budget) is a defect the overfitting audit flags.

**A11y carve.** Proportion is geometry, not motion or transparency — it has NO PRM / reduced-transparency bracket; it holds identically across all a11y states. (That is why it is its own precept, not folded into §L1 or §L4.)

### §L7 — The Cross-Engine Floor

Every glass, motion, and meatball precept must render **identically perfect in Chrome AND Safari/WebKit** — a hard gate, not best-effort (the reference bar is iOS; a WebKit defect is a failed surface). The floor names the sanctioned + forbidden mechanisms ONCE so every precept cross-references one rule instead of re-litigating "Safari-safe" per section.

**Sanctioned (identical on both engines):**

- **Compositor channels only for steady-state animation** — `transform`, `opacity`, and a surface's OWN `filter` (blur-settle, brightness) are GPU-composited on both engines.
- **Meatball goo = a STATIC inline-SVG `filter: url()` over a frozen layer** — the `feGaussianBlur` + `feColorMatrix` alpha-threshold goo (`DockGooFilter` / `GlassGooFilter` / `#glass-goo`, `fission-bridge.css`) is applied to a layer whose _children_ move on `transform`; the filter element itself is static. The merge is a **real metaball** — two blurred shapes whose alpha thresholds fuse at the waist (necks stretch, thin, and SNAP), **never a naive ellipsoid tween**. **`color-interpolation-filters: sRGB` is mandatory**: WebKit renders SVG filters in sRGB _regardless_ of the `color-interpolation-filters` value (a known WebKit limitation ~~— see `WatercolorDot.vue`~~ [BK #55 · 2026-08-07: the provenance citation is REMOVED and deliberately NOT re-pointed — `WatercolorDot.vue` relocated to value.js and a citation may not point at an absent component. Stated standalone: the limitation is the engine's, not one component's, and the surviving in-repo declarations of `color-interpolation-filters="sRGB"` are `src/components/handmark/texture.ts:46` and `src/styles/paper.css:97`]), while Chrome/FF honor `linearRGB`; declaring `sRGB` forces Chrome to match WebKit's forced-sRGB threshold so the waist reads identically on both (the live filters already set it).
- **`@supports` + PRM floors** — every glass / motion / goo precept ships its degraded arm (`@supports not (backdrop-filter)` solid arm; PRM → instant topology swap, zero neck frames).

**Forbidden (breaks or janks on WebKit):**

- **`backdrop-filter: url(#…)` for the goo or any steady-state** — WebKit drops an SVG-filter reference through `backdrop-filter`; the goo is a normal `filter` on the surface's own layer (the §L1 "glass cannot sample glass" trap is adjacent). _Sanctioned exception:_ a **`@supports (backdrop-filter: url(#…))`-GATED, Chromium-only refraction enhancement with a plain-blur WebKit fallback** (the live `glass-refract` lens, `glass-refract.css`) — the gate + the fallback arm are what make it cross-engine-honest, never an un-gated declaration.
- **A goo `filter: url(#…)` on an ANCESTOR of a transmissive glass surface** — an ancestor `filter` creates an isolated rendering buffer that KILLS `backdrop-filter` on EVERY descendant (both Chrome and WebKit), so the glass renders a flat opaque slab instead of transmitting the field behind it (a §3 / BA.W-NO-GRAY violation — the dock-hub goo-tear lesson). The goo metaball neck/bridge and a transmissive glass surface are mutually exclusive _under a shared ancestor filter_. The neck must be a **SIBLING** layer (the `fission-bridge.css` / goo-morph pattern — the goo rides its own layer next to the glass, never wrapping it), never an ancestor of the glass.
- **Per-frame `backdrop-filter` re-blur in a steady-state loop** — re-samples the backdrop every frame (pathological on WebKit). Backdrop-blur ENGAGE is gated to a one-shot overlay-pull window, never a loop.
- **`light-dark()` wrapping an inset-shadow fragment** — computes the whole `box-shadow` to none on both engines (the live `feedback_lightdark_inset_shadow` trap); per-mode arms only.
- **Naive ellipsoid "blob" tweens** masquerading as metaballs — they read as two shapes sliding, not merging; the goo threshold is the only sanctioned merge.

**The paint-cost fence.** Paint-bound animations (the cartoon `box-shadow` throw, a `border-radius` morph, a large `filter` region) are gated to discrete state-flips or one-shot transitions, never steady-state loops; steady-state motion uses transform/opacity only. A viz (Aurora, DotFlow) owns its own canvas (GPU-only, offscreen-paused via `useIntersectionPause`) and inherits the PRM-freeze + park-when-hidden floor.

A precept's spec is incomplete if it ships a motion or goo mechanism without naming its §L7 arm (which channel, which fallback, which fence). The acceptance proof is a **paired-engine π capture** (Chromium AND WebKit), never a single-engine green.

**Cross-references.** The substrate values for the seven precepts live elsewhere in this document:

- §L1 Glass tier values → §Glass Surfaces (token table + accessibility fallbacks)
- §L2 Spring curve values → §Easing → Spring curves
- §L3 Press / lift / focus scales → §Interactive States
- §L4 Duration tokens → §Duration; z-stack → §Z-Index Stack; motion primitives → §Motion + §Composables; `--motion-weight` → §Motion
- §L5 A11y fallback rules → §Glass Surfaces → Accessibility fallbacks
- §L6 Proportion → §Border Radius (√φ ladder + concentric rule) + §Typography (√φ exemplar)
- §L7 Cross-engine arms → §Glass `@supports`/PRM fallbacks + the goo filters + §Motion Safari fences

A primitive's section in this document SHOULD name which tier (§L1), which spring or curve (§L2), which tap rung (§L3), which motion principle + `--motion-weight` (§L4), which a11y bracket (§L5), which §L6 proportion rung, and which §L7 cross-engine arm (channel + fallback) it consumes. Specs that ship without naming their precept-level vocabulary are incomplete.

---

## Token Architecture

Tokens live in `src/styles/tokens.css` under `:root`, with `.dark` overrides. Consumers wire in this order:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@mkbabb/glass-ui/styles";
@import "./preset.css"; /* consumer token overrides */
@variant dark (&:where(.dark, .dark *));
```

### Feature token home rule (Q-coh-4)

**Feature tokens live in `tokens.css` under a `§<feature>` block. Feature recipes consume them from the feature's own stylesheet.**

Rationale: tokens.css is the single consumer-overridable contract surface. When a feature's knobs are in tokens.css and its recipes are colocated with the feature, every override site is predictable—consumers know to look in tokens.css, and the feature stylesheet is free of raw literals. Splitting token assignments between tokens.css and a secondary global file creates a cascade-order dependency that is silent and fragile; the W3 dock split-brain (Qβ-F1 / Qβ-F4) is the canonical failure mode.

The rule has two parts:

1. **Token definition belongs in `tokens.css`** under the named `§<feature>` block (`§16 TIMELINE`, `§10 DOCK GEOMETRY`, etc.). This is the single place consumers override.
2. **Recipe consumption belongs with the feature owner** (`src/components/dock/styles/`, `src/components/card/styles.css`, or the feature SFC's non-scoped `<style>` block for portal contracts). The recipe reads `var(--feature-token)` from the cascade; it never hardcodes the value.

**Worked example — timeline vs. dock drift.** Timeline is the model:

```
tokens.css   §16 TIMELINE      ← --timeline-track-h (ONE knob, on the rank series)
Timeline.vue (scoped)          ← reads var(--timeline-track-h); no literals
```

The pre-Q3 dock was the violation:

```
tokens.css     §10 DOCK GEOMETRY ← --dock-active-*, --dock-touch-target
dock.css       (density rungs)   ← --dock-padding-*, --dock-control-size, …
utilities.css  (density rungs)   ← --dock-tab-h-*, --dock-label-size  ← SPLIT-BRAIN
```

W3 Lane A consolidated the density assignments under `src/components/dock/styles/`, making dock match the timeline shape.

**Forward reference — W4 token promotions.** [2026-08-07 · BK #46] ~~The timeline dot-fill tokens (`--timeline-dot-fill`, `--timeline-dot-stroke`) that land in W4~~ — **STRUCK.** `--timeline-dot-fill` shipped and is deleted with the whole dot register at 8.0.0; `--timeline-dot-stroke` never reached disk at all. The RULE they were an example of stands unchanged and is stated without them: a token defines in the token file under its `§<feature>` block and the feature stylesheet or SFC reads it. No new tokens may be assigned inside utilities.css or a secondary feature file.

---

## Duration

Eight timings form a rhythmic vocabulary:

| Token                | Value | Typical use                                 |
| -------------------- | ----- | ------------------------------------------- |
| `--duration-instant` | 0.1s  | Near-instant feedback (fade visibility)     |
| `--duration-fast`    | 0.2s  | Quick UI feedback (hover, small transforms) |
| `--duration-normal`  | 0.3s  | Standard transitions                        |
| `--duration-slow`    | 0.45s | Deliberate reveal                           |
| `--duration-panel`   | 0.55s | Slide/dock expand                           |
| `--duration-xl`      | 1.0s  | Long ambient animation                      |
| `--duration-xxl`     | 1.5s  | Page-level mood                             |
| `--duration-linger`  | 2.5s  | Background atmosphere, shimmer              |

Shimmer-specific durations: `--duration-shimmer-fast` 3s · `--duration-shimmer` 5s · `--duration-shimmer-slow` 8s.

Dock internals: `--duration-popup-swap` 180ms.

---

## Easing

### Spring curves (`linear()`—modern CSS)

Generated from damped spring physics. Use `easing-function: var(--spring-*)` or Tailwind `ease-spring-*`.

- **`--spring-smooth`** (ζ=1.0, critically damped, zero overshoot):

    ```
    linear(0, 0.0974, 0.2816, 0.4656, 0.6189, 0.7361, 0.821, 0.8806, 0.9213,
           0.9487, 0.9668, 0.9787, 0.9864, 0.9914, 0.9945, 0.9966, 0.9978,
           0.9987, 0.9992, 0.9995, 0.9997, 0.9998, 0.9999, 0.9999, 1)
    ```

- **`--spring-snappy`** (ζ=0.65, ~7% overshoot, quick settle):

    ```
    linear(0, 0.0727, 0.2386, 0.4363, 0.6262, 0.7861, 0.9075, 0.9902, 1.0395,
           1.0628, 1.068, 1.0619, 1.0501, 1.0366, 1.0239, 1.0133, 1.0054,
           1.0001, 0.997, 0.9956, 0.9954, 0.9959, 0.9967, 0.9976, 0.9985,
           0.9992, 0.9997, 1, 1.0002, 1.0003, 1.0003)
    ```

- **`--spring-bouncy`** (ζ=0.45, ~20% overshoot, elastic settle):

    ```
    linear(0, 0.0492, 0.1748, 0.3455, 0.5335, 0.7169, 0.8796, 1.0117, 1.1087,
           1.1706, 1.2005, 1.2039, 1.1874, 1.1575, 1.1206, 1.0818, 1.0454,
           1.0141, 0.9895, 0.9723, 0.962, 0.958, 0.959, 0.9635, 0.9703,
           0.9781, 0.986, 0.9931, 0.9991, 1.0036, 1.0066, 1.0082, 1.0087,
           1.0082, 1.007, 1.0055, 1.0039, 1.0023, 1.0009)
    ```

- **`--spring-gentle`** (ζ=0.85, barely perceptible overshoot, slow ease):
    ```
    linear(0, 0.1018, 0.3031, 0.5094, 0.6812, 0.8083, 0.8945, 0.9486, 0.98,
           0.9964, 1.0038, 1.0061, 1.006, 1.0049, 1.0036, 1.0024, 1.0015,
           1.0008, 1.0004, 1.0002, 1.0001, 1, 1, 1, 1)
    ```

### Cartoon punch (the panel spring)

The Cartoon register's motion half (§L2, §Shadows). `--ease-cartoon-punch` is `var(--spring-panel)`: it overshoots about 4% and never dips below origin. A transition pairs it with `--spring-panel-duration`; over a shorter length the curve plays faster than its spring. PRM → `--ease-standard`. Not a `SPRING_PRESETS` row of its own.

- **`--ease-cartoon-punch`**: `var(--spring-panel)`

### Cubic-bezier (fallback, exits, non-spring)

- `--ease-standard`: `cubic-bezier(0.4, 0, 0.2, 1)`—decelerate
- `--ease-out`: `cubic-bezier(0, 0, 0.2, 1)`
- `--ease-in`: `cubic-bezier(0.4, 0, 1, 1)`
- `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)`

---

## Z-Index Stack

Twelve-tier stacking, plus two out-of-band tiers:

| Token            | Value | Surfaces                            |
| ---------------- | ----- | ----------------------------------- |
| `--z-background` | 0     | Aurora, decorative layers           |
| `--z-content`    | 10    | Main content                        |
| `--z-controls`   | 20    | Inline controls                     |
| `--z-bar`        | 30    | Status bars                         |
| `--z-header`     | 35    | Headers                             |
| `--z-dock`       | 40    | Docks                               |
| `--z-panel`      | 45    | Floating editor panels              |
| `--z-overlay`    | 50    | Full-screen overlays                |
| `--z-hovercard`  | 60    | Hover cards                         |
| `--z-tooltip`    | 60    | Tooltips (coequal with hover cards) |
| `--z-popover`    | 70    | Popovers, dropdowns                 |
| `--z-modal`      | 80    | Dialogs, sheets                     |
| `--z-fullscreen` | 90    | Fullscreen takeovers                |
| `--z-toast`      | 100   | Toast notifications                 |
| `--z-max`        | 9999  | Emergency escape hatch              |
| `--z-debug`      | 99999 | Debug overlays                      |

---

## Border Radius

The radius grammar is a **role-keyed** scale (iOS-27 codex law 4). The source of record is
`src/styles/theme/radius.css`; this table is the human mirror and is checked against it by
`tests/styles/radius-role-canon.test.ts` (every rung classified; the executable inventory and
this table must agree). Five classes: **primitive** (the numeric ladder), **semantic role**
(what a surface IS), **context relay** (the concentric-nesting channel), **shape axis** (the
`corner-shape` superellipse), and **public-only override seam**.

### The three roles

Every corner reads one of three role tokens. A theme sets these three and reaches every
corner except a value named for the round shape.

| Role    | Token              | Value | On                                                         |
| ------- | ------------------ | ----- | ---------------------------------------------------------- |
| mark    | `--radius-mark`    | 8 px  | The small corner inside a plate: the relay's floor, a menu row, a nested card, the Metric's loading bar, the Slider's readout. The Checkbox's box and the keycap bound it at 4 |
| control | `--radius-control` | round | What you press: Button, ToggleGroup item, a SegmentedTabs tab and indicator, the Chip, the Badge, the Dialog's close button |
| surface | `--radius-surface` | 20 px | What holds: Card, Popover, menu, Select listbox, Toast, a table's card, panel, a media tile |

**One row is a capsule.** A Button, a ToggleGroup item and a Chip never round past half of one row
of their size (`--_row-end`): 20 px on a 40 px Button. A label of three lines stands in a rounded
rectangle with the same 20 px, so no large shape is an ellipse, and a box that changes height does
not change its corner.

**What you type in or open is 16 px at every height**: `min(var(--radius-control),
var(--radius-pill))` at the element of a field (Input, Textarea, NumberField, SelectTrigger, the
Command field, `.input-pill`, `.input-bar`), a disclosure's heading, a tile (`shape="cell"`) and the
vertical strip.

**A plate's corner is its pad and the mark**: 16 on a hint and a small card (pad 8), 20 on a card, a
menu and a popover (pad 12), 28 on a Dialog, a Sheet and a room card (pad 20). What sits against the
pad rounds at 8, on the same centre.

11.4's corners are five lines at a root: `--radius-control: 6px; --radius-surface: 10px;
--radius-mark: 4px; --radius-dialog: 10px; --radius-badge: 4px`. Round stays round where the shape is
the meaning: `--radius-pill`, `--radius-circle` and `--radius-stadium` keep their values for true
capsules (the Slider's band, pager dots, the status dot, scrollbars, a sheet's grip, avatars with
`shape="circle"`, the Chip's `shape="pill"`, the dock's `shape="pill"`).

### Primitives — the numeric ladder

| Token           | Value    | Pixel (16px base) | Note                          |
| --------------- | -------- | ----------------- | ----------------------------- |
| `--radius`      | 0.625rem | 10 px             | Base, no role          |
| `--radius-xs`   | 4px      | 4 px              | Floor rung                    |
| `--radius-sm`   | 4px      | 4 px              | Ladder rung; bounds the Checkbox |
| `--radius-md`   | 6px      | 6 px              | Ladder rung, no role          |
| `--radius-lg`   | var(--radius)   | 10 px      | Alias of base                 |
| `--radius-xl`   | 12px     | 12 px             | Ladder rung, no role          |
| `--radius-2xl`  | 1rem     | 16 px             | Ladder rung, no role          |
| `--radius-3xl`  | 1.5rem   | 24 px             | The big dock's card shell     |
| `--radius-pill` | 1rem     | 16 px             | Pill rung: a stadium up to 32 px tall, a 16 px corner above (U/B7) |
| `--radius-circle` | 50%    | circle            | Icons, dots, thumbs, avatars (U/B7) |
| `--radius-stadium` | unbounded | stadium        | Round ends at any width, a circle on a square box |

### Semantic roles — what the surface IS

| Token               | Resolves to        | Pixel | Role                                                        |
| ------------------- | ------------------ | ----- | ---------------------------------------------------------- |
| `--radius-mark`     | 0.5rem             | 8 px  | The mark role                                              |
| `--radius-control`  | var(--radius-stadium) | half a row | The control role                                           |
| `--radius-surface`  | 1.25rem            | 20 px | The surface role                                           |
| `--radius-media`    | var(--radius-surface) | 20 px | Media tile — a Skeleton alone; the most a square Avatar takes, a quarter of its side |
| `--radius-field`    | min(var(--radius-control), var(--radius-pill)) | 16 px | The field corner, for a field of a site's own; glass's fields and a ToggleGroup's tiles (`shape="cell"`) read the same bound at their element |
| `--radius-card`     | var(--radius-surface) | 20 px | Content card, menu, popover, toast                       |
| `--radius-dialog`   | calc(var(--radius-surface) + var(--radius-mark)) | 28 px | The room: Dialog, Sheet, a room card |
| `--radius-panel`    | var(--radius-surface) | 20 px | Panel, configurator, Command panel; the hint, bounded at 16 |
| `--radius-bar`      | min(var(--radius-control), var(--radius-xl)) | 12 px | A bar of a site's own; no part of glass reads it |
| `--radius-strip`    | min(var(--radius-control), var(--radius-pill)) | 16 px | The vertical segmented track                              |
| `--radius-tab`      | var(--radius-control) | half a row | Segmented control (horizontal)                           |
| `--radius-badge`    | min(var(--radius-control), var(--radius-pill)) | 16 px at most | Badge: a capsule on one line |
| `--radius-dock`     | var(--radius-stadium) | half the cross extent | Dock container: a capsule in every posture (a host sets `1rem` for the bar) |
| `--radius-dock-card`| var(--radius-3xl)  | 24 px | Big-dock card shell (density-scaled)                       |

### Context relay — the concentric-nesting channel (law 1)

| Token            | Default            | Note                                                     |
| ---------------- | ------------------ | -------------------------------------------------------- |
| `--radius-ctx`   | var(--radius-card) | A container publishes its resolved outer corner here     |
| `--radius-inset` | 0px                | …and its inner pad here                                  |
| `--radius-floor` | var(--radius-mark) | Minimum a nested corner never rounds below (8px)         |

A nested card-class surface derives `max(--radius-floor, calc(--radius-ctx − --radius-inset))`.

### Shape axis — the `corner-shape` superellipse (parallel to radius)

| Token                    | Value                              | Note                                    |
| ------------------------ | ---------------------------------- | --------------------------------------- |
| `--corner-k-squircle`    | 2                                  | The lone squircle exponent (superellipse(2), n=4) |
| `--corner-shape-bigdock` | superellipse(var(--corner-k-squircle)) | Large glass overlay                 |
| `--corner-shape-sheet`   | superellipse(var(--corner-k-squircle)) | Coarse-pointer side slide           |
| `--corner-shape-panel`   | round                              | The Configurator                        |
| `--corner-shape-thumb`   | superellipse(var(--corner-k-squircle)) | Spectrum slider knob                |

### Public-only override seam

| Token             | Value         | Pixel | Note                                                          |
| ----------------- | ------------- | ----- | ------------------------------------------------------------ |
| `--radius-button` | min(var(--radius-control), half of `--touch-target`) | 22 px at most | The explicit utility-button corner override seam. Consumers retune it. **Documented public exception; never silently repointed or retired.** |

**φ-derivation + the concentric rule.** The primitive ladder is the √φ family, not arbitrary px: read `sm` (4px) as the base, `md` ≈ base·√φ (6px), `--radius`/`lg` ≈ base·φ (10px), `xl` ≈ base·φ·√φ (12px), `2xl` ≈ base·φ² (16px). **Nested surfaces share a boundary concentrically** via the relay above — an inner corner is `max(floor, ctx − inset)` so a plate inside a card stays parallel to the card's. This is the **boundary-sharing** law, not an absolute silhouette ban: a discrete child control (a pill `<Chip>`) strictly inset inside a near-rect field is a legitimate role composition, not a defect. A new free radius earns a √φ-indexed rung, never a magic number.

### 8.0 CSS-token ledger — the radius delta (clean break, no alias)

| Change | Token             | Was → Is                        | Reason                                                     |
| ------ | ----------------- | ------------------------------- | --------------------------------------------------------- |
| REMOVE | `--radius-input`  | var(--radius) (10px) → gone     | Misnamed a media-tile rung (Skeleton/Avatar/Command), never the Input (which reads `--radius-pill`). Renamed, no legacy alias. |
| ADD    | `--radius-media`  | — → var(--radius) (10px)        | The true media-tile role for the retained 10px rung.      |
| REMOVE | `--corner-k-soft` | 1.2 → gone                      | Zero runtime `var()` consumers; only "pinned" by an absent gate. |
| REMOVE | `--corner-k-sharp`| 4 → gone                        | Same — dead k-rung, no consumer.                          |
| RETAIN | `--corner-k-squircle` | 2 (unchanged)               | The sole surviving squircle exponent vocab.               |

The value.js consumer migration (three `--radius-input`/`rounded-input` readers → `field`/`control`, never `media`), the immutable 8.0 package artifact, and the install fixture ride the value.js owner's tranche — not this producer cut.

---

## Shadows

### Elevation scale

```
--shadow-xs:   0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06);
--shadow-sm:   0 2px 8px rgba(0,0,0,0.06);
--shadow-md:   0 4px 16px rgba(0,0,0,0.08);
--shadow-lg:   0 4px 20px rgba(0,0,0,0.12);
--shadow-xl:   0 8px 24px rgba(0,0,0,0.14);
--shadow-2xl:  0 25px 50px -12px rgba(0,0,0,0.25);
```

### Uniform-cast shadow (offset 0)

```
--shadow-uniform: 0 0 12px color-mix(in srgb, var(--shadow-color) 8%, transparent);
```

Offset-0 elevation token, no directional Y bias. Use case: dock-hosted icons (rightmost child of a horizontal dock pill, where the dock's `--shadow-dock` `0 4px 20px` downward cast reads as a per-icon right-edge halo). Consumers compose via `--shadow-dock-override: var(--shadow-uniform)` per-instance, or attach to per-icon-button shadow stacks where directional cast is wrong-shape. Same color-mix recipe family as the sized rungs above; reads as a peer elevation. Added Z.W2.T3a per A2 §B7.

### Cartoon shadows (offset, layered) — the Cartoon register

The cartoon shadow is not just an elevation token — it is the **visual half of the Cartoon register** (its motion half is `--ease-cartoon-punch`, §L2). The 1940s-technicolor reading: a surface pops off the page in bold, layered offset planes that **punch** when it moves. The live token source (`src/styles/tokens/shadow.css`) is the `color-mix` form below — **never raw `rgba(0,0,0,…)`** (the prior doc showed stale hardcoded black). The cast rides `--shadow-color` (which resolves to `var(--foreground)`), so it re-tints by construction across light/dark — a near-black ink stamp in light, near-white in dark:

```
--shadow-cartoon-sm: -3px 2px 1px color-mix(in srgb, var(--shadow-color) 10%, transparent),
                      0   3px 1px color-mix(in srgb, var(--shadow-color) 10%, transparent),
                     -3px 3px 1px color-mix(in srgb, var(--shadow-color)  6%, transparent);
--shadow-cartoon-md: -4px 3px 1px color-mix(in srgb, var(--shadow-color) 12%, transparent),
                      0   4px 1px color-mix(in srgb, var(--shadow-color) 12%, transparent),
                     -4px 4px 2px color-mix(in srgb, var(--shadow-color)  8%, transparent);
--shadow-cartoon-lg: -6px 4px 1px color-mix(in srgb, var(--shadow-color) 12%, transparent),
                      0   6px 1px color-mix(in srgb, var(--shadow-color) 12%, transparent),
                     -6px 6px 2px color-mix(in srgb, var(--shadow-color)  8%, transparent);
```

> A _warm-tinted_ (technicolor-color) cartoon cast — re-pointing the cartoon family off the neutral `--shadow-color`/`--foreground` toward a warm or chromatic ink — is a deliberate token decision deferred to the `cartoon-shadow` greenfield (`docs/tranches/BD/greenfield/cartoon-shadow/`), not asserted here.

**The cast is a MOVING cast, and the consumer drives it.** No component emits the cast child, so a surface that wants the punch authors it: `<span class="cartoon-cast" aria-hidden="true" />` inside the surface's own box, with `--cartoon-press-t` driven from `useLiquidPress({ pressVar: "--cartoon-press-t" })` on the `./motion` subpath. `.cartoon-cast` (`glass/glass-atom.css`) reads that scalar for `--cast-travel` and `--cast-spread`; it is the only press scalar the cast register knows, and nothing in the library writes it.

The second shipped path takes no scalar at all: `.liquid-enter.is-cel > .cartoon-cast` (`glass/liquid-enter.css`) carries the entry lag on the cel register's own clock, so a cast child inside a `.liquid-enter.is-cel` subtree animates on entry whether or not anything presses it. The travel stays compositor-only and PRM resolves to a static cast. `@utility cartoon-surface` is the plate's decoration — border plus cast, no interaction engine.

### Card flat-offset shadows

```
--shadow-card:       4px 4px 0px 0px rgba(0,0,0,0.50);
--shadow-card-hover: 5px 5px 0px 0px rgba(0,0,0,0.60);
```

### Dock shadows

```
--shadow-dock:           0 4px 20px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.15);
--shadow-dock-collapsed: 0 2px 12px rgba(0,0,0,0.20), 0 0 0 1px rgba(0,0,0,0.15);
```

### Glass-tier shadows

```
--glass-shadow-subtle:   var(--shadow-sm), var(--glass-highlight);
--glass-shadow-default:  var(--shadow-md), var(--glass-highlight);
--glass-shadow-medium:   var(--shadow-lg), var(--glass-highlight);
--glass-shadow-elevated: var(--shadow-xl), 0 0 0 0.5px color-mix(in srgb, var(--shadow-color) 5%, transparent), var(--glass-highlight);
```

---

## Glass Surfaces

Five tiers compose background opacity, backdrop-blur, border, shadow, grain. Dark mode boosts opacity and shifts grain blend (`overlay` → `soft-light`) for legibility. v0.8.0 renamed and extended the ladder: the prior four-rung ladder (subtle / default / medium / elevated) becomes a five-rung ladder (wash / quiet / resting / floating / overlay)—`quiet` is a new mid-low rung, `overlay` is a new modal-over-modal rung, and the others are renamed for tier semantics rather than utility-class register.

| Tier     | Class             | Light opacity | Dark opacity | Blur                        | Border         | Shadow                    | Use                                                         |
| -------- | ----------------- | ------------- | ------------ | --------------------------- | -------------- | ------------------------- | ----------------------------------------------------------- |
| Wash     | `.glass-wash`     | 30%           | 38%          | `blur(1px) saturate(1.05)`  | 8% foreground  | `--glass-shadow-wash`     | Dock bg, input bg, hover overlays                           |
| Quiet    | `.glass-quiet`    | 50%           | 58%          | `blur(3px)`                 | 10% foreground | `--glass-shadow-quiet`    | Inline workspace chrome                                     |
| Resting  | `.glass-resting`  | 65%           | 72%          | `blur(12px) saturate(1.05)` | 12% foreground | `--glass-shadow-resting`  | Cards and the canonical plate; **`<Surface>` default tier** |
| Floating | `.glass-floating` | 80%           | 88%          | `blur(16px) saturate(1.4)`  | 15% foreground | `--glass-shadow-floating` | Popovers, tooltips, dropdowns                               |
| Overlay  | `.glass-overlay`  | 95%           | 96%          | `blur(24px) saturate(1.5)`  | 18% foreground | `--glass-shadow-overlay`  | Dialogs, command palette, modals                            |

### Plate register

`@utility glass-plate` (`src/styles/glass/veil.css`) is the plate paint, composed at the element. It reads `--glass-veil-tier` (unset resolves `resting`), clamps it upward by the measured backdrop luminance into `--glass-veil-rest` → `--glass-veil-rung`, mixes that into `--glass-veil`, and writes exactly one declaration: `background: var(--glass-veil)`. The five tier classes above apply it and add their own blur, border and shadow; `--glass-veil` is published as a nestable value token for a surface composing the plate inside a larger mix.

It deliberately supplies **no position, no z-index, no radius, no size**. A plate is paint, not a box. `.dock-plate` is the worked example: it composes `glass-plate` and declares `position: absolute; inset: 0; z-index: -1` itself, because only the surface knows which box it is lining.

That omission is the stacking contract. A plate sharing a box with an `absolute inset-0` decorative layer — a canvas, an aurora, an atmosphere — takes its own positioning **plus** a `--z-content` rung, or the positioned sibling paints over it: a positioned `z-auto` element paints at CSS 2.1 Appendix E step 8, static in-flow content at step 7. The rungs are `--z-behind` / `--z-background` / `--z-content` in `tokens/scheme-motion.css`; see [Z-Index Stack](#z-index-stack).

### Tokens per tier

For each tier, `--glass-bg-{tier}` (rgba), `--glass-blur-{tier}` (full filter string), `--glass-border-{tier}` (color-mix result), `--glass-shadow-{tier}` (box-shadow), `--glass-blur-{tier}-radius` (raw blur radius). Grain overlay:

- Light mode: 3.5% opacity, blend `overlay`
- Dark mode: 6% opacity, blend `soft-light`

**Dock-specific blur**—`--glass-blur-dock` is its own token so floating and rail docks read as feather-light overlays rather than heavy blurred slabs. As of J.W3.C the radius is `0px` (compositor floor) + the `saturate()` channel is omitted; the dock's translucent register is carried by `--glass-bg-dock` (32 % card opacity) bleeding the backdrop through. `GlassDock` references `var(--glass-blur-dock, var(--glass-blur-wash))`; consumers can override the dock token at `:root` without touching the five tier blurs.

### N7 dock-blur perceptual audit (N.W2 Lane B—NO-OP)

User feedback at N open suggested "top dock blur is a bit much, and generally our dock blurs need to be resolved to be more subtle." Source-of-truth audit at HEAD:

| Surface                                              | `backdrop-filter` value                       | Blur radius                       |
| ---------------------------------------------------- | --------------------------------------------- | --------------------------------- |
| `.glass-dock` (any dock; horizontal or vertical)     | `blur(var(--glass-blur-dock-radius))`         | **`0px`**                         |
| `.glass-wash`, `.glass-quiet`, ..., `.glass-overlay` | `blur(<tier-radius>) saturate(<tier-factor>)` | `1` / `3` / `12` / `16` / `24` px |

The dock filter contributes ZERO blur—the compositor still emits a backdrop-filter pass (the property is set + composes the `saturate(1.05)` from `--glass-blur-wash` if the dock token is missing, but with the dock token present the `saturate` channel is also omitted), but the radius is at the floor. Any perceived dock blur visible at the page level is contributed by the **backdrop** the dock sits over (e.g., the `<Aurora>` ambient layer); the dock is purely a translucent plate of `--glass-bg-dock` (32 % opacity) admitting backdrop pixels through.

Per N invariant 22 (audit-verdict spot-verification gate): the user's perception was real, but the source is the page-composition stacking, not the dock substrate. The right adjustment lives at the consumer site (reduce backdrop blur per-page; or lower aurora opacity; or use `<Aurora>`'s tone controls), not at the library token. The library token already holds the floor.

NO-OP for N.W2 Lane B. No token change; no cascade adjustment. The audit lands here for posterity.

### Canonical translucent + frosted—`<Surface>` default

`<Surface>` (`src/components/surface/Surface.vue`) defaults to
`material="elevated"` and `surface="glass"`. The material role resolves to the
`resting` tier and composes the `.glass-resting` recipe above:
**65% background opacity + 12 px backdrop-blur + 1.05 saturation + 12%
foreground border**. This is the canonical
"translucent + frosted" surface; consumers asking for "the translucent
frosted panel" should reach for `<Surface>` (or `<Card>` for structured card
anatomy) without a tier override. `content`, `elevated`, `functional`, and
`overlay` resolve to `quiet`, `resting`, `floating`, and `overlay`; an explicit
`tier` is the precise override. `deep` resolves truthfully to floating glass.
Shadow, grain, and `off | subtle | full` specular are Surface-owned facilities.
The class chain is
`Surface.vue` → `.glass-resting` → `src/styles/glass.css`; grain is an
independent opt-in through the `grain` prop.

### Surface, Card, and command ownership

`Surface` owns material role, tier, depth, shadow, grain, and specular paint.
`Card` is a semantic content group over Surface: it owns only `sm | md` anatomy
spacing, header/content/footer structure, and optional selection or static
decoration. Card does not infer interactivity from its rendered element. Put an
explicit `Button` or `Link` inside the card when the composition has a command;
that control owns focus, keyboard activation, disabled state, and press motion.
Card headers use a min-content-safe text column, footers wrap, and adjacent
content/footer regions contribute one intentional gap without a default divider.

### Convenience shorthands

- `.glass-card`—**static surface utility**: `.glass-resting` + `border-radius: var(--radius-card)` + offset card shadow. Card remains a static content group; explicit Button or Link descendants own commands.
- `.glass-pill`—`.glass-resting` + pill radius + press feedback (scale 0.97 on active)
- `.cartoon-surface`—**the static cartoon decoration utility** (`src/components/card/styles.css`), composed by `<Card cartoon>`: a 2px inked bezel and layered-offset cel-shadow stamp. It composes over the Surface-owned material and is not a surface-axis member.

### Accessibility fallbacks

- `@media (prefers-reduced-transparency)` → opacity 1, blur none, grain 0
- `@media (prefers-contrast: more)` → opacity 88%–100% per tier
- `@supports not (backdrop-filter)` → solid color fallback at boosted opacity

---

## Interactive States

Every interactive element implements the four-state contract plus focus and toggle.

| State                         | Behavior                           | Token                                                                                                                                           |
| ----------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Rest                          | Default appearance                 | —                                                                                                                                               |
| Hover                         | Scale up, or bg tint               | `--scale-hover` (1.08) · `--scale-hover-dock` (1.1)                                                                                             |
| Active / pressed              | Scale down                         | `--scale-press` (0.96, the canonical iOS rung — see §L3) · `--scale-press-btn` (0.97; aliases `--scale-press-sm`) · `--scale-press-dock` (0.92) |
| Disabled                      | Reduced opacity, no pointer events | `--opacity-disabled` (0.50)                                                                                                                     |
| Focus-visible                 | Ring + glow                        | `--focus-ring-shadow`: 0 0 0 2px rgba(ring, 0.30), 0 0 8px rgba(ring, 0.15)                                                                     |
| `aria-pressed` / `.is-active` | Tinted bg, full-opacity text       | Component-scoped                                                                                                                                |

### Composable base classes

- `.interactive-item`—bg-tint four-state (50% accent) + focus ring
- `.active-scale`—atomic `:active { transform: scale(0.97) }`
- `.disabled-base`—atomic `:disabled { opacity + pointer-events }`
- `.focus-ring`—atomic `:focus-visible { box-shadow: var(--focus-ring-shadow) }`

### Press-scale tokens

Three press amplitudes ship — one canonical and two outliers. I name
the canon at §L3 (the iOS `.regular` control rung); the table below
records the substrate values the canon resolves to.

- **`--scale-press` (0.96)** — **canonical Liquid Glass press.** The
  single rung every primitive should reach for unless it has a
  documented reason. This is the iOS `.regular` control rung; §L3
  ratifies it as the universal tap-squish target and routes the
  `.tap-squish` utility through this token. Buttons, sliders, cards,
  chips, list rows — anything that wants press feedback consumes
  `var(--scale-press)`.
- **`--scale-press-sm` (0.97; aliased as `--scale-press-btn`)** —
  sub-canonical, slightly softer. The legacy button + slider recipes
  consume the `-btn` alias; this exists for surfaces where the full
  0.96 squish reads as too dramatic (small inline controls, dense
  toolbar rungs). New surfaces should NOT reach for `-sm` without
  cause — default to `--scale-press` per §L3.
- **`--scale-press-dock` (0.92)** — deeper press for the dock-control
  register; compensates for the smaller hit target so the squish reads
  at the same perceptual weight as the canonical 0.96 rung on a larger
  surface.

The P.W4 4-rung `--scale-press-{xs,sm,md,lg}` ladder was retired at
Q.W4 Lane D: the `xs`/`md`/`lg` rungs were minted as preemptive
consumer-facing substrate for a words/frontend `active:scale-[X.XX]`
absorption that never landed — a fleet-wide grep found zero
`var(--scale-press-{xs,md,lg})` consumers. Substrate-without-consumer
is binary (N invariant 23); the unused rungs are gone.

The AL-W10 SLIM reconciliation (audit G-W1-2 / G-W1-4 F-2) lifted
`--scale-press` from 0.95 → 0.96 so the token value matches the §L3
canonical rung; the older "generic pressed scale" framing here is
retired in favour of the explicit canon-vs-outlier distinction above.

---

## Typography

Scale: golden-ratio (√φ ≈ 1.272), base 1rem (16 px).

### Self-host font policy

Glass-ui self-hosts its font subsystem under `src/fonts/`. Faces must ship under an OFL-1.1-compatible (or equivalent) license that permits redistribution + subsetting + bundling. The library exposes a `--font-brand-{sans,serif,mono}` cascade so consumers wire their preset typography (the brand display sans, the canonical mono) without re-introducing third-party CDN dependencies on the LCP-critical path.

#### Canonical face families (v1.5.0)

The library ships two OFL face families as bundled woff2 assets. Both pair their primary face with a paired calibrated `... Fallback` face that wraps the platform's system stack via `local()` + Capsize-derived `size-adjust` / `ascent-override` / `descent-override` overrides; the swap from fallback to primary is geometry-neutral, zero CLS contribution.

| Family                | Role               | License | Subsets          | `font-display` | Path                                  |
| --------------------- | ------------------ | ------- | ---------------- | -------------- | ------------------------------------- |
| **Plus Jakarta Sans** | Brand display sans | OFL 1.1 | latin, latin-ext | `optional`     | `src/fonts/plus-jakarta-sans/*.woff2` |
| **Fira Code**         | Canonical mono     | OFL 1.1 | latin, latin-ext | `swap`         | `src/fonts/fira-code/*.woff2`         |

Both are variable fonts—a single woff2 per subset covers the full wght axis (Plus Jakarta Sans: 200..800; Fira Code: 300..700). The `font-display` policy differs by register: `optional` for the LCP-critical display sans (paint never blocks on font); `swap` for the post-LCP mono (FOUT acceptable; geometry stays no-shift via the fallback face).

The OFL license file ships next to the binaries (`OFL.txt` per family) and the canonical attribution lives in `CHANGELOG.md` v1.5.0.

#### Path D candidate matrix—Plus Jakarta Sans selection rationale

The brand display sans family was selected by speedtest's AC.W6b 5-way visual-fidelity test against the pre-substitution General Sans baseline (Fontshare ITF-FFL) at 1200×766 hero size + 96 px body sample. Five OFL-1.1 candidates were evaluated:

| #   | Candidate             | Source                    | Notes                                                                                                                         |
| --- | --------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Plus Jakarta Sans** | Tokotype / Gumpita Rahayu | **Selected.** Geometric humanist; closest character match to General Sans; well-tested at hero sizes; variable wght 200..800. |
| 2   | Onest                 | IndianTypeFoundry         | Geometric humanist; mild width contrast; reads slightly wider.                                                                |
| 3   | Manrope               | Mikhail Sharanda          | More geometric; tighter letter-spacing; diverges from General Sans's humanist warmth.                                         |
| 4   | Inter                 | RSMS                      | Modern grotesque; very neutral; loses brand audacity.                                                                         |
| 5   | Geist                 | Vercel                    | Modern grotesque; very crisp; too geometric for the brand.                                                                    |

Plus Jakarta Sans matched General Sans's "4" open-top + "9" hook-tail + "2" rounded-curl + "8" balanced-lobe gestures at hero size; the "Mbps" lowercase register tracked near-identically. Receipts at `speedtest/docs/tranches/AC/artefacts/W6b/visual-fidelity/`.

#### Capsize metric calibration

For each primary face, the paired `... Fallback` face's metric overrides are derived programmatically via `@capsizecss/core`'s `createFontStack` against the bundled latin woff2 + the appropriate system fallback chain. The methodology is:

1. Read the primary face's `unitsPerEm` + `ascent` + `descent` + `xWidthAvg` from the bundled woff2 (`@capsizecss/unpack`).
2. Compare against the system fallback's metrics (from `@capsizecss/metrics/{appleSystem,segoeUI,roboto,arial,robotoMono}`).
3. Emit `size-adjust` (scales the fallback's x-width to the primary's), `ascent-override` (sets the fallback's ascent to the primary's normalized ratio), `descent-override` (same for descent).

The four sans fallbacks (per platform) + the unified mono fallback are listed in `CHANGELOG.md` v1.5.0 with their derived values. All values sit within the W6b Triumvirate gate `0.95 ≤ size-adjust ≤ 1.13`; the `-apple-system` rung is the upper edge because Plus Jakarta Sans runs slightly wider than San Francisco at the same px (112.36%—within tolerance, well below the 1.20 threshold that signals a face mismatch).

#### Consumer activation

Every register ships Plus Jakarta Sans by default: the unlayered token `:root` declares `--font-stack-text` as `"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif` and aliases `--font-stack-display` and `--font-stack-sans` to it (`src/styles/tokens/scheme-motion.css:48-51`); `--font-display`, `--font-serif`, `--font-sans` and `--font-mono` are `@theme inline` bridges onto those stacks (`src/styles/theme/bridges.css:86-90`). Nothing engages the face. To rebrand a register, re-declare the bridge in your own `@theme`, or set the stack it reads on an unlayered `:root` or on an element below `:root` in any layer; a `:root` inside `@theme` or any `@layer` loses to the package root (`MIGRATION.md`, _The token-root contract_ under 10.0.0):

```css
@theme {
    --font-display: "Brand Display", "Plus Jakarta Sans", system-ui, sans-serif;
    --font-serif: "Brand Serif", Georgia, serif;
}

/* or the stack the bridges read, on an unlayered :root */
:root {
    --font-stack-text: "Brand Sans", "Plus Jakarta Sans", system-ui, sans-serif;
}
```

[2026-09-22 · O-23/O-32 B-1 — this block said consumers default to a "Helvetica Neue" stack and engage the bundled Plus Jakarta Sans face by setting `--font-brand-sans`, `--font-display` and `--font-serif` at `:root`, with a `[data-typography-preset="brand-uniform-sans"]` root preset: `scheme-motion.css:48-51` ships Plus Jakarta Sans in every register, `--font-brand-sans` is declared nowhere in the package, `data-typography-preset` has no reader (0 hits in `src/` at HEAD), and a `:root` override of an inline bridge does nothing to `.font-display` / `.font-serif` unless your `@theme` re-declares it.]

The canonical mono (`--font-mono` / `--font-stack-mono`) ships with `"Fira Code"` first by default—every glass-ui consumer gets the self-hosted mono without any wiring beyond importing `@mkbabb/glass-ui/styles`.

#### Forward-compatibility

Future tranches should not re-introduce non-OFL display sans-serif at glass-ui. The OFL gate is the canonical contract—adding a face means picking an OFL family + running the visual-fidelity test against the existing brand display + landing the Capsize calibration. Non-OFL licenses (Fontshare ITF-FFL, Adobe Type EULA, Monotype commercial) are out per the project's "no third-party CDN dependency on the LCP-critical path" + "no transport-restricted distribution" precepts.

### Size tokens

| Token                      | Value                                     | Px (at 16)  | Tailwind    | Use                                       |
| -------------------------- | ----------------------------------------- | ----------- | ----------- | ----------------------------------------- |
| `--type-micro`             | 0.6875rem                                 | 11          | `text-2xs`  | Badges, fine print                        |
| `--type-caption`           | 0.75rem                                   | 12          | `text-xs`   | Labels, timestamps                        |
| `--type-small`             | 0.875rem                                  | 14          | `text-sm`   | Secondary body                            |
| `--type-body`              | 1rem                                      | 16          | `text-base` | Default body copy                         |
| `--type-prose`             | 1.125rem                                  | 18          | `text-lg`   | Long-form reading                         |
| `--type-subheading`        | 1.272rem                                  | 20.4        | `text-xl`   | Card titles, labels                       |
| `--type-heading`           | 1.618rem                                  | 25.9        | `text-2xl`  | Subsection heads                          |
| `--type-title`             | 2.058rem                                  | 32.9        | `text-3xl`  | Page heads                                |
| `--type-display-1`         | clamp(1.618rem, 1.2rem + 1.6vw, 2.618rem) | 25.9–41.9   | `text-4xl`  | Display                                   |
| `--type-display-2`         | clamp(2.058rem, 1.5rem + 2.2vw, 3.33rem)  | 32.9–53.3   | `text-5xl`  | Large display                             |
| `--type-display-3`         | clamp(2.618rem, 2rem + 3vw, 4.236rem)     | 41.9–67.8   | `text-6xl`  | Extra-large display                       |
| `--type-display-4`         | clamp(3.33rem, 2.5rem + 4vw, 5.382rem)    | 53.3–86.1   | —           | Splash (custom)                           |
| `--type-display-5`         | clamp(4.236rem, 3.5rem + 6vw, 6.854rem)   | 67.8–109.7  | —           | Mega hero (custom)                        |
| `--type-display-mega`      | clamp(5.382rem, 4rem + 9vw, 11.089rem)    | 86.1–177.4  | —           | Poster: section / pane title (v1.0.3)     |
| `--type-display-hero`      | clamp(6.854rem, 4.5rem + 12vw, 17.942rem) | 109.7–287.1 | —           | Poster: page hero / metric value (v1.0.3) |
| `--type-display-audacious` | clamp(8.728rem, 5rem + 16vw, 22rem)       | 139.6–352   | —           | Fast.com-scale single number (v1.0.3)     |

Consumers extending beyond display-audacious add tokens in their preset—the library exposes the mechanism, not every conceivable step.

### Audacious display tier (`--type-display-mega` / `-hero` / `-audacious`)

Added in **v1.0.3** (AA.W3.5). Three rungs above `display-5` for
poster-type consumers—the speedtest hero number, dashboard pane
titles where the consumer wants the number/title to win the visual
hierarchy, marketing-surface headlines. Same vw-axis as
`display-1..5`, so the size is consumer-agnostic; a consumer that
needs container-query precision (e.g. speedtest's `.metric-col`
container) wraps its own clamp with these tokens as the ceiling:

```css
/* speedtest SpeedtestResults.vue:763—cqi axis with audacious ceiling */
font-size: clamp(
    6rem,
    calc(38cqi * 3 / max(3, var(--digit-count))),
    var(--type-display-audacious)
);
```

The φ-ladder progression (`√φ ≈ 1.272` between steps) continues
unbroken—every rung is one consistent step up the scale. Peak
sizes (at viewport ≥ 1440):

- `display-mega` → 177.4 px (φ^9/2—pane titles, section heads)
- `display-hero` → 287.1 px (φ^5—hero numbers, metric values)
- `display-audacious` → 352 px (φ^11/2—fast.com peg for a single hero number)

The matching `.text-display-mega`, `.text-display-hero`,
`.text-display-audacious` utilities mirror the `.text-display-5`
shape: `font-family: var(--font-display)` (Plus Jakarta Sans
through the `--font-stack-display` bridge), `font-weight:
var(--type-weight-display)` (`--font-display-weight`, 400),
`font-optical-sizing: auto`, no `font-variation-settings`
(`src/styles/typography/semantic.css:37-46`). A consumer that
rebrands `--font-display` in its `@theme` gets its stack at the
audacious size with no extra wiring (_Consumer activation_ above).
[2026-09-22 · O-23/O-32 B-1 — this paragraph named Fraunces with
`WONK=1 / SOFT=0` and a `data-typography-preset="brand-uniform-sans"`
`:root` override of `--font-display` onto `--font-brand-sans`: the
package bundles no Fraunces face, declares no
`font-variation-settings`, declares no `--font-brand-sans` and reads
no `data-typography-preset` (0 hits each in `src/` at HEAD).]

Opt-out: consumers that want their own ceiling can ignore the tokens
entirely (and the existing `display-1..5` rungs remain)—the
audacious tier is additive, not a default. Consumers that consume
the tokens but want a smaller ceiling can reset them locally:
`:root { --type-display-audacious: 12rem; }`.

### Line height

| Token               | Value | Use                         |
| ------------------- | ----- | --------------------------- |
| `--leading-micro`   | 1.2   | Very tight (micro text)     |
| `--leading-caption` | 1.3   | Captions                    |
| `--leading-small`   | 1.4   | Small body copy             |
| `--leading-body`    | 1.5   | Default body text           |
| `--leading-prose`   | 1.618 | Long-form reading (golden)  |
| `--leading-heading` | 1.2   | Headlines                   |
| `--leading-display` | 1.1   | Display / hero text (tight) |

### Letter spacing

| Token               | Value    | At body (px) | Use                   |
| ------------------- | -------- | ------------ | --------------------- |
| `--tracking-tight`  | −0.025em | −0.4         | Headers, display      |
| `--tracking-normal` | 0        | 0            | Default body          |
| `--tracking-wide`   | 0.025em  | 0.4          | Captions, labels      |
| `--tracking-wider`  | 0.05em   | 0.8          | Uppercase mono        |
| `--tracking-caps`   | 0.1em    | 1.6          | Section labels (caps) |

### Typography Tokens

[2026-09-22 · O-23/O-32 R2 — this table and the block below printed Fraunces, Computer Modern Serif, a `--font-brand-sans` stack, a `--font-display-variation-settings` axis default and a 400 display weight; none is declared in the package. The values below are read off `src/styles/theme/bridges.css:86-90`, `src/styles/tokens/scheme-motion.css:48-52`, `src/styles/theme/literals.css:118` and `src/styles/typography/scale.css:165`. The `--font-brand-sans` and `--font-display-variation-settings` rows are deleted: neither token is declared anywhere in `src/` at HEAD.]

| Token                   | Value | Semantic Use                                        |
| ----------------------- | ----- | --------------------------------------------------- |
| `--font-display`        | ~~Fraunces (variable; `opsz`/`wght`/`SOFT`/`WONK`)~~ `var(--font-stack-display)` → `var(--font-stack-text)`, Plus Jakarta Sans (`theme/bridges.css:87`; `tokens/scheme-motion.css:50`) | Ornamental display voice; ~~headings with personality~~ [2026-09-22 · O-23/O-32 R2 — the display utilities and `.text-hero` read it (`typography/semantic.css:37-141`), as do `fourier-f` and `.text-pane-title` (`typography/utilities.css:87`, `:102`); `.text-title` / `.text-heading` read `--font-text` (`:147`, `:156`).] |
| `--font-serif`          | ~~Computer Modern Serif → Georgia fallback~~ `var(--font-stack-text)`, Plus Jakarta Sans (`theme/bridges.css:88`); math is `--font-serif-math`, `serif` (`theme/literals.css:118`) | ~~Body, prose, headings, math~~ [2026-09-22 · O-23/O-32 R2 — 0 `var(--font-serif)` readers in `src/` at HEAD; body, prose and headings read `--font-text`, math is the Tailwind-minted `font-serif-math` utility over `--font-serif-math` (`theme/literals.css:118`).] |
| `--font-sans`           | ~~`var(--font-brand-sans)`~~ `var(--font-stack-sans)` → `var(--font-stack-text)` (`theme/bridges.css:89`; `tokens/scheme-motion.css:51`) | System sans fallback (rarely direct)                |
| `--font-mono`           | ~~Fira Code → Fira Mono → monospace~~ `"Fira Code", "Fira Code Fallback", "Fira Mono", monospace` (`tokens/scheme-motion.css:52`) | Code, monospace, admin labels                       |
| `--font-display-weight` | 400 (`typography/scale.css:165`; `--type-weight-display` reads it at :166) | Display utility weight default                      |

```css
/* theme/bridges.css:86-90 — @theme inline */
--font-text:    var(--font-stack-text);
--font-display: var(--font-stack-display);
--font-serif:   var(--font-stack-text);
--font-sans:    var(--font-stack-sans);
--font-mono:    var(--font-stack-mono);

/* tokens/scheme-motion.css:48-52 — the unlayered token :root */
--font-stack-text: "Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;
--font-stack-display: var(--font-stack-text);
--font-stack-sans: var(--font-stack-text);
--font-stack-mono: "Fira Code", "Fira Code Fallback", "Fira Mono", monospace;

/* theme/literals.css:118 — @theme */
--font-serif-math: serif;

/* typography/scale.css:165 */
--font-display-weight: 400;
```

Override these through the bridges' own seam: re-declare `--font-display` /
`--font-serif` / `--font-sans` / `--font-mono` in your own `@theme`, or set
`--font-stack-display` / `--font-stack-text` / `--font-stack-sans` / `--font-stack-mono`
on an unlayered `:root` or on an element below `:root` in any layer; a `:root` inside
`@theme` or any `@layer` loses to the package's unlayered token root. `--font-serif-math`
is a plain `@theme` literal: re-declare it in your `@theme`. [2026-09-22 · O-23/O-32 B-1 —
the struck prose said the reverse (`:root`, not `@theme`) and named a `--font-brand-sans`
token and a `data-typography-preset` root preset, neither of which the package declares
or reads (0 hits in `src/` at HEAD).]

`--font-sans` was previously aliased to `--font-serif`, which collapsed the
two semantic identities and confused consumers that overrode `--font-serif`
for branding. It now resolves to its own system stack; consumers override
per-app for brand sans without touching the serif voice.

~~`.dock-label` is pinned to `var(--font-display)` so dock typography stays
consistent regardless of consumer body cascade tweaks.~~ `.dock-label` reads
`var(--font-text)` at weight 400, `--type-leading-body`, `--type-tracking-normal`;
its size is `--dock-label-size` when set, else `--dock-control-size` (fallback
`2.5rem`) × `--dock-label-ratio` (`typography/semantic.css:188-197`;
`tokens/sizing.css:276`). [2026-09-22 · O-23/O-32 R2 — the struck sentence named `--font-display`; the utility reads `--font-text`.]

~~Fraunces axes available: `wght` (300–700), `opsz`, `WONK` (0–1), `SOFT` (0–100).~~
[2026-09-22 · O-23/O-32 R2 — the package bundles no Fraunces face and sets no axes: `grep -rniE 'fraunces|wonk|font-variation-settings' src` → 0 hits at HEAD.]

### Semantic typography classes

[2026-09-22 · O-23/O-32 R2 — this table printed Fraunces axes (`WONK` 1, `SOFT` 0) on the display rows, 300/350 display weights, a 1.1 display leading, `.text-title` / `.text-heading` on the display face at 400/500, the text rows on a serif face, a `.text-micro` weight/leading/tracking of 500/1.2/wide and a `.text-mono-caption` leading of 1.3 at wider tracking. The rows below are read off `src/styles/typography/semantic.css` (line cited per row) and `src/styles/typography/utilities.css:44-55,129-132`; token values are `tokens/scheme-motion.css:54-77` and `typography/scale.css:165-168`. `.text-hero` was absent and is added. "—" means the utility sets no such property.]

| Class                     | Font                  | Size                                             | Weight                           | Line                       | Tracking                         | Other                                                    |
| ------------------------- | --------------------- | ------------------------------------------------ | -------------------------------- | -------------------------- | -------------------------------- | -------------------------------------------------------- |
| `.text-display-audacious` | display (`:37`)       | `--type-display-audacious`                       | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-hero`              | display (`:55`)       | `--text-hero-size` → `--type-display-audacious` | 300                              | `--text-hero-leading` → 0.84 | `--text-hero-tracking` → −0.03em | `ss01`/`tnum`/`lnum`, tabular lining nums, `inline-block`, `nowrap` |
| `.text-display-hero`      | display (`:73`)       | `--type-display-hero`                            | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display-mega`      | display (`:83`)       | `--type-display-mega`                            | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display-5`         | display (`:93`)       | `--type-display-5`                               | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display-4`         | display (`:103`)      | `--type-display-4`                               | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display-3`         | display (`:113`)      | `--type-display-3`                               | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display-2`         | display (`:123`)      | `--type-display-2`                               | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-display`           | display (`:133`)      | `--type-display-1`                               | `--type-weight-display` (400)    | `--type-leading-display` (1.05) | `--type-tracking-display` (−0.015em) | `font-optical-sizing: auto`, `text-wrap: balance`        |
| `.text-title`             | text (`:146`)         | `--type-title`                                   | `--type-weight-title` (400)      | `--type-leading-heading` (1.2) | `--type-tracking-tight` (−0.025em) | `text-wrap: balance`                                     |
| `.text-heading`           | text (`:155`)         | `--type-heading`                                 | `--type-weight-heading` (400)    | `--type-leading-heading` (1.2) | —                                | `text-wrap: balance`                                     |
| `.text-subheading`        | text (`:163`)         | `--type-subheading`                              | 400                              | `--type-leading-body` (1.5) | —                                | `text-wrap: balance`                                     |
| `.text-prose`             | text (`:199`)         | `--type-prose`                                   | 400                              | `--type-leading-prose` (1.618) | —                             | `text-wrap: pretty`                                      |
| `.text-body`              | text (`:209`)         | `--type-body`                                    | 400                              | `--type-leading-body` (1.5) | —                                | `text-wrap: pretty`                                      |
| `.text-small`             | text (`:217`)         | `--type-small`                                   | 400                              | `--type-leading-small` (1.4) | —                               | —                                                        |
| `.text-caption`           | text (`:224`)         | `--type-caption`                                 | 400                              | `--type-leading-caption` (1.3) | —                             | —                                                        |
| `.text-micro`             | — (`:234`)            | `--type-micro`                                   | —                                | 1.25                       | —                                | —                                                        |
| `.text-mono-caption`      | mono (`utilities.css:44`) | `--type-caption`                             | —                                | —                          | `--type-tracking-caps` (0.1em)   | `text-transform: uppercase`                              |
| `.text-mono-small`        | mono (`utilities.css:51`) | `--type-small`                               | —                                | `--type-leading-small` (1.4) | —                              | —                                                        |
| `.section-label`          | mono (`utilities.css:129`) | `--type-caption`                            | —                                | —                          | `--type-tracking-caps` (0.1em)   | `@apply text-mono-caption`, `--muted-foreground` color   |

### Kinetic typography utilities

- ~~**`.text-breathe`**—`animation: weight-breathe 4s ease-in-out infinite` (wght 300 → 500 → 300)~~
- ~~**`.text-wonk-hover`**—rest `font-variation-settings: "WONK" 0, "SOFT" 100`; hover toggles to `"WONK" 1, "SOFT" 0`; transition 450 ms `--spring-smooth`~~

[2026-09-22 · O-23/O-32 R2 — `.text-breathe`, `.text-wonk-hover` and the `weight-breathe` keyframe: 0 hits in `src/` at HEAD.]

- ~~**`.scroll-weight-reveal`**—`animation: weight-reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 30%` (wght 100 → 400 + opacity 0.3 → 1)~~
- ~~**`.char-stagger > .char`**—per-char `fade-in` 300 ms `--spring-smooth backwards`; `animation-delay: calc(var(--char-index, 0) * 30ms)`~~
- ~~**`.text-glass-legible`**—halo text-shadow `0 0 12px color-mix(in srgb, var(--background) 50%, transparent), 0 0 4px color-mix(in srgb, var(--background) 30%, transparent)`~~

~~All kinetic utilities respect `prefers-reduced-motion`: transforms eliminated, opacity fades preserved at `--duration-instant`.~~

[2026-09-22 · O-23/O-32 R2 — `.scroll-weight-reveal`, `.char-stagger`, `.text-glass-legible` and the `weight-reveal` keyframe: 0 hits in `src/` at HEAD, so the section names no shipped kinetic utility and the reduced-motion sentence has no subject. `fade-in` is declared at `src/styles/animations.css:19`.]

---

## Buttons

`Button` is the sole command/action control. It renders a native `<button>` by
default, preserves native form submission and disabled behavior, and supports
Reka `as` / `asChild` composition without creating another styling authority.

### Semantic axes

| Prop | Values | Default | Meaning |
| --- | --- | --- | --- |
| `emphasis` | `primary \| secondary \| quiet \| text` | `secondary` | Visual priority only |
| `tone` | shared `Tone` (`neutral \| success \| warning \| info \| destructive`) | `neutral` | Command intent, independent of priority |
| `size` | `xs \| sm \| md \| lg` | `md` | Shared control-height rung |

**The target floor under that rung.** Three mechanisms carry WCAG-2.5.5's 44px,
and the `size` rung is only the first of them. (1) `--control-floor` is the clamp
seam inside the height cohort: `0px` at desktop, lifted to `--touch-target`
(`2.75rem`) under `pointer: coarse`, with every `--control-h-xs|sm|md|lg` written
as a `max()` against it — so a `--ui-scale` below 1 cannot drop a control under
the floor, whatever rung it names. (2) `[data-control-target]` is the attribute
opt-in: one shared rule in `styles/utilities/responsive.css` floors both axes of
any element wearing it under a coarse pointer, and Button wears it
unconditionally from 8.0.0. (3) `.control-bit` — the binary-control register
(checkbox · switch · radio) — makes the host itself the ≥44 seat, in flow, and
keeps the paint on the smaller `.control-bit__face` child, so the hit box and the
measured rect are one box and the paint stays small. A halo does not: an inert
`::before` catches nothing.

`iconOnly` selects square geometry but never supplies an accessible name;
callers provide `aria-label`. `loading` sets `aria-busy` and suppresses activation.
The native default `type="button"` prevents accidental form submission; explicit
`type="submit"` retains normal form semantics.

Primary and secondary neutral commands compose the shared glass material,
specular, focus-ring, and spring-press primitives. Quiet and text emphasis remove
the plate while retaining the same target floor and interaction contract. Tone
changes intent paint; it does not mint a second variant or surface axis.

---

## Badges

### `Badge` CVA component

Pill primitive for inline metadata, status chips, and count indicators. CVA root composes `focus-ring inline-flex items-center rounded-full border font-medium transition-colors`; the `variant` axis paints fill+border and the `size` axis governs typography + padding.

### Variants

| Variant       | Rest                                                     |
| ------------- | -------------------------------------------------------- |
| `default`     | Primary bg, primary-foreground text, transparent border  |
| `secondary`   | Secondary bg, secondary-foreground text                  |
| `destructive` | Destructive bg, destructive-foreground text              |
| `outline`     | Foreground text on transparent fill, border-from-context |

### Sizes (J.W6 size axis)

| Size | Typography            | Padding       | Use                                                                                               |
| ---- | --------------------- | ------------- | ------------------------------------------------------------------------------------------------- |
| `sm` | `text-xs leading-4`   | `px-2 py-0.5` | Sits inside `text-xs` rows or compact inline metadata                                             |
| `md` | `text-sm leading-5`   | `px-2.5 py-1` | **Default.** Aligns baseline-to-baseline with `text-sm` row text—canonical for table status cells |
| `lg` | `text-base leading-6` | `px-3 py-1.5` | Standalone callouts inside `text-base` body copy                                                  |

The `md` default matches the baseline of the most common surrounding context (table rows + card body—both `text-sm`). Consumers nesting a Badge inside an explicitly compact context (`text-xs` mono cells, dense filter rows) opt down to `size="sm"`.

### Section-tone recipe (table status cells)

Tables and tag-input chips frequently need a per-section tinted chip whose hue tracks `--section-color-N`. The ladder is exactly thirteen stops and carries no fallback, so **index with `i mod 13`**: there is no thirteenth stop—`text-section-13` generates no utility (the `--color-section-*` theme keys in `theme/bridges.css` stop at 12), and a hand-written `var(--section-color-13)` invalidates its whole declaration at computed-value time. A consumer walking sections in order wants the same ordinal hue law the Timeline uses—`(2 + 4i) mod 13`, `gcd(4, 13) = 1`, so all thirteen are visited before a repeat (stated at [Timeline Primitive § Paint](#paint), the ordinal hue law). The canonical recipe—composed by demo consumers (`stories/data/table.vue`, `stories/data/tags-input.vue`)—is the triplet:

```
bg-section-N/15 text-section-N border-section-N/30
```

paired with `<Badge variant="outline" size="md">`. The `outline` variant supplies the focus-ring/border substrate and yields foreground text; the section triplet then overrides fill, foreground, and border with the section-tinted hue. The recipe is intentionally **not** lifted into a `tone` axis on `badgeVariants`—the section-N family is a 13-rung tinted ladder, not a 4-state semantic tone (`success/warning/destructive/info`), and a CVA-side enumeration would be overfit to the current demo consumers (1 src consumer count). When a second consumer surfaces with semantic tone needs (success/warning/destructive/info), introduce a `tone` axis at that point.

- Color `var(--muted-foreground)`
- Hover: 85% bg lighten, 20% foreground border, 15% foreground color, `transform: scale(1.08)`
- Active: `transform: scale(0.95)`
- Focus-visible: `box-shadow: var(--focus-ring-shadow)`
- Disabled: 50% opacity, `cursor: not-allowed`
- `.is-active` / `[aria-pressed="true"]`: 10% foreground bg, 25% foreground border

---

## Dock

The dock is a first-class composable system. Three principles: a dock is a positioned container; buttons inside a dock are dock-specific components; layered content is orchestrated by `DockLayer` / `DockLayerGroup`.

### Dock subsystem—typed-context DI shape (O.W2; invariant 25)

`<GlassDock>` surfaces its state to descendants through one typed
provide: `DOCK_CONTEXT_KEY: InjectionKey<DockContext>`. The 6 prior
string-keyed provides (`glassDockContext`, `glassDockId`,
`dockKeepOpen`, `dockRelease`, `dockHeld`, `dockExpanded`) collapse
into this single context. `dockExpanded` is permanently retired
(no downstream consumers).

```ts
interface DockContext {
    id: string;
    orientation: ComputedRef<"horizontal" | "vertical">;
    layout: ComputedRef<"linear" | "grid">;
    keepOpen: () => void;
    release: () => void;
    held: ComputedRef<boolean>;
}
```

Two paired helpers expose the context:

- `useDockContext()`—strict. Throws when called outside a
  `<GlassDock>`. Use for primitives that MUST live inside a dock
  (e.g., a custom dock-internal control).
- `useOptionalDockContext()`—befitting silent default. Returns
  `DockContext | null`. Use for primitives that MAY render outside
  a dock (Slider, Popover, PopoverContent, SelectContent,
  DropdownMenuContent—every one of them composes the optional
  helper because each can render standalone).

This shape is implemented in
`src/components/dock/composables/dockContext.ts`. The optional-context variant
used by ToggleGroup lives at
`src/components/toggle-group/toggleGroupContext.ts`.

### Components

| Component             | Shape                                                                             | Hover                                     | Use                                               |
| --------------------- | --------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------- |
| `GlassDock`           | Pill container, height ≈ 55 px                                                    | —                                         | Outer dock surface                                |
| `DockIconButton`      | Fixed square `--size-icon-btn` (40 × 40 px); `compact` prop auto-sizes to content | Bg darken + `--scale-hover-dock` (1.1)    | Icon-only buttons inside a dock                   |
| `DockSelectTrigger`   | Variable width, text + chevron                                                    | Bg darken only (no scale—anchors popover) | `<Select>` triggers inside a dock                 |
| `DockDropdownTrigger` | Variable width, text + icon + chevron                                             | Bg darken + scale (1.1)                   | `<DropdownMenu>` triggers inside a dock           |
| `DockLayer`           | Grid cell, fades in/out by slot key                                               | —                                         | Layer-active switching                            |
| `DockLayerGroup`      | Grid wrapper, animates width across layers                                        | —                                         | Multi-layer dock (expanded / collapsed / compact) |

### Geometry

```css
--size-icon-btn: 2.5rem; /* 40 px */
--dock-h: calc(var(--size-icon-btn) + 0.75rem + 3px); /* ≈ 55 px */
--dock-margin: 0.5rem;
--dock-menubar-reserve: 4rem;
```

### Position prop

- `fixed`—viewport-anchored (`fixed bottom-[--dock-pos] left-1/2 -translate-x-1/2`)
- `inline`—flow-anchored (`margin: 0 auto`)
- `sticky`—scroll-container anchored (`position: sticky; top: 0`)

### Other props

- `always-expanded`—disable idle-collapse
- `collapse-delay`—auto-collapse timer (default 2000 ms)
- `start-collapsed`—initial state
- `fit-content`—adapt width to content vs stretch
- `wrap`—multi-line responsive dock (mobile rounded-rect, desktop pill)
- `orientation`—`horizontal` (default) or `vertical`
- `density`—`compact | comfortable | spacious`; controls padding, gaps, layer height, and inherited dock control sizing through root-overridable CSS variables
- `<template #collapsed>`—summary content shown when compacted

### HeaderRibbon command band

`HeaderRibbon` is the persistent corner command band on the public `/header-ribbon`
subpath. Its default `persistent` mode renders the `items` action row immediately. Explicit
`mode="collapsible"` requires `anchorLabel` and renders a component-owned native disclosure
button; the `anchor` slot is decorative and exposes only `{ pinned }` for its visual state.
`placement="left|right"` changes visual direction without changing DOM or action order.
Pointer and focus presence reveal collapsible actions, while click or touch activation pins
them. `Escape` unpins and returns focus to the owned anchor button.

The band composes the shared functional glass `Surface` and shared motion tokens. Its
semantic `data-placement`, `data-expanded`, and `data-pinned` attributes own styling;
reduced motion removes the reveal transition without changing state or focus behavior.

### Density variables

`comfortable` is the default and keeps the historical dimensions. The
`compact` and `spacious` classes set these variables, each with a
consumer-overridable density token fallback:

```css
--dock-padding-block
--dock-padding-inline
--dock-control-size
--dock-layer-height
--dock-layer-gap
--dock-trigger-padding-block
--dock-trigger-padding-inline
--dock-tab-padding-block
--dock-tab-padding-inline
```

Density overrides are named by tier, for example
`--dock-density-compact-control-size`,
`--dock-density-compact-padding-block`,
`--dock-density-spacious-layer-height`, and
`--dock-density-spacious-gap`.

### Utilities

- `.dock-separator`—1 px vertical divider, 50% dock-h tall, 15% foreground
- `.dock-spacer`—`flex: 1` for pushing items apart
- `.dock-label` (~~typography.css~~ `typography/semantic.css:188-197`
  `@utility`—AB.W1.T5)—canonical register for text labels INSIDE
  `.dock-tab-button` (Start, Next, Submit, Done, New Test, survey labels).
  ~~`font-family: var(--font-serif)` picks up the consumer's
  brand-uniform-sans preset; `font-size: var(--dock-label-size,
  var(--type-subheading))` composes the audacious-dock label-size knob
  (14–15px at narrow viewports, falls back to `--type-subheading` at
  desktop); `font-weight: 500` (medium rung—present but NOT bold).~~
  `font-family: var(--font-text)`; `font-size: var(--dock-label-size,
  calc(var(--dock-control-size, 2.5rem) * var(--dock-label-ratio)))`—an
  explicit `--dock-label-size` wins, else the control size ×
  `--dock-label-ratio` (0.5088, `tokens/sizing.css:276`); `font-weight:
  400`; `line-height: var(--type-leading-body)`; `letter-spacing:
  var(--type-tracking-normal)`. [2026-09-22 · O-23/O-32 R2 — the struck
  text named `--font-serif`, a `--type-subheading` fallback, weight 500
  and a brand-uniform-sans preset the package never read (0 hits in
  `src/` at HEAD).] Use
  this instead of `.text-heading` for dock control labels; `.text-heading`
  is the heading register and reads as literal bold inside a dock pill.
- `DarkModeToggle size="control"` follows `--control-size` and `--control-icon-padding`.
- `DarkModeToggle size="dock"` follows `--dock-control-size` and `--dock-icon-padding`; a toggle placed inside `.glass-dock` defaults to dock sizing unless an explicit `sm`, `lg`, or `control` size is supplied.

### Layer transitions

- `DockLayerGroup` owns the stacked layer grid with scoped `.dock-layer-stack` sizing.
- `DockLayer` owns active/leaving panes through `.dock-layer-item-host`.
- `useLayerTransition` performs the FLIP size animation for layer swaps.

### Orientation

`GlassDock` accepts `orientation?: "horizontal" | "vertical"` (default `"horizontal"`). Horizontal docks animate `width` on expand/collapse and lay children out in a row; vertical docks animate `height` and stack children in a column. The prop is threaded through `useDockTransition` as its `axis` ref—both `useDockTransition` and `useLayerTransition` are axis-aware, keying their FLIP logic off a computed `dim` (`"width" | "height"`) rather than a hardcoded dimension. Vertical consumers just set the prop; no other consumer changes are required.

### Multi-layer composition

Beyond the built-in two-layer grid (the default slot + the `collapsed` slot), richer docks compose `DockLayerGroup` with one or more `DockLayer` children. Each `DockLayer` registers itself with its parent via `provide`/`inject`; the group renders an optional Figma-style switcher rail from the registered descriptors (`showRail` + `railPosition`) and drives crossfade + size FLIP transitions between layers. Only the active layer is interactive—inactive layers receive `inert` and `pointer-events: none`.

```vue
<GlassDock orientation="vertical">
    <DockLayerGroup v-model:active="tab" orientation="vertical">
        <DockLayer id="assets" label="Assets" :icon="Package">…</DockLayer>
        <DockLayer id="layers" label="Layers" :icon="Layers">…</DockLayer>
        <DockLayer id="libs" label="Libraries" :icon="Library">…</DockLayer>
    </DockLayerGroup>
</GlassDock>
```

---

## Variant Taxonomy

Three orthogonal vocabularies. Never mix.

### Surface tier (glass)

Applied to floating surfaces. v0.8.0 retired the four-rung `variant="subtle | default | medium | elevated"` enum on `Card` in favour of a `tier` prop naming a single class on the five-rung canon `wash | quiet | resting | floating | overlay`. Adjacent surface-bearing primitives (`PopoverContent`, `DropdownMenuContent`, `HoverCardContent`, `DialogContent`, `SheetContent`, `TooltipContent`, `.floating-panel`) hard-code `glass-floating` directly because the popover family always wants the elevated rung; they don't need a `tier` prop.

```vue
<Card>...</Card>
<!-- default tier="resting" -->
<Card tier="floating">...</Card>
<!-- explicit elevated rung -->
<Card tier="resting" as="section">...</Card>
<!-- polymorphic root via reka-ui Primitive -->
<Card :shadow="false">...</Card>
<!-- nested: drop the surface shadow -->
<Card :grain="false">...</Card>
<!-- drop the ::after grain overlay -->
```

`<ScrollPane>` and `<CartoonCard>` are sibling primitives lifted from the retired `variant="pane"` and `variant="cartoon"` rungs. `<ScrollPane>` is `glass-wash` + `overflow:auto` + `scrollbar-hidden` + grain disabled (the grain overlay conflicts with overflow:auto repaint). `<CartoonCard>` resolves through `.glass-cartoon`.

### Semantic intent

Interactive components use the shared `Tone` vocabulary for intent; visual
priority stays on each component's explicit emphasis axis. For Button, see
`## Buttons` above.

### Structural variant (geometry)

`Card` no longer carries a structural `variant` enum (v0.8.0). Cards distinguish their structural register via the new `tier` prop (the surface ladder) plus the `<ScrollPane>` and `<CartoonCard>` sibling primitives (the structural lifts).

### `<CardHeader shrink>` — scroll-driven 3-lane choreography (AI.W1-α)

`<CardHeader>` carries an additive `shrink?: boolean` modifier. When `shrink` is true, the header binds to the `--card-scroll` named scroll-timeline and runs a 3-lane choreography as the host scrolls:

1. **Header padding shrink** (0..120px scroll range) — top/bottom padding collapses from `1rem`/`0.5rem` to `0.5rem`/`0.25rem`.
2. **Title font-size shrink** (0..120px) — `[data-slot="card-title"]` glyph scales from `var(--type-heading)` down to `var(--type-prose)`.
3. **Description grid-row collapse** (0..80px — the faster fade) — `[data-slot="card-description"]` collapses its `1fr` → `0fr` grid row while fading opacity → 0; the slot retires entirely past the 80px boundary.

The selectors hook on `[data-slot="card-title"]` + `[data-slot="card-description"]` so consumer `class=` overrides cannot suppress the choreography. The default `shrink=false` path is byte-identical to the pre-W1 thin static wrapper — the existing 5+ consumers see no change.

**Required ancestor**: the choreography reads the `--card-scroll` named timeline, which is emitted by the canonical `.card-scroll-host` utility. Apply `.card-scroll-host` to the scroll-overflow ancestor (typically the `<Card>` host's scroll wrapper). Without that ancestor the named timeline never emits and the choreography sits idle — silent no-op, no crash.

```vue
<Card
    tier="wash"
    :shadow="false"
    :grain="false"
    class="card-scroll-host overflow-y-auto"
>
  <CardHeader shrink class="sticky top-0 z-1 backdrop-blur-md">
    <CardTitle>Account</CardTitle>
    <CardDescription>Billing summary</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```

The sticky-position + backdrop-blur classes (and the `--card-header-bg` tint token) stay consumer-side — the SFC composes the choreography; the host card composes the surface.

**Named timeline + tokens**

| Symbol              | Type                  | Default                                            | Use                                                                                                  |
| ------------------- | --------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `--card-scroll`     | named scroll-timeline | (emitted by `.card-scroll-host`)                   | The timeline `<CardHeader shrink>` binds to. `block` axis.                                           |
| `--card-header-bg`  | color                 | `color-mix(in srgb, var(--card) 60%, transparent)` | Canonical sticky-header backdrop tint. Auto-dark via `--card`.                                       |
| `.card-scroll-host` | `@utility`            | (in `utilities.css`)                               | The scroll-overflow host that emits `--card-scroll` + isolates it via `contain: layout style paint`. |

**PRM contract**: the scoped CSS forces `animation-duration: 0.01ms` on all three lanes under `@media (prefers-reduced-motion: reduce)`. Reduced-motion users see the rest-state (full padding, full title size, full description visibility); the scroll-timeline degrades gracefully when the user has no scrolled offset — the explicit PRM bracket belt-and-braces the contract.

**Slider axes**: `variant="standard|spectrum"` and `size="sm|md|lg"` are typed
component props reflected through `data-variant` and `data-size`; the component's
colocated CSS owns their paint and geometry. All recipes share
`--glass-slider-track-background`, `--slider-track-height`, `--slider-thumb-bg`,
`--slider-thumb-size`, `--slider-thumb-border-color`, `--slider-range-bg`, and
`--slider-thumb-shadow`.

`--glass-slider-track-background` is the Slider's typed v8 track input (a valid
CSS `background` — color, `transparent`, gradient, or comma-layered
checkerboard); it inherits, so an ancestor may style a Slider population, and the
namespace keeps that inheritance inside the Glass Slider family. The spectrum
variant's consumer-supplied gradient rides this same property (falling back to
`--secondary`; the standard variant falls back to `--muted-medium`). Progress's
matching typed v8 input is `--glass-progress-track-color` (a valid CSS `<color>`
ONLY, falling back to `--progress-track-on-glass`), read at the determinate rail
background and every indeterminate `color-mix()` stop and never assigned locally
on `.progress-rail` (so an inherited ancestor override reaches the rail). Both
compose the ONE shared `.glass-track-well` groove register and the ONE shared
`.glass-value-marks`/`.glass-value-mark` checkpoint-dot register. The generic
`--track-bg` axis and the generic `.value-mark(s)` selectors do not exist.

| Variant         | Track                      | Thumb                               | Use                                                                                                 |
| --------------- | -------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| `standard`      | thick recessed capsule     | a disc the track's height, the fill's end | General numeric binding |
| `spectrum`      | consumer-supplied gradient | a ring the track's height                 | Color-ramp selection      |

| Size | Track height | Thumb diameter | Use               |
| ---- | ------------ | -------------- | ----------------- |
| `sm` | 12 px        | 12 px          | Density-tight UIs |
| `md` | 20 px        | 20 px          | Default           |
| `lg` | 28 px        | 28 px          | Hero / featured   |

Each rung reads two tokens from the token `:root`: `--slider-track-height-{sm,md,lg}`
(0.75 / 1.25 / 1.75rem) and `--slider-thumb-size-{sm,md,lg}` (0.5 / 1 / 1.5rem). The rung
sets `--slider-track-height` to its track token and `--slider-thumb-size` to its thumb
token. The track height is the band's one height: the track, the fill and the thumb
(the scrubber's disc and the spectrum's ring) are all that tall, with a radius of half
of it, so a thumb is resized by its track token. The thumb token sets only the
spectrum's taller track (1.5 times it). The
token `:root` is unlayered and beats every layered consumer `:root`, so override a rung
token on a wrapper or on the slider in any layer, or on an unlayered `:root`; a `:root`
override inside `@theme` or `@layer glass-overrides` loses. The table above is the
default paint.

**A Slider with stops** (`stops`, off by default) draws each value it can rest on. Its band is
the rung's plus `--slider-expand-outset`, so 20, 28 and 36 px, and its length is
`band + (stops − 1) × pitch`, where the pitch is half the band plus a dot of 4, 6 or 8 px: 14, 20
and 26 px. A mark in the seat makes the pitch 22, 30 and 38 px, and words make it 72, or
what the widest pair needs to stand 12 px clear; `--slider-stop-pitch` sets another. Words that
would come within 8 px, in a narrow row or at a set pitch, are left out: every second is kept, or every
third, and so on, with the last always. Closer than half the band plus half a dot, where a dot
would touch the fill's cap, no dot is drawn. A dot is `--foreground` ahead of the value and
`--background` at 64% on the fill, 3:1 or more in both themes; a site with a pale fill sets
`--slider-stop-passed`.

### Slider keep-dock-open contract

A `<Slider>` inside a `<GlassDock>` always holds its dock; it has no prop to turn that off. The contract is pointer-anchored:

1. **Acquire**—a press of the main mouse button on the slider takes both of its tokens at the press: a keep-open token, which suspends the dock's idle collapse, and the hand's token (`keepOpen("grasp")`, `useDockHold`). A touch or pen press takes the keep-open token alone at the press, and the hand's token only when the slide starts, about 10 px along the track; a press that turns out to be a swipe or a tap never takes it. Two fingers resting on the slider keep the dock open until the last of them lifts, and take no hand's token.
2. **Release**—the release or cancel of the pointer that took the token, heard at window scope, so the gesture survives the pointer leaving the dock. Another finger's lift does not end it. A context menu that opens from the press ends it, unless the page cancels the menu.
3. **Visual binding**—`data-held` on the slider's root is this slider's own hand, never the dock's posture count. While it is set, the fill and the thumb take the held wash (§L3); the thumb's own background stays as set.
4. **Substrate response**—`.glass-dock[data-held]` in `src/components/dock/styles/morph.css` tier-shades the dock background up while any descendant holds the hand's token.

The cross-substrate proof story WAS `demo/stories/compositions/dock-with-slider.vue` (K W7)—three cells exercising the contract: standard slider (Volume), `glass-pill` variant (Brightness), and a multi-slider mixer demonstrating multi-token reference-counting. That story has since been deleted; the contract below is the record.

**Slider-only contract—Option B per K W7 decision**: `<NumberField>` is NOT a consumer of `keepDockOpen`. NumberField interactions are keyboard- and discrete-button (chevron tap)—they have no continuous-interaction window for which keep-open matters. The K plan originally floated an Option A where NumberField also acquired the token; W7 picked Option B (Slider-only) on the rationale that the contract's load-bearing semantics are pointer-drag + thumb-halo intensification—neither of which applies to NumberField. The contract is documented as Slider-only; future consumers must demonstrate a pointer-anchored continuous-interaction model before joining.

### Theming discipline

When a consumer needs to override component internals, the first resort is a documented CSS custom property. `:deep()` is a last resort—it indicates a missing token or slot-class prop.

Slot-class props (e.g., `ScrollPaneHeader` → `title-class`, `description-class`) expose internal elements for controlled styling.

### Custom-property cascade pattern (AC.W6d)

The canonical mechanism for letting a consumer retint or reshape a primitive's internals without `:deep()` is a **declarative custom-property cascade**: the primitive declares a token at the surface it owns (with a default value), and the consumer overrides that token at any ancestor in the cascade. Vue's scoped-CSS isolation is irrelevant to custom properties—they walk the DOM tree freely.

**Three-rung anatomy:**

1. **Primitive owns the consumption point**: the primitive's internal CSS reads `var(--token-name, <default>)`. The default keeps the primitive useful out of the box.
2. **Primitive surfaces the token in DESIGN.md**: a token row in the component's section, with the property name, accepted value type, and default. This is the contract.
3. **Consumer overrides via inline style OR a wrapper class**: `<Primitive :style="{ '--token-name': '...' }">` or `.consumer-wrap { --token-name: ...; }`. Either form reaches every descendant via the cascade.

**Worked example—Metric ledger geometry.** `MetricStack` owns the shared responsive grid and each `MetricRow` reads it through subgrid. Product-specific phase tint and animation stay outside the static metric family, so no internal selector or compatibility token is required.

**Worked example—Timeline groove thickness.** `<Timeline>` reads `var(--timeline-track-h)` on its `.tl__track` selector. The consumer sets the variable on the wrapping context (`.timeline-wrap { --timeline-track-h: 0; }` collapses the groove to a bare marker strip) and the cascade flows into the primitive's internal selectors — no `:deep()` reach, and one knob rather than a private dialect of fourteen. [2026-08-07 · BK #46] ~~the `--timeline-continuous-fill-opacity` example~~ struck with its variant.

**When the cascade pattern fails (and `:deep` is genuinely warranted):**

- The primitive doesn't yet declare the cascading token. **Fix the primitive**—add the token + DESIGN.md row + a CHANGELOG entry; the consumer's `:deep` is a symptom, not a solution.
- The property must address a structural slot (e.g., a specific child's `grid-template-rows`). **Add a slot-class prop** (per the `ScrollPaneHeader` precedent)—that's the cascade analogue for class-based overrides.
- The override needs to traverse a portal boundary (e.g., reka-ui's `HoverCardPortal`). **Use a non-scoped `<style>` block** in the primitive's SFC that targets the portaled class (the `.dropdown-menu__content` precedent). [2026-08-07 · BK #46] ~~the `.timeline-popover` precedent~~ — struck: the timeline's portal surface is gone, and with it the family's only cross-component DAG edge.

The acceptance bar for adding a new custom-property cascade is two-fold: (a) the override is single-property (a token, not a structural rewrite), and (b) the primitive has at least one consumer demonstrating the override path. Product-only state does not qualify merely because a former consumer exposed it.

---

## Timeline Primitive

`<Timeline>` is ONE normalized reporting axis: N ordered spans on the unit interval, each with a
lifecycle state, a fill fraction and an ordinal jewel hue, whose end boundaries are addressable
marks. It is `role="progressbar"` and **never** `role="slider"` — a timeline REPORTS. The
commanding playhead-with-ticks surface is `<Slider :marks>`, which already exists; stacking a
scrubber on this axis would mint a second coordinate system for one job.

[2026-08-07 · BK #46 GF-TIMELINE] ~~The three-variant taxonomy (`scrubber` · `segmented` ·
`continuous`), the `GlassTimeline` dispatcher, the `#popoverContent` slot, the stitched rail
gradient, the `weight` distributor, the `TimelineSegmentGradient` pair and the fourteen
`--timeline-*` tokens~~ — **STRUCK, all of it.** Five SFCs and 2,270 lines wore five costumes for
one job. What replaced them is below; the library-wide doc-truth sweep is #61 W-DOC-TRUTH's.

```vue
<Timeline :segments="phases" current="build" @select="onSelect">
    <template #detail="{ segment, source }">…</template>
</Timeline>
```

### `TimelineSegment` data shape

```ts
interface TimelineSegment {
    key: string;      // stable id; emitted on select/hover
    label: string;    // display name; read into the mark's accessible name
    state?: TimelineSegmentState;  // "pending" (default) | "active" | "completed"
    at?: number;      // the span's END boundary, 0..1, CUMULATIVE
    progress?: number;// within-span 0..1; omitted on `active` means INDETERMINATE
    accent?: string;  // overrides the ordinal hue
    value?: unknown;  // opaque payload, returned via select/hover and #detail
}
```

### The partition

- `at` is an **end** boundary, cumulative, and is **clamped monotone non-decreasing — never
  sorted**. Keys, labels and states travel with `at`, so a sort turns one typo into a silently
  reordered narrative; the clamp preserves author order and renders the violation visible (a
  zero-width span with its mark stacked on its neighbour's).
- An omitted `at` takes an equal share of the axis its pinned neighbours leave. All-omitted is
  the plain equal split.
- A trailing remainder (`Σwidth < 1`) is an **open axis**: the groove paints it, no span owns
  it, no mark sits on it. The aggregate normalizes over the OWNED axis, so a process scoped to
  94% of the bar still reports 100% when all of ITS phases complete.
- Zero-width and coincident spans are legal.

### The indeterminate state

`{ state: "active" }` with `progress` omitted is a phase underway with unknown progress. It
paints **no fill and no cap**; the specular flow in its span is the state's SOLE carrier. That
is what makes the flow the library's one lawful idle loop rather than decoration: kill it and
the span becomes pixel-identical to `pending`. Fabricating a `0.5` (or a `0`) in its place
paints a running phase as something it is not.

### One number, three doors

`defineExpose({ value })` (a `ComputedRef<number>`), the `#detail` scope's `value`, and
`--timeline-value` on the root all carry the same span-weighted aggregate. Three, because each
reaches a reader the others cannot: a slot prop is unreachable from a consumer's script, and a
CSS variable is reachable only by polling `getComputedStyle`.

### `#detail` slot

Scope: `{ segment, source, current, hovered, value, progress }`, where `segment` is the
effective span (`hovered ?? current`) and `source` is `"hovered" | "current" | "idle"`. The
primitive owns the resolution and the entry choreography — the detail is carried ALONG the axis
(a signed one-rung nudge on the same spring the fill rides), not cross-faded, so no consumer
`<Transition>` recipe is load-bearing any more.

### Paint

- The groove COMPOSES `.glass-track-well` (the register's third consumer) and authors its own
  `background` at **host − 4% L**, which is that register's own written invitation. Plus one
  top-only inset ink edge at the `--ink-edge` rung.
- **ZERO `backdrop-filter`** is authored in the directory — not as a value, not as a reset.
- **The ordinal hue law**: span *i* without an `accent` takes
  `--section-color-((2 + 4i) mod 13)`. `gcd(4, 13) = 1`, so all thirteen stops are visited
  before a repeat. The two integers are `geometry.ts` constants, never tokens (BK #68 L-4).
- Each `.tl__span` is its own **clip box** — `.glass-track-well` clips the track's ends only,
  and without the span clip the fill translates straight into its neighbours.

### Motion

Everything that travels rides `springPreset("dock")`, read by name. Three expressions share ONE
cap — the existing `--scale-hover` token, read from the live cascade per frame: the meniscus
stretch, the mark swell as the front crosses a milestone, and the mark hover scale. No motion
scalar is minted. The one idle loop is the specular flow, hosted on the track (a non-interactive
reporting substrate); the marks are interactive members and carry **zero** loops.

### Tokens (`§16 TIMELINE`)

| Token                 | Default              | Use                                                      |
| --------------------- | -------------------- | -------------------------------------------------------- |
| `--timeline-track-h`  | `var(--space-body)`  | Groove thickness. 12px fine, 8px at ≤768px off the rank series. `0` gives a bare marker strip; the marks are decoupled and survive it. |

### A11y contract

- `role="group"` on the root (named by a fallthrough `aria-label`), `role="progressbar"` on the
  track with `aria-valuemin/max/now` plus **`aria-valuetext`** — which is where the
  indeterminate state surfaces as prose, because it has no number.
- The marks are a **sibling** `<ul role="list">`, not descendants of the progressbar: the axe
  `nested-interactive` closure holds by construction rather than by rule.
- One **roving tab stop** over the marks (←/→ walk, Home/End jump, Enter/Space select via the
  native button). Seven focusables became one.
- Each mark is a `<button data-control-target>` whose hit box inflates and whose painted disc
  does not — 24px at fine (WCAG 2.5.8), 44px on a coarse pointer (2.5.5) from the one shared
  rule.
- Coarse density is a stated **contract, not machinery**: the 44px guarantee holds for marks
  ≥44px apart; denser, DOM order resolves pointer hits and the keyboard path stays complete.

---

## Configurator

The configurator family is the canonical chrome for live token / preset editing in storybook + consumer admin surfaces. Four primitives compose:

- `<Configurator>`—outer shell (FAB + sheet + persistence).
- `<ConfiguratorLayer>`—labelled group of related rows (typography, glass tier, density, etc.).
- `<ConfiguratorRow>`—single labelled control (slider, select, color, switch).
- `useConfiguratorState`—reactive preset state (active key, draft buffer, commit / reset / cycle, persistence).

The family reaches the ≥ 2-consumer bar via:

1. `demo/stories/primitives/configurator.vue` (V-tranche fb38034—primitive-side story consuming `<ConfiguratorRow>` + `useConfiguratorState`). RETIRED; the surviving primitive-side story is `demo/stories/containers/configurator.vue`.
2. `demo/stories/aurora.vue` (L.W7 Lane B—`cloneMode: "per-preset"` consumer; absorbed the retired `useAuroraStudio` parallel chrome). RETIRED at that path.

(A third consumer, `demo/stories/motion/metaballs.vue`, retired at AL.W4 alongside the MetaballCanvas publisher per G-W3-3 §6.)

**Clone modes**. `useConfiguratorState<T>` ships two clone-mode strategies via the `cloneMode` option:

- `"commit-on-write"` (default)—single live `config` reactive object. `selectPreset(key)` overwrites `config` with that preset's baseline; edits do NOT persist across preset switches.
- `"per-preset"`—each preset slot holds an independent live clone. `selectPreset(key)` snapshots the current `config` into the outgoing slot, then loads the incoming slot's clone into `config`. Edits persist per slot across switches. Matches aurora's shape (slider edits survive a preset round-trip).

`defaultClone` calls `toRaw(value)` before `structuredClone` so Vue reactive proxies snapshot cleanly; JSON-clone is the fallback for shapes `structuredClone` rejects. Consumers can override via `options.clone`.

**Configurator P0 absorb (K W7)**: `useConfiguratorState.ts:85-87` previously declared `let activeKey: string | undefined`—non-reactive—so `studio.activePreset` returned a stale computed value and templates binding it never updated when `selectPreset` mutated the local. K W7 replaced the plain `let` with `const activeKey = ref<string | undefined>(...)`; `selectPreset` / `resetCurrent` / `cyclePreset` mutate `activeKey.value`. The "Maximum recursive updates exceeded" runtime error on `/motion/metaballs` (Lighthouse P0-1) is gone. A bidirectional `colorDraft ↔ cfg.colors` watch-write loop in `metaballs.vue` was eliminated by Strategy 1 (KISS—drop `colorDraft` entirely; iterate `cfg.colors` directly via `studio.config`).

**Aurora chrome Option-A unification (L W7 Lane B—Rε §A.8)**: the prior `useAuroraStudio` + per-preset clone map collapsed into a `cloneMode: "per-preset"` consumer of the canonical `useConfiguratorState<AuroraConfig>`. Closes K cross-tranche-debt item; retires the Option-B-with-rationale note. Aurora was then the second consumer of the canonical state primitive (third overall counting the since-deleted `primitives/configurator.vue`). F-ε-3 (`/motion/metaballs` recursion warning surfaced under L W6 Lighthouse) probed clean post-unification under the 2-preset-swap + 4-color-mutation reproduction pattern—see `docs/tranches/L/audit/W7-B-aurora-option-a-unification-proof.md`.

---

## Overlays

| Type           | Components                            | Tier     | Transition                             | Z-index              |
| -------------- | ------------------------------------- | -------- | -------------------------------------- | -------------------- |
| Dialog         | `Dialog`, `DialogContent`             | elevated | `dialog-scale`                         | `--z-modal` (80)     |
| Popover        | `Popover`, `PopoverContent`           | elevated | `.popover-animate .slide-in-from-side` | `--z-popover` (70)   |
| Dropdown       | `DropdownMenu`, `DropdownMenuContent` | elevated | `.popover-animate .slide-in-from-side` | `--z-popover` (70)   |
| Sheet          | `Sheet`, `SheetContent`               | —        | slide from side                        | `--z-modal` (80)     |
| Hover card     | `HoverCard`, `HoverCardContent`       | —        | `fade-slide`                           | `--z-hovercard` (60) |
| Tooltip        | `Tooltip` + `TooltipProvider`         | —        | fade                                   | `--z-tooltip` (60)   |
| Floating panel | `.floating-panel`                     | medium   | `floating-panel-in`                    | `--z-overlay` (50)   |

`--popover-offset` (6 px) governs anchor-to-content spacing. `--popover-viewport-pad` (8 px) keeps popovers from viewport edges.

---

## Motion

### Vue Transition classes

Reusable sets in `transitions.css`. Each defines enter/leave-active + enter-from/leave-to.

| Name           | Effect                               | Enter                    | Leave                    | Use                          |
| -------------- | ------------------------------------ | ------------------------ | ------------------------ | ---------------------------- |
| `fade`         | Opacity                              | 200 ms `--ease-standard` | 200 ms `--ease-standard` | Simple show/hide             |
| `fade-slide`   | Opacity + translateY                 | 300 ms `--ease-out`      | 200 ms `--ease-in`       | Dropdown items, list entries |
| `expand-fade`  | Opacity + max-height                 | 300 ms `--spring-smooth` | 300 ms `--ease-in`       | Collapsible sections         |
| `dialog-scale` | Opacity + scale + translateY         | 450 ms `--spring-bouncy` | 300 ms `--ease-standard` | Modal entrance               |
| `pop`          | Scale + opacity                      | 200 ms `--spring-bouncy` | 200 ms `--ease-out`      | Badge / toast entrance       |
| `dropdown`     | Opacity + translateY + scale         | 300 ms `--spring-snappy` | 100 ms opacity-only      | Dropdown menus               |
| `tab-fade`     | Opacity                              | 200 ms `--ease-standard` | 200 ms `--ease-standard` | Tab content swap             |
| `pane-swap`    | Opacity + translateX (mode="out-in") | 300 ms `--spring-smooth` | 300 ms `--ease-out`      | Pane content swap            |
| `metric-swap`  | Opacity + translateY                 | 300 ms `--spring-smooth` | 200 ms `--ease-standard` | Metric value crossfade       |
| `pane-slide`   | Opacity + max-height                 | 550 ms `--spring-gentle` | 550 ms `--ease-out`      | Collapsible panes            |
| `pane-left`    | translateX(−110%) + rotate(−2°)      | 450 ms `--spring-snappy` | 300 ms `--ease-out`      | Left pane nav                |
| `pane-right`   | translateX(110%) + rotate(2°)        | 450 ms `--spring-snappy` | 300 ms `--ease-out`      | Right pane nav               |

All transitions respect `prefers-reduced-motion`: fades preserved at 150 ms, transforms eliminated.

### Keyframe entrance animations

- `floating-panel-in`—opacity 0 → 1, blur 4px → 0, scale 0.96 → 1
- `dialog-in`—opacity + scale(0.95) + translateY(8 px)
- `scale-in`—opacity + scale(0.95)
- `fade-in`—opacity + translateY(6 px)
- `slide-up`—opacity + translateY(16 px)
- `dock-in`—opacity + translateY(14 px) + scale(0.96); opt-in via `.dock-in` utility on a dock wrapper (panel duration, `--spring-snappy`)

### Kinetic typography keyframes

- ~~`weight-breathe`—font-variation-settings wght 300 → 500 → 300 over 4 s (ease-in-out)~~
- ~~`weight-reveal`—wght 100 → 400, opacity 0.3 → 1 (scroll-timeline driven)~~
- [2026-09-22 · O-23/O-32 R2 — `weight-breathe` and `weight-reveal`: 0 hits in `src/` at HEAD.]
- `gold-shimmer-slide`—`background-position: 200% → -200%` over 6 s linear

`animations.css` owns shimmer keyframes only. Text shimmer utility
classes, including `.gold-shimmer`, live in `utilities.css`.

### Utility animations

- `rainbow-hue`—hue-rotate 0 → 360°
- `shimmer-sweep`—background-position sweep
- `shake`—translateX ±4 px over 0.5 s

---

## Composables

Library-tier composables decompose into three rough registers. The first exposes platform primitives behind a Vue-shaped seam (timers, intersection, resize, dark mode). Motion composables own Vue lifecycle and interaction composition while engine primitives remain directly owned by `@mkbabb/keyframes.js`. The third register wraps cross-cutting orchestration patterns that consumers were rolling by hand.

| Composable                                 | Register           | Purpose                                                                                                                                                                                                                                  |
| ------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useGlobalDark`                            | platform           | Single shared dark-mode ref + toggle.                                                                                                                                                                                                    |
| `useInterval` / `useTimer`                 | platform           | Lifecycle-clean `setInterval` / `setTimeout` wrappers.                                                                                                                                                                                   |
| `useResizeObserver`                        | platform           | ResizeObserver behind `onScopeDispose`.                                                                                                                                                                                                  |
| `useTouchGate`                             | platform           | Pointer-event coalescing for touch + mouse.                                                                                                                                                                                              |
| `useKeyboardShortcuts`                     | platform           | Scoped keybinding registration.                                                                                                                                                                                                          |
| `useTokenColor`                            | platform           | Reactive read of a CSS custom property; re-resolves on dark-mode transitions. Replaces ad-hoc `getComputedStyle(html).getPropertyValue("--xxx")` reads in canvas + Aurora consumers.                                                     |
| `useStagger`                               | orchestration      | Fixed-count timed reveal cascade—`revealed.value[i]` flips true at `initialDelayMs + i * delayMs`. Distinct from `useStaggerReveal`: that one gates on IntersectionObserver thresholds; this one fires on a pure timer. The two compose. |
| `useStaggerReveal`                         | orchestration      | IntersectionObserver-gated entrance choreography for grids and lists.                                                                                                                                                                    |
| `useAnimatedNumber`                        | motion (`/motion`) | Hysteresis-smoothed live numeric tracking via keyframes.js `SmoothProgress`.                                                                                                                                                             |
| `useAnimatedNumberMap`                     | motion (`/motion`) | N-up `useAnimatedNumber` fan-out behind a `Record<K, ComputedRef<number \| null>>`. Replaces hand-rolled per-key smoother arrays where consumers can't run the composable inside a `v-for`.                                              |
| `useLiquidPress`                           | motion (`/motion`) | Complete pointer/keyboard press lifecycle with one interruptible spring drive.                                                                                                                                                           |
| `useElementMorph`                          | motion (`/motion`) | Shared compositor-only geometry writer over keyframes.js managed playback.                                                                                                                                                               |
| `useRAFLoop`                               | orchestration (`/motion-core`) | Lifecycle-safe rAF loop with start/stop/dispose + per-frame timing.                                                                                                                                                             |
| `useScrollProgress`                        | orchestration (`/motion-core`) | Scroll-position-driven progress ref.                                                                                                                                                                                           |
| `useIntersectionPause`                     | orchestration (`/motion-core`) | Pause/resume long-running animation when target is offscreen.                                                                                                                                                                  |
| `useScrollLatch` / `vLatch`                | orchestration (`/motion-core`) | Two-way scroll reveal: a unit is in or out, flipped by two shared observers a root.                                                                                                                                            |
| `useGlassRenderer`                         | glass              | Glass-surface renderer wiring (filter, mask, backdrop).                                                                                                                                                                                  |
| `useSidebarFollow` / `useTreeIndex` / etc. | sidebar            | Sidebar layout + active-section tracking.                                                                                                                                                                                                |
| `useInfiniteScroll`                        | data               | Infinite scroll engine wired to a backing source.                                                                                                                                                                                        |
| `useSortable`                              | data               | SortableJS wrapper preserving Vue reactivity.                                                                                                                                                                                            |

### When to add a new composable

Reach for a new composable when:

1. The pattern duplicates across two or more consumers (the "lifts on first duplication" rule).
2. The consumer wraps a library primitive in a hand-rolled scheduler / fan-out / lifecycle loop. That's a library gap; fix it upstream.
3. The platform API needs an `onScopeDispose` cleanup pair to be safe inside Vue components.

The composables registry is consumed via the root `@mkbabb/glass-ui` barrel for cross-domain primitives, or via path-specific entries (e.g. `@mkbabb/glass-ui/sidebar`) for domain-bounded composables.

**Heavy-peer-bearing subpaths (canon).** Three composable families are
carved off the root barrel into flat subpaths so consumers opt into the
heavy peers explicitly and bundlers shake them when unused:

| Subpath                                                        | Heavy peer             | Symbols                                                                                                                                                                                                                                                                                                                            | Closure ref                                     |
| -------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `@mkbabb/glass-ui/forms` + `/dark` + `/keyboard` + `/carousel` | `@vueuse/core`         | `Input`, `Textarea`, `Combobox*`, `useGlobalDark`, `useKeyboardShortcuts`, `registerShortcut`, `formatCombo`, `useCarousel`, `Carousel*`                                                                                                                                                                                           | L.W1 Lane C (vueuse SCC trap closure, v1.0)     |
| `@mkbabb/glass-ui/motion`                                      | `@mkbabb/keyframes.js` | Glass-owned Vue motion bindings including `useSpring`, `useLiquidPress`, `useElementMorph`, `useAnimatedNumber`, and `SPRING_PRESETS`; engine classes are imported directly from keyframes.js | BI.W-P023/P027/P028 |

Acceptance bar for adding a new heavy-peer subpath: (a) the peer's
transitive footprint is ≥ ~30 KB gz in the consumer's entry chunk, AND
(b) at least one cross-repo consumer reaches glass-ui without touching
the peer (so the carve genuinely shakes bytes off that consumer). The
canon is small on purpose — `forms`/`dark`/`keyboard`/`carousel`/`motion`
are the only carve-outs to date; every other public composable rides the
root barrel.

Engine-free motion orchestration (`useStagger`, `useStaggerReveal`,
`useScrollProgress`, `useRAFLoop`, `useIntersectionPause`) lives on
`/motion-core`. Engine classes and easing functions are not mirrored by Glass;
consumers import them from keyframes.js and value.js respectively.

---

## Module-scope process-singleton registries (canonical pattern)

A small number of library-owned subsystems coordinate cross-instance
state through module-scope registries:

- `gateRegistry` (touch-gate)
- `instances` (sortable lists)
- `activeTimers` (typewriter ambient animations)
- `toasts` (useToast queue + `toastTimeouts` Map)

Plus two vueuse-wrapped registries on the `/dark` and `/keyboard`
subpaths (`useGlobalDark`, `useShortcutRegistry`)—these use vueuse's
`createGlobalState` primitive rather than raw module-state, and are
SCC-carved into their own subpaths per L.W1 Lane C.

These assume ONE library copy per JS process—the common case for a
peer-dep'd library where the bundler dedupes the package. Multi-library-
copy environments (rare; e.g., a consumer that bundles two different
glass-ui versions into one page) would observe state divergence between
the copies. Per Rδ verification: no DI-able alternative is cleaner; the
process-singleton pattern is canonical for these substrates.

DataTable requires a stable, unique row identity from `getRowId` or `rowKey`.
It never invents index or object-identity fallbacks, so sorting, selection,
responsive projection, and caller-windowed rendering share one key.
Callers retain query, filtering, sorting, pagination, and virtual-window state.
The component renders only the supplied rows and exposes absolute row indices,
row attributes, element refs, and one controlled mounted tab stop.

The `useToast` subsystem additionally preserves shadcn-vue parity, so
consumers migrating from shadcn-vue retain a drop-in compatible API.
See `docs/tranches/O/audit/W4-Lane-C-useToast-decision.md` for the
disposition rationale.

---

## Layout & Sizing Tokens

### Icons

```
--icon-xs: 0.75rem   (12 px)
--icon-sm: 0.875rem  (14 px)
--icon-md: 1rem      (16 px)
--icon-lg: 1.25rem   (20 px)
--icon-xl: 1.5rem    (24 px)
```

Utility classes `.icon-xs`..`.icon-xl` set width + height.

### Input & form constraints

`Input` and `Textarea` render one native control each and share the colocated
`field-control` material, `sm | md | lg` size axis, and semantic
`default | invalid | readonly | disabled` state attribute. Native form,
autocomplete, input-mode, wrapping, constraint-validation, and keyboard behavior
remain on the underlying element rather than a wrapper.

`Textarea` adds only multiline concerns. Its `resize` axis is
`vertical | horizontal | both | none | content`; `content` uses bounded native
`field-sizing`, while every fixed or non-resizable mode remains scrollable.

```
--mask-fade-width:     1rem    (16 px)
--max-width-input:     24rem   (384 px)
--input-min-width-sm:  5rem    (80 px)
--min-width-input-sm:  var(--input-min-width-sm)
```

### Instrument sleeve spacing

`InstrumentChassis` privately owns the stage/inspector rhythm and action padding.
Consumers control only housing state, tone, proportion, explicit boundaries, and
optional stage/inspector reserves; the sleeve never derives geometry from a viewport,
dock, child count, or internal metric layout.

### Chart dimensions (consumer-facing tokens)

```
--chart-height-compact: 15rem   (240 px)
--chart-height-default: 22.5rem (360 px)
--chart-height-large:   25rem   (400 px)
--chart-margin:         1.25rem (20 px)
```

Tailwind exposure: `h-chart-compact`, `h-chart-default`, `h-chart-large`; `min-w-input-sm`; `m-chart-margin`, `mx-chart-margin`, `my-chart-margin`, and related spacing utilities backed by `--spacing-chart-margin`.

### Divider colors (for charts, overlays, echarts)

```
--color-divider-subtle: rgba(128, 128, 128, 0.05)
--color-divider-medium: rgba(128, 128, 128, 0.4)
--color-divider-strong: rgba(128, 128, 128, 0.7)
```

Also exposed as literal constants via `@mkbabb/glass-ui/tokens` for Canvas 2D / echarts consumers that can't resolve CSS variables.

### Lift offsets (hover-lift utilities)

```
--lift-sm: -1px
--lift-md: -2px
--lift-lg: -4px
```

### Stacking overlaps (StackedIcons)

```
--stack-overlap-sm: 0.375rem (6 px)
--stack-overlap-md: 0.5rem   (8 px)
--stack-overlap-lg: 0.625rem (10 px)
```

### Border opacity scale

```
--border-opacity-light:  0.15
--border-opacity-medium: 0.25
--border-opacity-strong: 0.60
```

### Animation offsets

```
--animation-slide-sm: 3px
--animation-slide-md: 6px
--animation-slide-lg: 8px
```

### Paper textures

```
--paper-grain-tooth:   <warm raster stack>
--paper-grain-relief:  none | <optional fine relief>
--paper-grain-tile:    140px
--paper-grain-opacity: <route-owned strength>
```

The shared recipe uses `multiply` in light mode and `screen` in dark mode. Reduced
transparency removes the decorative tooth; print omits it because the physical sheet
already supplies the paper stratum.

---

## Texture system

The canonical paper substrate is two composable utilities plus one semantic mount.
Routes own the paper variables; components consume the inherited recipe without
manufacturing local material variants.

### Substrate

- `<PaperBackdrop>` mounts one decorative `<div class="paper-underpaint" aria-hidden="true">`.
  Its public props contain only `class`; it owns no opacity, frequency, or texture branch.
- `paper-underpaint` is the fixed content-field recipe.
- `paper-grain-overlay` applies the same tooth to an individual surface through one
  non-interactive pseudo-element.

### Custom-property cascade pattern

The owning route adjusts the shared recipe through inherited variables:

```css
:root {
    --paper-grain-opacity: 0.12;
}
```

Import the component and its sole prop type from the owning subpath:

```ts
import {
    PaperBackdrop,
    type PaperBackdropProps,
} from "@mkbabb/glass-ui/paper-backdrop";
```

---

## Default Color Palette

Consumer-overridable tokens, light arm then dark arm. The token files declare both arms
as `light-dark()` (`tokens/light-dark.css`) with a per-mode `.dark` floor
(`tokens/color-radius.css`, `tokens/dark-arm.css`). [2026-09-22 · O-32 §2.2 — this block
printed stock shadcn values that were never the package's (the page and the card both as
`hsl(0 0% 100%)`, a slate ink, and `--ring`, renamed `--focus-ring-color` at 5.0.0). It
carries the shipped values now.]

```
                       light                          dark
--background:          var(--neutral-0)               (same)
                       = hsl(40 30% 98%)              = hsl(24 9% 4%)
--foreground:          hsl(24 10% 10%)                hsl(30 14% 90%)
--card:                hsl(30 85% 96%)                hsl(26 22% 17%)
--card-foreground:     var(--foreground)              (same)
--primary:             hsl(24 10% 10%)                oklch(0.739 0.134 318.1)
--primary-foreground:  var(--neutral-0)               hsl(24 10% 10%)
--secondary:           var(--neutral-2)               (same)
--accent:              var(--neutral-3)               (same)
--muted:               var(--neutral-1)               (same)
--muted-foreground:    var(--neutral-5)               (same)
                       = hsl(30 22% 40%)              = hsl(34 14% 62%)
--destructive:         oklch(0.48 0.19 27.5)          oklch(0.702 0.184 27.5)
--border, --input:     var(--neutral-4)               (same)
--focus-ring-color:    hsl(24 10% 10%)                hsl(48 10% 70%)
```

`--card` and `--background` sit at nearly one lightness on purpose: the plate is split
from the page by warmth, not by lightness, and a plate is set off by its edge rung and
its cast shadow, never by its fill. Where you paint `--card` as a bare fill, draw the
boundary yourself, once, the way `Card` does: 1px `oklch(from var(--foreground) l c h /
var(--ink-seam))` for a flush cell, `--ink-edge` for a raised one or a tight gap.

**One ink.** Every boundary and rule is `--foreground` at one of three alphas
(`--ink-seam` 0.08, `--ink-edge` 0.16, `--ink-perimeter` 0.48), composed by the reader:
`color-mix(in oklab, var(--foreground) calc(var(--ink-perimeter) * 100%), transparent)`
or `oklch(from var(--foreground) l c h / var(--ink-perimeter))`. No second
colour-valued ink exists, and none is minted. Text paints `--foreground` or
`--muted-foreground` at full strength; an alpha-muted `--muted-foreground` is not a text
rung.

**Boundaries on fields and check controls.** `--border` and `--input` are surface tokens
(1.87:1 on `--card`), decorative only. The fields and check controls, `Input`,
`Textarea`, `NumberField`, `Checkbox`, `Switch` and `Radio`, paint their boundary in
`--foreground` at `--ink-perimeter`: 3.1:1 light and 3.8:1 dark on `--card`.

**Tier and status tones are tints, not text inks.** `--tier-featured` / `--tier-saved`
(the `text-tier-*` / `bg-tier-*` bridges) and the status tones tint marks, fills and
plates. A tier or a status rides a mark or plate beside a `--foreground` numeral; the
numeral itself is never painted in the tint.

### Status

```
--color-status-active:  hsl(142 71% 45%)   /* green */
--color-status-paused:  hsl(48 96% 53%)    /* amber */
--color-status-idle:    var(--muted-foreground)
```

### Gold

```
--color-gold:       hsl(43 74% 49%)   /* #D49819 */
--color-gold-light: hsl(51 100% 50%)  /* #FFD900 */
--color-gold-dark:  hsl(34 87% 38%)   /* #B56D11 */
```

### Rainbow vivid / pastel (7 hues each, 0° → 300°)

`--rainbow-red`, `--rainbow-orange`, `--rainbow-yellow`, `--rainbow-green`, `--rainbow-blue`, `--rainbow-indigo`, `--rainbow-violet`, plus `--rainbow-pastel-*` desaturated counterparts.

### Blue shimmer

```
--shimmer-blue-dark:  hsl(224 76% 40%)
--shimmer-blue-mid:   hsl(217 91% 60%)
--shimmer-blue-light: hsl(213 94% 68%)
```

### Heatmap (10 levels)

`--heatmap-{1..10}-bg` and `--heatmap-{1..10}-fg`, pale red → deep red in light mode, inverted in dark mode.

---

## Reference — where the rest lives

The component catalog, per-package subpath surface, runtime-token reference, and
consumer-wiring guide are single-sourced at their canonical homes (this design doc
does not duplicate them):

- **Component catalog + structure** — generated from disk in `docs/canon/structure.md`
  (the source of truth; each package also carries its own colocated `README.md`).
- **Subpath surface + import shapes** — `package.json` `exports` + the per-version
  `MIGRATION.md` (`## 5.0.0` records the `/api` fold + the `goo-blob` → `blob` rename).
- **Consumer wiring** (`@import`, `@source`, `manualChunks`, the critical/deferred CSS
  split) — the project canon.
- **The demo storybook** — `demo/stories/` + `demo/stories/manifest.ts`; run `npm run dev`.
