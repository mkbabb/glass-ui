# PagerDots

`@mkbabb/glass-ui/pager-dots` — the ONE position-dot rail, and the survivor of the
windowed-sequence fold. Both registers compose it: the carousel's dots and a
presentation deck's group pager are this component, over the substrate's ONE
window oracle (`sequenceWindow`, from `@mkbabb/glass-ui/deck`).

## The paint

Three layers, and the split is not about a filter: a crisp **bed** of N pips, the
**worm** masses above it, and the transparent **hit-targets** above both, which own
every scrap of interaction.

The active indicator is a two-edge liquid worm — it elongates, travels, and
re-forms on the next dot. It is **filterless**. A `{circle, rect, circle}` union at
the bodies' own diameter *is* a stadium; the SVG blur-and-threshold graph and the
Bézier clip-path floor beneath it bought one or two pixels of concavity on a
thirteen-pixel body at a canon-forbidden `filter: url()`, and the `@supports not
(filter: url())` degrade was unreachable because both shipping engines answer that
probe true. The goo-morph edict is kept where it was always kept: `translate` and
`scale`.

The worm layer is **opaque**. At 0.65 it carried the entire active/inactive
distinction at 2.223:1 against a sole-carrier law demanding 3:1, *and* composited
over the undimmed bed pips into a frame-dependent multi-level slug. At 1 it
occludes what it sits on, so the bed's active-pip dimming has nothing left to dim
and is gone with its token.

## The driver

    trail = lead − clamp(v_lead · τ_e, ±ceil)

Elongation **is** velocity: the gap peaks early, where the eye is, and is exactly
zero the frame the lead lands. The predecessor's exponential trail follower could
not arrive — `τ·ln(gap/ε)` for any τ — and spent about a second of hairline neck
after both bodies had visibly landed, on a hop that itself ran fourteen hundred
milliseconds against a two-hundred-and-twenty millisecond register.

The lead is the governed `dock` preset, read from the table. The ceiling is a band,
`clamp(pitch, |Δ|·0.55, 3·pitch)`, so a neighbour hop bridges one pitch and an
eleven-cell hop stretches to three and reads as eleven.

The geometry is measured once — one origin and one pitch describe every cell in a
uniform grid — so the per-frame paint reads no style at all, and the worm's target
is the *settled* centre even while the bed is mid-FLIP.

## The window, and its two policies

The rail draws as many dots as its seat holds, windowed round the active one: it asks for
the room of every dot, takes what it is given, and measures that. A seat sized by its
content (`inline-size: max-content` or `fit-content`, an `auto` grid column in one, a
floating or `absolute` box with no width) gives it all it asks for, so every dot is drawn
there and the seat is as wide as they need: put a `max-inline-size` on the rail. Where the seat's length falls between two counts the dots share it
out, a little further apart. The end dot is half size where more follow. Each dot's name
carries the count ("Go to slide 3 of 20"), so a windowed rail still says how long it is.
To show five dots at most, whatever the seat and the pointer:

```css
.my-pager {
    max-inline-size: calc(5 * (var(--pager-hit-cell) + var(--pager-rail-gap)) - var(--pager-rail-gap) + 2 * var(--space-atom));
}
```

The last term is the plate's padding; leave it out with `:ring="false"`.
A vertical rail does the same by its height.

Keyboard and programmatic steps **recentre**. A pointer activation **nudges**: the
minimum slide that keeps the activated index one cell inside the edge, so the
touched dot never moves out from under the pointer. When the window does slide,
the surviving pips are placed back where the eye last saw them and released to
their new cells on the coordinated-travel spring, staggered outward from the
active one — so one hop reads as one hop either way.

## Keyboard

The rail is the library's ONE paging key table, and it is bound to this root — no
`window` or `document` listener exists in this component or the carousel. Exactly
one tab stop (the active dot); axis-derived arrows; Home/End; PageUp/PageDown;
digit jumps 1–9; wrapping; disabled dots skipped. Focus follows activation,
because a keyboard step is a selection.

## Geometry

Rail gap **4** · pip **12** · hit cell **24** (WCAG 2.5.8, a named law, not a
series rung) · pitch **28** · coarse-pointer target floor **44** (the cell grows;
the painted pip does not). One gap token feeds the bed, the buttons and the ring
chassis, so the eight-pixel bed/button drift is structurally unreachable rather
than fixed.

## Announcement

`slideLabel` and the owned polite region: the rail owns the count, the active
index and the accessible name, so it owns the "Slide 3 of 8: Materials"
announcement. Pass `:announce="false"` when the host already has one.

## Named dots

With `slideLabel` a dot is named by what it opens: its accessible name is
"Materials, 3 of 8", and it shows "Materials" in a glass `Tooltip` off the rail's line:
above a horizontal rail and to the left of a vertical one, or on the other side where
that one has no room. The name opens on a mouse hover and on keyboard focus. On a touch
screen a tap selects the dot and shows no name, and a long press shows the name while the
finger stays down; lifting the finger after it selects nothing. A key always selects. The
tooltip keeps a 16 px gutter from the screen's edge. Without `slideLabel` a dot is
"Go to slide 3 of 8" and the rail renders no tooltip.

## The number

The `#count` slot puts a number inside the rail, after the dots and inside the pill.
It receives `active` (0-based, as `v-model:active`) and `count`, changes on the step
the dots take, and is hidden from assistive tech, since the rail already says where it is.
The rail also renders the slot once more, unseen, at the last step, so the number's room
is its widest from the start and a step that adds a digit moves nothing. Keep the slot
free of ids. When the rail has less room than its dots need, it draws fewer of them and
the number keeps its size.

```vue
<PagerDots v-model:active="at" :count="18">
    <template #count="{ active, count }">
        <span class="now">{{ active + 1 }}</span>/{{ count }}
    </template>
</PagerDots>
```

It sits at caption size on the dots' centre line, with tabular figures, in
`--pager-text-ink`: the foreground at 72 %, which holds 4.5:1 on the pill in both
themes, where the resting pip ink (52 %, a shape's 3:1) does not hold as text. A host
that retints the pips sets `--pager-text-ink` beside them.

## Props

`count` · `v-model:active` · `orientation` · `ring` · `pattern`
(`"group"` default — `"tabs"` is only correct with real `panelIds`) · `panelIds` ·
`slideLabel` · `announce` · `ariaLabel`.

Slot: `#count` (`{ active, count }`).
