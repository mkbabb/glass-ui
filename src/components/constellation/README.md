# Constellation

A slow, geometric proximity-graph lattice — a field of nodes laid evenly, each turning slowly
round its own home, that join with hairline edges wherever two fall within `link` px, so the web
continually re-triangulates. It is a Canvas2D substrate primitive: the neutral lattice (edges,
nodes, the lean to a hand) ships in the library; any focal/branded mark (a flagged "anomaly"
node, an annotation callout) is painted by the consumer through an injected `drawOverlay` pass.

It is the Canvas2D sibling of the WebGL substrates ([`Aurora`](../aurora/), [`Blob`](../blob/)):
where those are per-pixel GPU fields, the constellation is a small CPU vector field on a 2D context.
All three compose the same lifecycle/park contract — the constellation over
[`useCanvas2D`](../../../composables/glass/canvas2d/), the WebGL pair over
[`useWebGLCanvas`](../../../composables/glass/webgl/).

> **Research-backed.** This README documents the constellation as it ships, with the proximity-graph
> and Canvas2D-substrate techniques cited under [`## References`](#references) (the Garey–Johnson
> proximity-graph / particle-network-motif ancestry). The neutral lattice — drifting nodes,
> distance-falloff edges, the lean to a hand — ships in the library; the branded focal content
> (an anomaly ring, an annotation callout) stays a consumer skin painted through `drawOverlay`, not a
> library export. The focal node is a first-class engine concept: a **click-to-warp** spring
> (`warpTo` + `warpOnClick`), an auto-**`wander`** cadence, and a pointer-held **`gravityWell`** all
> ride the SAME warp seam — drift and warp are ONE mechanic.

```ts
import { Constellation } from "@mkbabb/glass-ui/constellation";
```

---

## What it is

A **proximity graph** (a geometric / unit-disk graph) animated frame by frame:

- **Field** — `count` nodes laid evenly in the canvas (a Poisson-disc fill), each with a home it
  strays from by an eighth of a spacing at most, on turns of 20 to 32 seconds. A node has up to
  three links, none crossing another, each within one and a half spacings or, where its neighbours
  stand farther off, within three spacings or 160 px. The links are
  chosen between homes, so none comes or goes as the nodes turn. This is the same "near neighbours are linked,
  far ones are not" structure as the canonical particle-network motif, but slow and geometric, not a
  dense particle storm.
- **Determinism** — the node layout is driven by glass-ui's single-source seeded PRNG
  ([`mulberry32` + `hashString`](../../../utils/prng.ts)). Pass a `seed` (number or string) for a
  reproducible web — the same field every load, which a capture/snapshot mode needs. Omit it for a
  fresh `Math.random` field per mount.
- **Passes** — the render is independent passes over the same field, sharing only the 2D context:
  edges and ambient node dots — then the consumer's `drawOverlay`
  LAST. The split keeps the neutral lattice and the branded skin cleanly separated: the library
  paints the two neutral passes; the consumer paints whatever focal content it wants on top.
- **Substrate** — it composes the shared [`useCanvas2D`](../../../composables/glass/canvas2d/)
  Canvas2D substrate, which owns the canvas lifecycle: dpr-clamped resize, the RAF loop, and the
  full pause machinery (offscreen, tab-hidden, reduced-motion). The constellation never bootstraps
  its own context or RAF loop, and inherits the same freeze contract every glass-ui substrate has.

It renders on a transparent canvas, so it can sit as a quiet textural field under a hero, a cover,
an empty state, or a 404. A placed background consumer may set `pointer-events: none`; a foreground
instance retains host input only for the interaction modes it explicitly enables.

---

## Use cases

- **Ambient cover/section field** — a full-bleed lattice behind a display headline, slow enough to
  read as texture rather than motion. The cream-on-cream node tone keeps it subordinate to type.
- **Empty / loading / 404 surface** — a calm, alive backdrop that costs nothing when the surface is
  offscreen or the tab is hidden (the substrate parks).
- **A flagged-node narrative** — drift the neutral lattice, then paint ONE focal node + an annotation
  via `drawOverlay`. The slides deck does exactly this: a red "anomaly" node pinned in the field with
  a pulsing ring and a dashed callout, telling an audit story over the neutral web. The focal content
  is the consumer's; the lattice is the library's.

When NOT to reach for it: a dense, fast particle storm, a force-directed graph with semantic edges,
or a data viz where edges encode real relationships — the constellation's edges are proximity
hairlines, not data. For per-pixel organic color fields use [`Aurora`](../aurora/) /
[`Blob`](../blob/).

### Non-goal — the constellation is DECORATIVE, not a data-graph renderer

The constellation is a **decorative random-seeded proximity graph**, NOT a data-graph renderer. It
will **NOT** absorb semantic fixed-topology graphs (a value.js conversion graph, a node-flow chart, a
dependency DAG). Routing a semantic graph through `drawOverlay` would FAIL — `drawOverlay` paints OVER
a random drifting field it cannot pin to fixed nodes; the focal-warp seam re-points among the random
nodes, it does not lay out a fixed topology. A data-graph primitive, if ever wanted, is a **SEPARATE
component** with its own layout + edge semantics, NOT constellation prop-bloat. The seam stays a
decorative-field skin injection, not a graph-data binding.

---

## Quick start

```vue
<script setup lang="ts">
import { Constellation } from "@mkbabb/glass-ui/constellation";
</script>

<template>
    <!-- a quiet, reproducible cream lattice behind a hero -->
    <div class="relative isolate">
        <Constellation
            class="absolute inset-0 -z-10"
            seed="hero-cover"
            :count="56"
            :link="132"
        />
        <h1 class="text-display">…</h1>
    </div>
</template>
```

To paint a focal mark, inject a `drawOverlay` — it runs after the neutral passes with the live field:

```vue
<script setup lang="ts">
import { Constellation } from "@mkbabb/glass-ui/constellation";
import type { ConstellationField } from "@mkbabb/glass-ui/constellation";

// a focal node pulsing in the primary tone — your skin, not the library's
function drawFocal(ctx: CanvasRenderingContext2D, field: ConstellationField, now: number) {
    const n = field.nodes[0];
    const phase = (now % 2600) / 2600;
    ctx.strokeStyle = getComputedStyle(field.canvas).getPropertyValue("--primary");
    ctx.globalAlpha = (1 - phase) * 0.5;
    ctx.beginPath();
    ctx.arc(n.x, n.y, (12 + phase * 20) * field.k, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
}
</script>

<template>
    <Constellation seed="cover" :count="64" :draw-overlay="drawFocal" pointer-reactive />
</template>
```

---

## API

### Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `count` | `number` | — | how many nodes. Omit it and the field has one each `spacing` |
| `spacing` | `number` | `96` | the nearest two nodes stand, in px. With `count` it follows from the count and the size |
| `nodes` | `readonly StillPoint[]` | — | your own places, each a share of a box of `aspect`. Those nearer than `spacing` to one already kept are left out, in the order given; none is moved or added |
| `aspect` | `number` | `1` | the width over the height of the box `nodes` stand in |
| `fit` | `"meet" \| "slice" \| "fill"` | `"meet"` | that whole box in the field, the field filled and the box cut, or the box stretched to the field's own shape |
| `degree` | `number` | `3` | the most links a node has. Links do not cross |
| `link` | `number` | — | edge-join radius (px at the 1280 base width; scaled by the field's width over 1280). Omit it and a link reaches one and a half spacings, and farther from a node whose neighbours stand farther off |
| `speed` | `number` | `0.16` | node drift speed |
| `seed` | `number \| string` | — | omit → fresh `Math.random` field; supply → reproducible `mulberry32` field (string hashed via `hashString`) |
| `pointerReactive` | `boolean` | `true` | nodes near the page's pointer lean up to 6 px toward it, and three lines join it to the nearest; both go when it stops or leaves. It is read from the page, so a field that is `pointer-events: none` answers too (off under reduced motion) |
| `warpOnClick` | `boolean` | `false` | pointer activation warps the focal node to the nearest drifting node; Enter/Space targets the field center through the same warp owner. Enabling it gives the host a named button contract. Disabled under reduced-motion |
| `wander` | `boolean \| { minIdle?, jitter? }` | `false` | auto-DRIFT: a periodic auto-pick re-points the focal node to a random node on a jittered cadence, on the SAME warp spring (no second rAF). `true` uses the 8–16s default cadence; the object tunes `minIdle`/`jitter` (ms). PRM-gated — the cadence lives inside the `!reducedMotion` step block, so under reduced-motion it never advances |
| `gravityWell` | `boolean \| { holdMs?, gain?, reach?, ramp?, maxSpeed? }` | `false` | pointer hold/release and keyboard press/release drive the same inverse-square well target. Enabling it gives the host a named button contract. `true` uses the tokenised defaults; an object overrides them. Disabled under reduced-motion |
| `pinned` | `boolean \| number` | `false` | Pinned node: held by every step pass, so it does not drift, bounce, steer toward the cursor, or feel the gravity well. `false` → no pin; `true` → node 0; a number → that index |
| `accentEdges` | `boolean` | `false` | ACCENT-edge skin (G2): edges incident on the pinned (else focal) node stroke the `--constellation-accent` tint at the `--constellation-edge-accent-alpha` weight — the flagged-node tether. Default OFF (the neutral single-color pass) |
| `pinnedDrift` | `boolean \| { wanderFrac?, durMs?, minIdle?, jitter? }` | `false` | autonomous PINNED-ANCHOR drift (G5): the pinned node gently wanders its seeded anchor (default ±0.14 of the canvas) on a jittered cadence — DISTINCT from `wander` (which re-targets the warp). A closed-form easeInOutQuad stepped inside the single rAF; PRM-gated |
| `warpAutoRelease` | `boolean` | `false` | warp AUTO-RELEASE (G6): a settled warp clears its target so the focal rides its node's raw drift (the identity-ride), freeing the spring. Default OFF (the warp holds its target forever). Read the settled signal via the `warpSettled()` expose |
| `freeze` | `boolean` | — (auto) | deterministic-capture: a reproducible STATIC frame (no `stepField`, no advance) + a FROZEN `now` to `drawOverlay`. Omit → auto-derives from `?export \| ?print \| ?freeze`; `false` forces live. Set `seed` for cross-run determinism |
| `drawOverlay` | `(ctx, field, now) => void` | — | the consumer skin pass; runs LAST, after the four neutral passes, with the live `ConstellationField`. Read `field.warp.{x,y}` for the spring-eased focal position. Under `freeze` it receives a FROZEN `now` |
| `class` | `string` | — | forwarded to the host (pin/position/z-index live here) |

Every prop is live: a change reaches the running field with no remount. A behaviour prop
(`warpOnClick`, `wander`, `gravityWell`, `pinned`, `pinnedDrift`, `warpAutoRelease`) changes
the field in place, the nodes keeping their places; a well that is turned off lets its pull
ease away. A new `link` or `opacityCeiling` eases to its value, 95% there in about a third of
a second. A new `count` or `seed` replaces the field: it fades out, is replaced and fades in,
about a second in all, and a pinned node's drift starts afresh in the new field, as a load
does. A field whose `count` falls to or below the pinned index pins no node, as a load with
that count does, and pins the node again once the count grows past it. The node already pinned,
named again by `pinned` (`true` and `0` name the same node) or by `pinNode`, is not a new pin,
and its drift's leg runs on. Under reduced motion each of these is kept and shortened, each way
about 150 ms. A paused or frozen field draws such a change until it lands, then holds again.

A pinned node's drift and the wander's waits run on the field's own clock, which moves on with
each frame the field steps, by that frame's time up to one 30 Hz frame. It stands still while
the field is held, and a long frame or a hidden tab moves it one 30 Hz frame at most. Below 30
frames a second it runs slow, so a leg and a rest take longer than their `durMs`, `minIdle` and
`jitter`, as the nodes' own drift, which moves by the frame, slows too.

### Exposed methods (`defineExpose`)

| Method | Signature | Notes |
|---|---|---|
| `field` | `ConstellationField` | the live field (the low-level imperative seam for a custom overlay) |
| `warpTo` | `warpTo(localPoint: {x,y}): number` | warp to the nearest node to an **already-canvas-local** px point (the lower primitive) |
| `warpTo` | `warpTo(clientX, clientY): number` | warp to the nearest node to a **client** point, mapped through the deck-scale `toLocal` (the sugar `warpOnClick` calls). Returns the chosen node index, or `-1` on a degenerate no-op |
| `warpSettled` | `warpSettled(): boolean` | `true` when the warp spring has arrived on its target, or when no warp is active. A consumer can poll it to drive a “warping…” indicator. |
| `pinNode` | `pinNode(idx: number): void` | imperatively re-point the pinned node (G1) — `idx` is HELD by every step pass; `idx < 0` clears the pin. A `pinnedDrift` starts afresh on the new pin, anchored where it stands and resting before its first leg. The node already pinned changes nothing, and its leg runs on |
| `holdWellAt` / `releaseWell` | `(x, y) => boolean` / `() => void` | imperatively arm/release the gravity-well at a canvas-local point (the test/debug seam; no-op when `gravityWell` is off) |
| `pause` / `resume` | `() => void` | ease the field to a stop in 0.4 seconds, and run it on from there. A held field still repaints a change of colour or size, and finishes a change of `count`, `seed`, `link` or `opacityCeiling` it was easing in. `resume` does not thaw a `freeze` |

### `ConstellationField`

The live field handed to `drawOverlay` — read-only, the consumer paints against it but does not mutate:

| Field | Type | Notes |
|---|---|---|
| `nodes` | `Node[]` | `{ x, y, vx, vy, r, dim }` per node, canvas-local px |
| `canvas` | `HTMLCanvasElement` | for `getComputedStyle` token reads (palette / dark-flip) |
| `w` / `h` | `number` | canvas CSS px |
| `k` | `number` | the width/base scale (`w / 1280`) — multiply px constants by `k` so a skin scales with the field |
| `dpr` | `number` | the device-pixel ratio the context is transformed by (clamped ≤ 2) |
| `focalIndex` | `number` | the designated focal node's INDEX, or `-1` when none is focal (re-points on each `warpTo`; node count is conserved) |
| `warp` | `ConstellationWarp` | the engine-owned warp spring: `{ x, y, vx, vy, targetIdx }`. A `drawOverlay` paints the focal mark at `warp.{x,y}` (the spring-eased position) |
| `pinnedIndex` | `number` | The pinned node's index, or `-1` when none is pinned. A `drawOverlay` reads `field.nodes[field.pinnedIndex]` to attach a mark to it. A `pinned` at or past `count`, at a load or after the count drops, leaves the index at or past `nodes.length`: no node is pinned, and `field.nodes[field.pinnedIndex]` is `undefined`. |
| `pinnedDrift?` | `ConstellationPinnedDrift` | the autonomous pinned-anchor drift state (G5), present when `pinnedDrift` is on (absent → the pin holds dead-still) |
| `warpAutoRelease?` | `boolean` | the warp auto-release flag (G6) — a settled warp clears its target (the identity-ride) |

The library exports `ConstellationProps` + `ConstellationField` + `ConstellationWarp` — plus the full type set including `ConstellationPinnedDrift` and the engine fns `stepPinnedDrift` / `makePinnedDrift` / `warpSettled` — on `@mkbabb/glass-ui/constellation`.

### Labels and callouts are `drawOverlay` content

A flagged-node **label/callout** (a dashed tether + a monospace caption) is the consumer's `drawOverlay`, not a library prop. There is no `label`, `anomaly`, or `resolved` prop: branded focal content stays with the consumer. A compact recipe can pin a pulse ring, halo, core, optional checkmark, and `ctx.fillText` caption to `field.nodes[field.pinnedIndex]`. The library owns the mechanism (a pinned node, accent incident edges, autonomous drift); the consumer owns the branded skin.

---

## Interaction model

When `pointerReactive` (the default, off under reduced-motion):

- **Lean** — nodes near the pointer are drawn toward it: 6 px at the most for a near one, 4 for a far
  one, whole at 0.45 of the reach and nothing at the pointer itself, so none can gather on it. A
  little more of their ink shows there. The reach is 120 px or two and a half spacings, and up to
  420 px where nodes are few. The lean is in within a quarter of a second, does not grow with the
  pointer's speed, and goes 0.6 s after a mouse stops, or as soon as the pointer leaves. A mouse at
  rest is answered again once it has gone 3 px, or is pressed.
- **Lines** — three at the most, from the pointer to the three nodes nearest it, fainter with length.
- **Tap** — a tap leans the nodes round it the same way, held 240 ms so it is seen.

The lean reads the page's one pointer feed. The warp and the well listen on the host element and map viewport coordinates into canvas-local px via
`getBoundingClientRect`, keeping the mapping correct under CSS scale or zoom. Route backgrounds
consume the shared route-pointer feed and register no per-instance host pointer listeners.

---

## Focal node + click-to-warp (the unified warp-and-drift seam)

The focal node is a **first-class engine concept**, not a consumer `drawOverlay` hack. The design
thesis — the DRY/KISS resolution — is that **drift and warp are THE SAME mechanic**: "spring the
focal node toward a target NODE," differing only in what PICKS the target. A click picks it (warp); a
periodic auto-pick picks it (drift). ONE focal-node position spring + a pluggable target-source
carries both. There is no second parallel hook and no generic `stepOverlay` mutate-the-field callback
(that would be a single-consumer overfit) — only `focalIndex` + a per-axis `warp` spring the engine
owns.

**`warpOnClick`** — the sugar. A click resolves the nearest drifting node (an `O(count)` min-d² scan,
EXCLUDING the current focal so you never re-warp to yourself; a click that lands on the focal no-ops)
and springs the focal mark there:

```vue
<Constellation seed="warp" :count="60" warp-on-click :draw-overlay="drawFocal" />
```

The consumer paints the focal mark at `field.warp.{x,y}` in its `drawOverlay` — the engine owns the
**position**, the consumer owns the **skin**. `warpOnClick` is **independent of `pointerReactive`**:
warp works on a static (non-ripple) lattice, and ripples work without warp (the two axes are separate
guards now that the coordinate mapper is hoisted out of the pointer-reactive gate).

**`warpTo(...)`** — the low-level imperative seam (via `defineExpose`), for a consumer that picks the
target itself (the slides drift becomes "warp to a periodically-chosen random node" — the same seam,
an auto target-source). Two shapes: `warpTo(localPoint)` takes already-canvas-local px;
`warpTo(clientX, clientY)` takes client coords and maps them through the deck-scale `toLocal` mapper
(so a click lands correctly under any CSS scale/zoom).

Three properties make the warp read as a real spring chasing a real node:

- **LIVE-TARGET tracking.** The warp stores the target node's **INDEX**, not a click-time position
  snapshot. Each frame it re-reads `field.nodes[targetIdx].{x,y}` as its live target, so it CHASES a
  drifting node and arrives ON it (the **identity-ride** — on settle the mark rides that node's drift
  until the next warp re-points it). A frozen snapshot would land the mark next-to the moved node —
  visually wrong.
- **No `useSpring`, no second rAF (a hard contract).** The spring is a dt-stepped 2nd-order
  critically-damped integrator (`x += v·dt; v += (−2ζω·v − ω²·(x−target))·dt`, with `ω = 2π/response`,
  `ζ = dampingFraction` — the keyframes.js `(response, dampingFraction)` PARAM model reused, but NOT
  its rAF) advanced **inside the substrate's single rAF** (`warpStep` is called from `stepField`).
  `useSpring` steps a `SpringProgress` on its OWN rAF, bound to a reactive ref — a
  SECOND rAF would DEFEAT the offscreen/tab-hidden/PRM freeze the whole `useCanvas2D` substrate
  exists to provide. The `dt` is clamped (~50 ms) so a tab-throttle / offscreen-park-resume gap
  cannot teleport the mark.
- **PRM policy (stated, not accidental).** Warp follows the ripple/steer precedent: **disabled under
  `prefers-reduced-motion`**. The click does not warp; the focal node stays put. The warp listener is
  simply not registered under PRM (its own guard, independent of the ripple block).

---

## Deterministic-capture freeze (`freeze` / `?export | ?print | ?freeze`)

A pptx / print / screenshot pipeline needs a **reproducible static frame** — the same constellation
pixel-for-pixel across captures. The **`freeze` prop** lays out ONE static frame and does NOT advance:
seeded layout (set `seed` for a field stable ACROSS runs), no `stepField`, no ripple / warp / wander /
well advance, and a **FROZEN `now`** handed to `drawOverlay` so a phase-driven skin (`(now % T) / T`)
resolves to a fixed value — the pulse-ring radius is identical frame-over-frame.

```vue
<!-- explicit freeze — a stable, reproducible frame -->
<Constellation seed="cover" :count="64" :freeze="true" :draw-overlay="drawAnomaly" />
```

Omit `freeze` and it **auto-derives from `location.search`** matching `export | print | freeze` — the
deploy-pipeline contract, so a consumer's capture URL freezes the field with **zero per-instance
wiring**:

```vue
<!-- no freeze prop: the field freezes automatically under ?export / ?print / ?freeze -->
<Constellation seed="cover" :count="64" :draw-overlay="drawAnomaly" />
```

An explicit `:freeze="false"` forces the live path even under a capture URL. The freeze unifies with
the reduced-motion one-static-frame path — `freeze || reducedMotion` is the single static-frame
predicate (no parallel render branch); like PRM, a frozen capture takes no input (the pointer / warp /
well listeners are not registered).

---

## Anomaly skin recipe (a copy-pasteable `drawOverlay`)

A branded callout — a focal pulse, an optional resolved-check, a labelled annotation — is a **consumer
`drawOverlay`**, NOT a library prop. The component ships **no** `anomaly` / `resolved` / `label` prop:
that is deck-domain content (one consumer, a pinned mark with a monospace callout) and would violate
the *zero deck-domain content lives in the component* canon. Instead, copy this recipe and pin it to
the engine-owned focal (`field.warp.{x,y}` — the auto-drift / click-warp focal). The fractional anchor,
the label text, and the `resolved` flag are **consumer state closed over the fn** — not library props.

```ts
import type { ConstellationField } from "@mkbabb/glass-ui/constellation";

// CONSUMER state — closed over the overlay, NOT library props.
const label = "anomaly";
const resolved = false;
const accent = "oklch(0.55 0.18 25)"; // your domain accent (slides aliases --ncsu-red)

function drawAnomaly(
    ctx: CanvasRenderingContext2D,
    field: ConstellationField,
    now: number,
) {
    // Pin to the engine-owned focal — the click-warp / auto-drift node
    // (field.warp.{x,y}). Before the first warp it rides field-center.
    const x = field.warp.x;
    const y = field.warp.y;
    if (field.focalIndex < 0 && x === 0 && y === 0) return;
    const k = field.k; // multiply px constants by k so the mark scales with the field

    // The pulse phase. Under ?freeze the engine hands a FROZEN `now`, so this
    // resolves to ONE value — the ring radius is identical frame-over-frame.
    const phase = (now % 2600) / 2600;

    // outer pulse ring
    ctx.strokeStyle = accent;
    ctx.globalAlpha = (1 - phase) * 0.55;
    ctx.lineWidth = 1.6 * k;
    ctx.beginPath();
    ctx.arc(x, y, (12 + phase * 24) * k, 0, Math.PI * 2);
    ctx.stroke();

    // inner steady ring + soft halo + core dot
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 1.4 * k;
    ctx.beginPath();
    ctx.arc(x, y, 14 * k, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x, y, 26 * k, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(x, y, 4.4 * k, 0, Math.PI * 2);
    ctx.fill();

    // optional resolved checkmark (consumer state, not a lib prop)
    if (resolved) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.8 * k;
        ctx.beginPath();
        ctx.moveTo(x - 2.4 * k, y + 0.2 * k);
        ctx.lineTo(x - 0.6 * k, y + 2.2 * k);
        ctx.lineTo(x + 2.6 * k, y - 2.0 * k);
        ctx.stroke();
    }

    // dashed monospace callout pinned to the focal
    const lx = x + 30 * k;
    const ly = y - 18 * k;
    ctx.globalAlpha = 0.5;
    ctx.setLineDash([3 * k, 3 * k]);
    ctx.beginPath();
    ctx.moveTo(x + 8 * k, y - 6 * k);
    ctx.lineTo(lx - 4 * k, ly + 4 * k);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = accent;
    ctx.font = `${11 * k}px ui-monospace, monospace`;
    ctx.fillText(label, lx, ly);
}
```

```vue
<template>
    <!-- a live wander focal the anomaly rides, frozen for a capture -->
    <Constellation seed="cover" :count="60" warp-on-click wander
                   :freeze="captureMode" :draw-overlay="drawAnomaly" />
</template>
```

The recipe lives in the **demo** (`demo/stories/substrates/constellation.vue` — the "anomaly
drawOverlay recipe + ?freeze" section) as the executable reference. A decl-model markup contract (e.g.
`data-anomaly="0.6,0.36" data-anomaly-label="anomaly"`) is the consumer's, parsed in the consumer and
re-expressed as the `label` / anchor / `resolved` state closed over this fn.

---

## Tokens

The field's colours are hues. How strong each is drawn comes from the page: the ground law
([`grounds/law.ts`](../grounds/law.ts)) finds the opacity at which an ink stands a set contrast off the
paper and `--foreground` keeps 4.5:1 over it.

| Token | Glass's value | What it does |
|---|---|---|
| `--ground-ink` | a warm brown in light, a warm cream in dark | the hue of the nodes and the links here, and of GridPaper's lines |
| `--constellation-node` | `var(--ground-ink)` | the nodes' hue alone |
| `--constellation-line` | `var(--ground-ink)` | the hue of the links and of the lines to the hand |
| `--constellation-node-size` | `4px` | the middle node's width; a far one is 0.7 of it and a near one 1.4 |
| `--constellation-alpha` | `1` | the field's strength, 0 to 1, as a share of what each ink stands off the paper |
| `--constellation-accent` | a muted rust | the links of the flagged node, with `accentEdges` |
| `--constellation-edge-accent-alpha` | `0.30`, `0.34` in dark | the opacity of those links |

On glass's own page the inks come to this. The last column holds under a hand, where a node and its
links are stronger.

| | Off the page | `--foreground` over it | Under a hand |
|---|---|---|---|
| a near node, light | 2.9 | 5.78 | 4.83 |
| a near node, dark | 3.2 | 4.97 | 4.60 |
| a link, light | 1.4 | 11.98 | 8.82 |
| a link, dark | 1.7 | 9.35 | 6.91 |

`--muted-foreground` reads 3.71 over a link in light and 4.54 in dark, and 2.74 and 3.35 under a hand.
So mark a bare quiet word with [`v-ground-clear`](../grounds/), and the links stay out of it.

A colour of your own is drawn at the opacity the law gives it, not at full strength: `#cc0000` as
`--constellation-node` is drawn at 0.25, 0.40 and 0.54 on glass's light page, far node to near. An
alpha in the colour itself is not read.

The node, line and ink tokens take any CSS colour, a `var()` and a `light-dark()` included.
`--constellation-accent` goes to the canvas as it is written, so give it a colour in each arm and no
`light-dark()`.

`--constellation-node-dim`, `--constellation-edge-alpha`, `--constellation-edge-focus-alpha` and
`--constellation-edge-floor` are read by `readPalette` alone; the field does not draw with them.

#### The numeric interaction cohort

The warp / well / wander mechanics read a 9-member numeric token cohort (the interaction tuning, NOT
legibility — these are physics constants, not color). All ship as library defaults; a consumer
overrides a token to retune the mechanic without touching the engine.

| Token | Default | Role |
|---|---|---|
| `--constellation-warp-response` | `0.55` | the warp spring's keyframes.js ANGULAR PERIOD (the ω convention — NOT a settle-duration) |
| `--constellation-warp-zeta` | `1.0` | critically damped — a focal mark must NOT ring |
| `--constellation-well-gain` | `22000` | inverse-square force scale (the held-pull gain) |
| `--constellation-well-reach` | `340` | base-width px — the well's reach (k-scaled at step) |
| `--constellation-well-ramp` | `8.0` | 1/s arm rate (≈0.12s bloom; release is the fixed brisk field-cools invariant, not consumer-tunable) |
| `--constellation-well-max-speed` | `4.0` | base-width px/frame cap — the no-slingshot clamp |
| `--constellation-well-hold-ms` | `140` | ms hold before the well arms |
| `--constellation-wander-idle` | `8000` | ms — min idle between auto re-targets (the wander cadence) |
| `--constellation-wander-jitter` | `8000` | ms — random extra idle per cadence (so the rhythm is not metronomic) |

Note the keyframes.js convention: `--constellation-warp-response` is an ANGULAR period (the ω the
spring runtime consumes), NOT a settle duration — a smaller value is a STIFFER spring.

---

## Best practices

- **Pin via `class`, not the component.** The library owns the field math; the consumer owns the
  chrome. Position/z-index/`inset-0`/safe-area live in the `class` you pass — the same math/chrome
  split [`DeckProgress`](../deck-progress/) uses.
- **Seed for captures.** A snapshot/print/export mode wants a reproducible web — pass a `seed` so the
  field is deterministic frame-over-frame; omit it for live variety.
- **Set the hue, and leave the strength.** Set `--ground-ink` for the whole ground or
  `--constellation-node` and `--constellation-line` for this field, and `--constellation-alpha` below 1
  to quiet it. The colours are read again when the theme changes.
- **Keep the skin in `drawOverlay`.** Anything branded — a red anomaly, an annotation, a domain mark —
  belongs in your overlay pass, not the library. That is the seam that lets one lattice serve many
  consumers without any one consumer's identity leaking into the primitive.

---

## Performance notes

The cost is `O(count²)` per frame for the edge pass (every pair tested against `link²`, the square
compared to avoid a `sqrt`). At the default `count: 64` that is ~2K cheap distance checks a frame — a
small CPU field, not a GPU concern. Keep `count` modest (≤ ~96) for a calm field; the motif reads as
texture well below the density where the quadratic bites.

The substrate parks the RAF entirely when the host is offscreen (`IntersectionObserver`,
`rootMargin: 200px`), the tab is hidden (`document.hidden`), or `prefers-reduced-motion: reduce` is
set — so a constellation that is not on screen attaches zero frames. dpr is clamped to 2 so a 3×
display does not triple the fill cost.

---

## Accessibility

The canvas itself is always `aria-hidden`: its pixels carry no semantic content. With direct
interaction props off, the host is ordinary decorative chrome. Enabling `warpOnClick` or
`gravityWell` promotes the host to a named, focusable button whose pointer and Enter/Space paths use
the same field owner. Under `prefers-reduced-motion: reduce` the substrate paints one static frame,
parks, and disables input-driven motion.

---

## Examples

**A reproducible cover field with a focal overlay**

```vue
<Constellation
    class="absolute inset-0 -z-10"
    seed="til-cover"
    :count="64"
    :link="132"
    :draw-overlay="drawAnomaly"
    pointer-reactive
/>
```

The slides deck consumes the primitive exactly this way: the neutral lattice on warm cream, and a
`drawAnomaly` overlay that pins a red anomaly node with a pulsing ring + a dashed monospace callout.
The red, the pulse cadence, and the callout typeface are all in the consumer's overlay — the library
ships none of them.

---

## Architecture

```
src/components/constellation/
├── Constellation.vue        # the component: composes useCanvas2D, seeds via prng,
│                            #   runs the four neutral passes + the warp spring,
│                            #   then drawOverlay; warpOnClick + the warpTo expose
├── constellationField.ts    # seeded field stepping + the single edge scan
├── constellationRender.ts   # the Canvas2D neutral passes over that field/edge set
├── composables/
│   ├── createConstellationField.ts
│   └── useConstellation.ts  # shared lifecycle, input, field step, ordered paint
├── index.ts                 # package barrel
└── README.md                # this file

src/composables/glass/canvas2d/
└── useCanvas2D.ts           # the Canvas2D lifecycle substrate (dpr-resize, RAF-park,
                             #   offscreen + tab-hidden + reduced-motion freeze, dispose)
                             #   — the Canvas2D parallel to useWebGLCanvas
```

The neutral/skin split is the load-bearing design choice: the field contains no anomaly pass,
callout, or deck-domain content. The branded mark reaches the canvas exclusively through
`Constellation.vue`'s final `drawOverlay` prop. The single-source
PRNG ([`prng.ts`](../../../utils/prng.ts)) is consumed verbatim — the constellation re-rolls no
`mulberry32` of its own.

---

## References

- M. R. Garey & D. S. Johnson — unit-disk / proximity-graph structure (near-neighbours linked within
  a radius). The constellation's edge rule is the geometric proximity graph, not a data graph.
- The canonical particle-network motif (VANTA.NET / particles.js family) — the visual ancestor; the
  constellation is its slow, geometric, token-toned restatement on the glass-ui substrate.
- glass-ui internals — [`useWebGLCanvas`](../../../composables/glass/webgl/useWebGLCanvas.ts) (the
  park/freeze/dispose contract `useCanvas2D` parallels), [`prng.ts`](../../../utils/prng.ts) (the
  single-source `mulberry32` + `hashString`), [`useIntersectionPause`](../../../composables/motion/core/useIntersectionPause.ts)
  + [`useResizeObserver`](../../../composables/dom/useResizeObserver.ts) (composed by the substrate).

## Substrate

Constellation renders on **Canvas2D** through `useCanvas2D` over the shared
`createCanvasLifecycle` leaf. Its deterministic CPU field feeds one edge scan and one ordered vector
paint; the consumer overlay is the final pass. Constellation owns no WebGPU/WebGL setup, shader,
bridge, or GPU context.

## The still field (`StillConstellation`)

The constellation's still register: real positions joined by proximity hairlines,
painted once as one SVG. It has no canvas, no GPU context, no frame loop, no transition
and no pointer response, and it is decorative (`aria-hidden`).

```vue
<StillConstellation :nodes="points" :aspect="2.67" :link="0.045" :degree="3" fit="meet" />
```

- `nodes` are `[x, y]` pairs in the unit square (`StillPoint`); `aspect` is the field's
  width over its height, so a link is the same length across and down.
- Every pair within `link` (a share of the width, default 0.045) joins by the live
  lattice's falloff, `1 − d²/reach²`.
- Each point keeps at most `degree` hairlines (default 3), nearest first, and a pair
  joins only while both ends have room. Real places cluster, and joining every pair in a
  city draws a star-shaped knot; capped, a cluster reads at the density of the open
  country.
- The edges fall into three opacity buckets (1/6, 1/2 and 5/6 of the edge ink), so the
  DOM is four paths whatever the point count, and nothing is computed again until the
  props change.
- Edges take `--constellation-edge`, else the host's text colour, so a host that sets
  only `color` (for example the foreground at 14 %) draws its hairlines in that colour
  at the buckets' weights. The live lattice's `--constellation-edge-alpha` is not
  applied: the host's ink sets the hairlines' strength.
- Nodes take `--constellation-node` at full strength, as it is written. The root sets it to
  `--ground-ink`. Set both tokens to dim the whole field to texture.
- With a `spacing`, in px, the places are thinned to it and both inks are `--ground-ink` at the ground
  law's opacities, as the live field draws them; `--constellation-edge` and `--constellation-node` are
  not read.
- `fit` is `meet` (the whole field in the box, default), `slice` (the box filled, centred and
  cropped) or `fill` (stretched to the box's shape).

It draws places and proximity only. It is not a data-graph renderer: there are no
labels, no weights from data, no layout and no hover.
