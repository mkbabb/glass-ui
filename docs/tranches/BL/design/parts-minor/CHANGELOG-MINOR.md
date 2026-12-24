## The library minor: part geometry and direction

Nothing is removed or renamed. These looks change without a line of yours:

| | in 11.4.0 | now |
| --- | --- | --- |
| padding of a Dialog, a Sheet and a room Card under 768px | 12px | 20px, as at every other width |
| padding of a Card and a small room Card under 768px | 8px | 12px, as at every other width |
| padding of a small Card under 768px | 4px | 8px, as at every other width |
| padding of a toast | 24px at the sides, 30.5px above and below | 12px on every side |
| a menu or Select row, mouse | 44px tall | 32px |
| a menu or Select row, touch | 44px tall | 44px |
| `--type-micro` on touch | 11px | 12px |
| `--type-display-1`, the least it paints | 25.9px | 32.9px, the title's size; from 860px wide it is as before |
| a pill SegmentedTabs' label | the caption size under 640px, the small size above | `--control-text`, as a Button's: 14px or more with a mouse, 16px on touch |
| a SegmentedTabs tab, mouse, window under 640px | as tall as its label needs | at least 44px both ways |
| a labelled Button on touch | 44px tall at every size | its own size: 45px at `sm`, 50px at `md`, 55px at `lg`, as an icon Button, an Input and a Select are |
| a Select trigger you set lower than 44px, on touch | 44px | the height you set, with a 44px target around it |
| a labelled Button with a `height` of yours under its size's (`h-8`), on touch | 44px | its own size, 45, 50 or 55px. A `height` alone doesn't take a Button under its size, on touch or with a mouse; `h-8 min-h-8` does |
| an icon Button you set narrower than 44px (`w-7`, `size-7`), on touch | 44px wide | the width you set, with a 44px target around it |
| a Timeline's marks on touch | 44px boxes, and a row that made room for them | the 24px marks they are with a mouse, each with a 44px target |
| a SortableList's grip and row on touch | a 44px grip in a 60px row | the grip a mouse gets, in a 44px row |
| a Select trigger outside a LabeledField | as wide as its container | as wide as its value |
| a horizontal LabeledField, 576px wide or less, in a wide window | side by side | stacked |
| a horizontal LabeledField wider than 576px in a narrow window | stacked | side by side |
| a `lg` Chip's label | Tailwind's `text-base`, 16px | `--type-body`, 16px on a phone and 18.6px at 1440 |

### Added

- **`--ui-base-size`, the size glass is drawn at.** Every length glass writes in `rem` is now a
  multiple of it. Write it as one `px` or `rem` length. Unset, it is `1rem`, and nothing moves. A page whose root isn't 16px sets one
  line, `:root { --ui-base-size: 16px }`, or the same on `:host` in a shadow root, and glass
  keeps its size there. `14px` draws glass as a 14px root would, and `20px` as a 20px one. Three
  things don't follow it: the width a `@media` or `@container` rule asks about, which CSS reads
  from the root; the touch target, which never goes under 44px; and what glass states in `px`
  (hairlines, and the 4, 6 and 12px corners).
- **`--pad-plate-sm`, `--pad-plate` and `--pad-room`**, 8, 12 and 20px: the padding of each
  plate by its role. The two larger ones follow `--radius-surface` once your corner outgrows
  them, up to 32 and 52px.
- **`--spacing` is in glass's theme**, at Tailwind's own 0.25rem, so your spacing utilities
  follow the base size with glass: with a 14px root and a 16px base, your `p-4` goes from 14px
  to 16. Don't restate it to hold yours back. Glass's parts read the same step and would leave
  the base with you. Write out a length of your own that should stay on the root, `p-[1rem]`.

### Changed

- **A size token's text is an expression.** `getPropertyValue("--type-title")` was `2.058rem` and
  is now `calc(2.058*1rem)`. Code or a test that reads that text as a number finds none. Put the
  token on an element and read the property it lands in. In glass's own files the length is
  `calc(2.058*var(--ui-base-size,1rem))`, so a test that searches them for `2.058rem` wants that.
- **A plate's padding is the same at every width.** The `--space-*` rungs still step down under
  768px, and are the gaps alone. Content that you pull out to a plate's edge with a negative
  `--space-family` or `--space-body` margin takes `--pad-room` or `--pad-plate` instead, or it
  falls 8px or 4px short of the edge on a phone.
- **On touch a control's 44px target is an area around it, not its size.** Button, the Select
  trigger, a Timeline's marks, ExpandableContainer's toggle and a SortableList's grip keep the
  size their own tokens give them. The area is centred, at least 44px both ways, and adds
  nothing to a scroller's width or height. A scroller or an `overflow: hidden` box still cuts
  the part of it that hangs past, as `overflow: hidden` on the control itself does, and beside another control it stops at that control's edge, so
  a press on what a control paints is that control's. Leave 44px from centre to centre where both should have it whole. `data-control-target` on an element of your own means what it
  did, a 44px box, and a Button drawn `as-child` keeps that box too.
- **A glass Button has one more child on the page**, an empty `<glass-hit>` after its content. A
  rule of yours that styles a Button's `:last-child` or `:only-child` finds it. So does
  `space-x-*` on a Button, which then leaves its space after the last word, with a mouse too.
  Use `gap-*` there.
- **A horizontal LabeledField stacks when the field is narrower than 36rem**, whatever the
  window. LabeledInput, LabeledSwitch and LabeledSlider with `layout="horizontal"` do the same.
- **A Select trigger sizes to its content.** Add `class="w-full"` where it should fill. Inside a
  LabeledField it still does. A trigger with a width class of its own is as it was.
- **Parts take the page's direction where they are mounted.** RadioGroup, Select, the menus,
  Slider and Command wrote `dir="ltr"` on themselves unless you passed `dir`, so in a
  right-to-left page they read left to right. They now read the place they are in, and turn
  when it does. A `dir` you pass still wins, and an Accordion, which dropped it, takes it too.

### Fixed, in a right-to-left page

- A Carousel snaps along the reading direction, commits the right slide, and its arrows point
  the way they go. A deck's snap, turn, swipe and arrow keys follow too.
- PagerDots' mark sits on its dot. It was drawn as a bar running off the rail.
- A Timeline fills from the right, with its marks on the right points.
- The arrow keys of PagerDots, a Timeline, a SortableList and a Sheet's grip go the way the
  part reads.
- A submenu's arrow points to the side it opens on.
- A table's column heads and its `right`-aligned columns follow the reading direction.
- The fade of a FadingScroll is at the end that hides something.
- The scroll progress bar and the rim grow from the right.
- A SegmentedTabs pill moves with its tab when the page changes direction while it is open.

### Fixed

- In a long PagerDots rail that has less room than its dots need, the mark sits on its dot. It
  could stand a pixel or two off.
