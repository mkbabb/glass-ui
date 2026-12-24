## The library minor: accessibility

Nothing is removed or renamed. Seven things can look or behave differently without a line of
yours, and each has its entry below:

| | in 11.4.0 | now |
| --- | --- | --- |
| captions, menu labels, Command headings and shortcuts, mouse window from 768 to 1257px | 12.97px at 768, 13.51px at 1024 | 14px |
| a glass field in a disabled `<fieldset>` | looked as usual, and a RadioGroup and a Slider still worked | disabled, in its looks and in fact |
| the text of a sortable row and of a static Chip | could not be selected | can be |
| a Select's height when its text is enlarged | 40px, the text cut | grows with the text |
| a Select trigger with `h-auto` and a `min-h-*` under 42px | 42.6px | its own floor: `h-auto min-h-8` is 32px |
| the caption and the column heads of a Table | `--muted-foreground`, 4.30:1 in light | `--muted-foreground-strong`, over 4.5:1; lighter in dark |
| the label of a Metric in the `cell` posture | `--muted-foreground` | `--muted-foreground-strong`, a shade darker in light and lighter in dark |

### Added

- **`:unmount-on-hide="false"` makes closed content findable**, on a Collapsible, an Accordion,
  one AccordionItem or a ConfiguratorLayer. Without it a closed part is what it was in 11.4.0.
  With it:
  - Closed content stays in the page as `hidden="until-found"`. The browser's find, a link to an
    `id` inside it and a text fragment all open the part, through its own `v-model`. It opens at
    its full height and fades in, so the words stay where the browser scrolled to them. A press
    on the trigger still opens it with its travel, and a part your page holds closed stays shut.
  - While closed it takes no space and no focus, and a screen reader does not read it. That
    includes `force-mount` content, which otherwise stays in view at its full height.
  - A form sends the fields in it and checks them. If the first field to fail is in a closed
    part, the part opens and the field takes focus. If your page holds the part shut, the field
    shows all the same, since the form can't go without it. `checkValidity()` moves no focus and
    opens nothing.
  - When it closes with focus inside, focus goes to its trigger, or to the Dialog, Sheet or
    Popover around it if it has none. Otherwise, as in 11.4.0, a modal Dialog or Sheet takes
    the focus, and anywhere else it is lost.
  - In an Accordion with one such item, the arrow keys, Home and End go from header to header.
    Otherwise, as in 11.4.0, they also stop at a RadioGroup or a nested Accordion in an open item.
  - What it holds is built with the page, not on the first opening, so leave it off where that is
    costly: a canvas, a long list, a panel repeated on every row.
  - A disabled part, which nothing can open, leaves the page all the same, and so does a
    Collapsible or an Accordion among the rows of a menu or a Command. A ConfiguratorLayer's body
    never leaves the page, so `false` is the only value it takes.
- **Shift+F10 opens a ContextMenu**, at the element that has focus, on a Mac as well as on
  Windows. The part sends the same `contextmenu` event a right press does, so a handler of
  yours on that event hears it too. A Mac with a PC keyboard also has the menu key.

### Changed

- **Captions are 14px or more at every width.** `--type-caption-floor` is `0.875rem`, where it
  was `0.75rem` under a mouse above 768px. From about 1258px up nothing changes, since the
  fluid size is past 14px there. `--dropdown-text-secondary` (a DropdownMenu's label and shortcut, a
  Command's heading and shortcut, a Select's group label) has the same floor of its own. Set
  either variable lower if you want 11.4.0's sizes back.

### Fixed

- **A form's reset reaches every glass field**: Checkbox, Switch, RadioGroup, Select,
  NumberField, Slider, Input, Textarea and the Labeled fields. Each goes back to the value your
  page last gave it, and says so through `update:modelValue`. A Slider glides there. Before, the fields kept what the
  person had entered. A Textarea and an Input came out empty while the model still held the
  text. A reset you cancel changes nothing, and a value you write in your own reset handler
  stands. A value your page wrote in answer to the person counts as your page's. If picking
  another country empties the region, a reset brings the first country back and leaves the
  region empty. To bring both back, write both in your reset handler.
- **A disabled `<fieldset>` reaches every glass field.** A RadioGroup and a Slider inside one
  could still be focused and moved.
- **A blocked submit marks the field it failed on.** A required Checkbox, Switch, RadioGroup,
  Select or NumberField now takes the invalid edge and `aria-invalid`, and the first one that
  failed takes focus. Before, focus went to a hidden input. An Input and a Textarea, which had
  the edge already, take `aria-invalid` too. The mark goes as soon as the field is valid: when
  its value changes, when `required` or another rule goes, when the field or its `<fieldset>`
  is disabled, and when you take back a message you set with `setCustomValidity`.
- **Tab goes round a Dialog, Sheet, Popover or ExpandableContainer past what it can't reach.**
  A closed or `inert` part at either end is passed over, so Tab from the last control you
  can use goes to the first, and Shift+Tab goes back. With a closed ConfiguratorLayer at
  the end of a Dialog, Tab was lost there.
- **A Slider inside a `<fieldset>` is drawn.** In Chromium one nested inside a wrapper there
  painted nothing at all.
- **A Slider's pointer target is at least 24px under a mouse**, on its band and on each thumb.
  The small slider's was 12px. Nothing moves: the box, the band and the thumb keep their size.
  The target reaches past the small slider's box, so a control 4px away gives up 2 or 3px of
  its near edge to it.
  A spectrum slider's thumb now has its full 44px on touch, where it had 40.
- **A Slider's `aria-label` is on its thumbs only.** It was on the wrapper too, where a name is
  not allowed. A selector such as `.glass-slider[aria-label="…"]` no longer matches; use
  `[role="slider"][aria-label="…"]`.
- **A Select grows with its text.** At twice the text size a value wraps and the trigger gets
  taller. At the usual sizes every height is the one you had: 40px, or yours, whether you set
  it by class (`h-8`), in CSS (`height: 32px`) or by the rung (`--control-h-md`). Those are now
  the least height, so text a reader enlarges is never cut. Two cases aren't covered. A trigger
  with a `min-h-*` of its own and no `h-*` keeps its height; add `h-auto` and it grows. One
  with `h-auto` already is as tall as its `min-h-*`, as the table says, or as its words where
  it has none.
- **A step of a Carousel that shows both dots and a counter is announced once**, where each
  part announced it. A DeckStage and the dots inside it do the same. Dots that follow
  something else, such as the photos on one slide, still speak for themselves.
- **A hint's text is in the page once** for a copy and a find. It was there twice.
- **TypewriterText holds its phrase once, as one piece of text.** Copying it gave the phrase
  twice and the cursor's bar. The typed part and the cursor are drawn by CSS now, so
  `.tw-tail` and `.tw-cursor` are gone from the markup.
- **An inline Command no longer hides the rest of the page from screen readers**, and its list
  is named after its field.
- **A sortable row's text and a static Chip can be selected.** The grip, a lifted row and a row
  with no grip still can't, since a press there drags.
- **A NumberField's `aria-label` names the input.** It named the group alone, so a person who
  tabbed to the input heard no name. An input with a name of its own, or an `id` a label points
  to, keeps that name.
- **A ConfiguratorLayer's body is named by its label** as a region, and a Command's field points
  to its list from the first render.
- **A Metric in the `cell` posture reads at 4.5:1 or more.** Its label and context take
  `--muted-foreground-strong` where they took `--muted-foreground`: in light, `hsl(28 24% 30%)`
  for `hsl(30 22% 40%)`, which read 4.36:1 on the cell's wash.
- **A Table's caption and heads read at 4.5:1 or more.** They take
  `--muted-foreground-strong` where they took `--muted-foreground`, which read 4.30:1 on the
  Table's own plate in light.
