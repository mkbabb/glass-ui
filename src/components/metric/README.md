# Metric

One static numeric-readout atom, plus two layout composers, at
`@mkbabb/glass-ui/metric`.

```vue
<Metric value="94.2" unit="Mbps" label="Download" />
<Metric posture="cell" :value="18" unit="ms" label="Latency" :delta="-3" />
<Metric :value="12400" compact label="Requests" />

<MetricStack density="compact">
    <MetricRow><Metric posture="row" label="Download" value="94.2" unit="Mbps" /></MetricRow>
    <MetricRow><Metric posture="row" label="Upload" value="11.8" unit="Mbps" /></MetricRow>
</MetricStack>
```

`Metric` is the only thing here that paints. Its four parts are **value · unit ·
label · delta**, and `posture` — `inline` (default) · `stacked` · `cell` · `row` —
is how it arranges them. A cell is a posture of one readout, not a second
component; so is a row.

`MetricRow` and `MetricStack` are pure layout composers: subgrid placement and one
density axis, zero visual authority of their own.

Finite numbers including `0` and `-0`, plus nonblank strings, are readings. Blank
strings, non-finite numbers, `null`, and `undefined` use the placeholder. `loading`
takes precedence, masks the value with a stable ellipsis, and marks the readout
`aria-busy`. `compact` renders a number in its locale's compact form (`12400` →
`12.4K`) through the family's one data-shaping seam, `coalesceMetric`.

A numeric `delta` carries its own polarity — positive is `up`, negative is `down`,
zero is `flat` — ~~and paints as status **ink** on the neutral material, never as a
coloured plate~~ [2026-09-22 · O-32 §2.1: its number and sign carry the polarity (a
rise reads `+3`) and it paints `--foreground`; no status tone rides text. A consumer
that wants the tone composes a mark beside it, keyed on `data-polarity`]. State it
yourself with `polarity` for a string delta, or for a metric where down is the good
direction.

Everything here is noninteractive; at rest it reports its state and runs no idle
animation. Wrap it in a real named control when the owner needs an action.

## The lede: `size="2xl"`, `align`, `fit`

Three additions for the one large reading a scroll item leads with. None animates;
Metric stays static and the consumer feeds it the value it wants shown.

```vue
<Metric size="2xl" posture="stacked" align="end" fit value="743.6" unit="Gbps" label="Bandwidth" />
```

- **`size="2xl"`** sets the value at `--type-display-4` (86 px at a 1440 px viewport,
  56 px at 390).
- **`align`** (`start` default, `center`, `end`) seats value, unit, label and context
  on the inline axis in the `stacked` posture. Other postures ignore it.
- **`fit`** makes the metric an inline-size container that fills its seat; the value's
  size is the smaller of its rung and `100cqi / (characters × 0.62)`, where the
  characters are the displayed value's own length, so the reading stays on one line
  and inside the box. Tabular figures throughout.
