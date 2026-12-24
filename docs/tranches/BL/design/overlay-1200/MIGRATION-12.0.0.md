- **A modal Dialog or Sheet is in the browser's top layer.** No `z-index` stands over it. If
  a layer of your own must (a debug panel, a notice), make it a native popover. The browser
  gives every popover a box of its own (sized to its content, centred, bordered, padded, on an
  opaque ground), so undo that in a rule ahead of the layer's own:

  ```css
  :where([popover].my-layer) {
      inset: auto;
      width: auto;
      height: auto;
      margin: 0;
      padding: 0;
      border: 0;
      overflow: visible;
      background: none;
      color: inherit;
  }
  ```

  ```js
  layer.popover = "manual";
  layer.showPopover(); // the layer is hidden until this runs
  ```

  The last box raised is on top. Where a modal opens after the layer was shown, call
  `hidePopover()` and `showPopover()` again. Safari before 17 and Firefox before 125 have no
  `showPopover`: test for it, and keep the layer's `z-index` for them. A layer that should be under a modal needs nothing.
  A selector that starts at `body >` no longer matches a Dialog's or a Sheet's content or
  scrim: each sits one element deeper, in `[data-slot="overlay-layer"]`.
- **A menu, list, popover or hint opened inside another box is drawn in that box**, not in
  `body`: a native modal `<dialog>`, a native popover, an element shown full screen, a modal
  Dialog or Sheet, or an enlarged `ExpandableContainer`. A Dialog or Sheet is drawn in a native
  modal `<dialog>` or an element shown full screen, and raised over the others from where it
  always went. A page shown full screen by its root or its `body` changes nothing. A test or a rule that finds a menu or a hint as a child of
  `body` finds it by its `data-slot`. In a native popover or dialog of yours, or an element
  shown full screen, the overlay is in a `[data-slot="overlay-layer"]` that is a child of your
  box while it is open: a rule that names the box's children by type (a `div` in your own
  `<dialog>`) meets that layer as well. The box may clip, frost or transform its own content;
  the overlay isn't cropped or moved by it.
- **Escape is marked by the overlay it closes.** Dialog, Sheet, CommandDialog and an enlarged
  `ExpandableContainer` call `preventDefault()` on the key, after every `document` listener has
  heard it and before any `window` listener. So:
  - A shortcut made with `registerShortcut` needs nothing.
  - A `window` listener that closes something else on Escape returns when
    `event.defaultPrevented`.
  - A `document` listener hears the key unmarked, as in 11. If it should give way to an open
    overlay, move it to `window` and test `defaultPrevented` there. If it closes something
    inside the overlay, it stays on `document` and calls `preventDefault()` or
    `stopPropagation()`, and the overlay stays open.
  - A `:modal="false"` Dialog or Sheet that prevents `escapeKeyDown` lets a key pressed
    outside it go on to your page. To keep that key from the page as well, take it in a
    `document` listener of your own.

  Code that claimed Escape so a shortcut would not run under an open Dialog can go.
- **A `:modal="false"` Dialog or Sheet stays open for a press in a native popover or dialog
  that was raised after it.** In 11 that press closed it. To close it there, set its `open` to
  `false` from the box's own `pointerdown`. A press in the box it was opened from closes it, as in 11.
- **An open menu, list, popover or hint closes when the focus goes into a frame**, or, in a
  framed page, out of it: to the page round it, another window or another application. Prevent
  `pointerDownOutside` or `interactOutside` to keep one open. The event's target is the frame,
  or the page's root.
- **An enlarged `ExpandableContainer` is no longer in the shortcut registry.** A help list drawn
  from `useRegisteredShortcuts()` that should name "Exit fullscreen" adds the line itself.
- **`DialogContent`'s `scroll` is removed.** Every Dialog fits the screen, and a tall one
  scrolls. Delete the prop, `:scroll="false"` included. The whole plate scrolls, as it did
  with `scroll`: the title, the close button and the footer go with the body. To hold them in
  view, set `overflow: hidden` on `DialogContent` and scroll a region of your own inside it;
  one meant to fill the screen sets
  `max-height: none`. `SheetContent` keeps its `scroll`.
- **A Popover is as wide as its content.** It was `min(21rem, 100dvw - 24px)`; it is
  `max-content`, up to 21rem. Set a width on `PopoverContent` where the content has none of
  its own: a field or a grid at `width: 100%`, or a child with
  `container-type: inline-size`, which gives its box no width.
- **The gap from a trigger.**

  | Overlay | 11 | 12.0.0 |
  |---|---|---|
  | `DropdownMenuSubContent` | 0 | `--overlay-side-offset`, 4 px |
  | `DropdownMenuContent`, `SelectContent`, `PopoverContent` | 4 | `--overlay-side-offset`, 4 px |
  | `TooltipContent` | 8 | `--overlay-side-offset-hint`, 8 px |

  `:side-offset="0"` on a submenu brings 11's back. Set the token on `:root` to move them all.
- **`--overlay-max-block` is `24rem`**; it was `min(24rem, 60dvh)`. A value of your own still
  holds. A list of your own that reads it takes `min(var(--overlay-max-block), 60dvh)` to keep
  the short-screen limit.
- **`--z-toggle` is `var(--z-max)`**, 9999; it was 999. A layer of yours between the two that
  covered a `z-toggle` control is under it now.
- **`--z-fullscreen` and `--z-index-fullscreen` are removed**, and the `z-fullscreen` utility
  with them. An overlay opened inside an enlarged `ExpandableContainer` is drawn in it and
  needs no rung. A layer of your own that read the token takes its number, 150, or
  `var(--z-modal)`.
- **The overlay entrance attribute is `data-glass-reveal`**, with the same values (`menu`,
  `tooltip`, `overlay`). An element of your own that took glass's entrance by writing
  `data-reveal` writes `data-glass-reveal`, and so does a selector that restyles one of
  glass's overlays by it (`.glass-overlay-plate[data-reveal="menu"]`). A `[data-reveal]` rule
  for your own elements no longer reaches glass's. A deck's `data-reveal` steps are unchanged.
- **`vReveal` is removed** from the root and from `@mkbabb/glass-ui/motion-core`. A page with
  its own entrance directive keeps it. In a deck, write `data-reveal` and `--d` on the element.
- **`useSpringMount` is removed** from `@mkbabb/glass-ui/motion`, with `SpringPreset`,
  `UseSpringMountOptions` and `SpringMountRef`. `Dialog` and `Sheet` keep their motion. A
  surface of your own mounts with Vue's `Transition` on glass's `--spring-*` tokens, or drives
  `useSpring`.
