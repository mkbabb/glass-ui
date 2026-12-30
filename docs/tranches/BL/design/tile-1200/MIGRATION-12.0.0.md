## 12.0.0

### Options, tiles and strips

| Removed | Write |
|---|---|
| `selected` on a `Card` | a `ToggleGroup` of tiles |
| `--card-fill` | nothing; the tiles have their own fill, and the name is yours to use |
| `shape="cell"` on a `Chip` | `shape="cell"` on a `ToggleGroup` |
| `glass-chip--cell` | nothing |

- **`selected` is removed from `Card`**, with everything it brought: `role="option"`,
  `tabindex="0"`, `aria-selected`, `data-selected`, the pointer, the fills and the press. A
  Card is never an option. Where a reader chooses one of a set, use a ToggleGroup of tiles,
  which has the roles, the arrow keys and the edge:

  ```diff
  - <div role="listbox" aria-label="Plan">
  -     <Card v-for="p in plans" :key="p.id" :selected="plan === p.id" @click="plan = p.id">
  -         {{ p.name }}
  -     </Card>
  - </div>
  + <ToggleGroup v-model="plan" type="single" shape="cell" aria-label="Plan">
  +     <ToggleGroupItem v-for="p in plans" :key="p.id" :value="p.id">{{ p.name }}</ToggleGroupItem>
  + </ToggleGroup>
  ```

  A `:selected` left on a Card does nothing at run time: it lands on the element as an
  attribute. vue-tsc says nothing about it by default, so search for it:

  ```sh
  rg -U '<Card\b[^>]*\bselected\b' --glob '*.vue'
  ```

- **A Card keeps the `role` and `tabindex` you give it.** Both used to be dropped, or
  replaced where `selected` was set. A Card you gave a `role` to is now announced by it, so
  read each one: `role="button"` needs a `tabindex` and a key handler, and `role="option"`
  needs a listbox around it.

  | Before | After | |
  |---|---|---|
  | `<Card selected>` added `tabindex="0"` | no `tabindex` | in a list whose arrow keys move the focus, set `tabindex="0"` on one option and `-1` on the rest; under a field that keeps the focus (`aria-activedescendant`), set none |
  | `<Card selected role="…" tabindex="…">` dropped yours | yours land | |
  | `<Card role="button" tabindex="0">` dropped both | both land | |

- **A `SegmentedTabs` with no panels is a radio group.** It was `role="group"` with
  `aria-pressed` on each button. It is `role="radiogroup"`, with `role="radio"` and
  `aria-checked` on each option, and all four arrow keys move and choose. The markup you
  write is the same. `[data-active]` still marks the chosen option for your styles.

  | In a stylesheet or a test | 12.0.0 |
  |---|---|
  | `[role="group"]` on a strip | `[role="radiogroup"]` |
  | `[aria-pressed="true"]` on an option | `[aria-checked="true"]`, or `[data-active]` in a stylesheet |
  | `getByRole("button", { name })` for an option | `getByRole("radio", { name })` |
  | `toHaveAttribute("aria-pressed", "true")` | `toBeChecked()` |

- **A `SegmentedTabs` is a tablist only when each option names its panel.** `semantics="tabs"`
  and the underline look were tablists with or without panels. An option takes its panel's
  `id` in `controls`; options that share one panel name the same `id`. A strip that has
  panels adds them, or it becomes a radio group and `[role="tab"]` finds nothing:

  ```diff
    const pages = [
  -     { label: "Replies", value: "replies" },
  -     { label: "Messages", value: "messages" },
  +     { label: "Replies", value: "replies", controls: "page" },
  +     { label: "Messages", value: "messages", controls: "page" },
    ];
  ```

  ```diff
  - <main>…</main>
  + <main><div id="page" role="tabpanel" aria-label="Page">…</div></main>
  ```

- **A chosen `ToggleGroup` item is marked by its perimeter.** It drew a 1px rim at 55% and a
  fill. It draws a 2px perimeter of solid ink, just inside its box, at 3:1 or more on
  the page and on a glass plate, as a tile does; the fill under it is decoration. Your own
  `background` on `[data-state="on"]` still replaces the fill, and no longer says which item
  is chosen, so delete one that was there only for that. Nothing in the item moves.

  A border you give an item keeps its width and its colour. While the item is chosen the
  perimeter is drawn over the border's inner pixel, so on a 1px border a `border-color` for
  `[data-state="on"]` doesn't show and can go. An `outline` you drew there is a second edge:
  delete it. Two cases show one pixel of the perimeter in place of two:

  - an item that clips what it holds (`overflow: hidden`, `content-visibility: auto`) and has a
    border colour of yours cuts the perimeter at that border. For two pixels, leave the
    border's colour to glass;
  - a picture that covers the whole item covers the inner pixel. Leave it 2px of room.

  Colour the perimeter, the fill and the words with `--selection-tone`, on the group or on an
  item. A `--toggle-tint` you set still colours all three.

  ```diff
  - .view-item[data-state="on"] { background: var(--accent); border-color: var(--accent); }
  + .view-group { --selection-tone: var(--accent); }
  ```

  The perimeter is the item's `::before`. If you draw on an item's `::before`, move it to
  `::after` or to an element. Under more contrast the item keeps its size, where its border
  grew to 2px.

  Where a chosen item has a mark of your own that you want alone, take both pixels off:

  ```css
  .view-group > :is([aria-checked="true"], [aria-pressed="true"]) {
      --control-surface-rim: transparent;
      &::before { content: none; }
  }
  ```

- **A chosen item keeps its look inside a Tooltip or Popover trigger.** The trigger writes its
  own `data-state` over the item's, and the look went with it. Glass now reads the item's
  `aria-checked` or `aria-pressed`. A rule of yours on `[data-state="on"]` still misses such
  an item: write `:is([aria-checked="true"], [aria-pressed="true"])`.

### Chip

- **`shape="cell"` is removed from `Chip`**, with the `glass-chip--cell` class. A picture over
  a name, or any option of more than one row, is a tile of a ToggleGroup, whether a reader
  chooses one or several:

  ```diff
  - <Chip v-for="s in shapes" :key="s.id" selectable shape="cell" :model-value="picked.includes(s.id)" @update:model-value="toggle(s.id)">
  -     <Icon :name="s.icon" /> <span>{{ s.name }}</span>
  - </Chip>
  + <ToggleGroup v-model="picked" type="multiple" shape="cell" aria-label="Shapes">
  +     <ToggleGroupItem v-for="s in shapes" :key="s.id" :value="s.id">
  +         <Icon :name="s.icon" /> <span>{{ s.name }}</span>
  +     </ToggleGroupItem>
  + </ToggleGroup>
  ```

  A Chip nobody presses that you want as a column takes the classes itself:
  `<Chip class="flex-col">`.

- **A Chip's props are type-checked in a template.** The published type was
  `Record<string, any>`, so vue-tsc passed `<Chip shape="pill">` and anything else. It now
  names the shape, the size and the kinds that go together, and refuses the rest. The kind
  has to be known where the Chip is written, so `<Chip :selectable="flag">` with a plain
  boolean is refused: write `<Chip v-if="flag" selectable>` and `<Chip v-else>`.
