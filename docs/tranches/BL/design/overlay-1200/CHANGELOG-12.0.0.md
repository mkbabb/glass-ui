### Overlays

Each menu, listbox, popover, hint, Dialog, Sheet and enlarged ExpandableContainer now reads
one contract for where it stands, how far it sits from its trigger, what closes it and which
box holds it.

- **A modal Dialog or Sheet stands over everything on the page.** It is drawn in the
  browser's top layer, so a page's own bar at any `z-index`, and a box round it that clips,
  scales or stacks, no longer covers or crops it, in the page or inside shadow roots. A page
  layer that stood over a Dialog by a high `z-index` is under it now; made a native
  `popover="manual"`, with the browser's own popover box undone as `MIGRATION.md` shows, it
  is back on top. Safari before 17 and Firefox before 125 have no
  popover, and there a modal keeps its `z-index`.
- **What opens inside a box opens in that box.** A menu, list, popover, hint, Dialog or Sheet
  opened from inside a native modal `<dialog>`, or an element shown full screen, is drawn
  inside it, where it was dead or out of sight. A menu, list, popover or hint opened from
  inside a Dialog, a Sheet, an enlarged ExpandableContainer or a native popover is drawn
  inside that, one step above its host. In a native popover or dialog, or an element shown
  full screen, it stands in a layer of its own the size of the screen, so a box that clips
  its content, or is frosted or transformed, neither crops nor moves it. A Dialog or Sheet
  opened from one of those, modal or not, is raised over it. With the whole page shown full screen, overlays go where they
  always do. An ExpandableContainer enlarged inside a Dialog fills the Dialog's
  layer. Everything else still goes to `body`, or to `ConfigProvider`'s `teleportTo`, which an
  ExpandableContainer now follows too.
- **One Escape, one overlay.** Dialog, Sheet, CommandDialog and an enlarged
  ExpandableContainer mark the Escape that closes them, as menus, lists, popovers and hints
  already did. A shortcut made with `registerShortcut`, or a `window` listener that returns on
  `defaultPrevented`, no longer runs on the key that closed a Dialog. A `document` listener
  still hears the key before the overlay does, as it did, and keeps it by marking or stopping it: a panel
  inside a Dialog closes first. A `locked` Dialog keeps the key. A `:modal="false"` Dialog or
  Sheet that prevents its `escapeKeyDown` keeps a key pressed inside it, and passes one
  pressed beside it to the overlay under it, then to the page.
- **An enlarged ExpandableContainer registers no shortcut.** Its "Exit fullscreen" line leaves
  a list you draw from `useRegisteredShortcuts()`; Escape still closes it.
- **The gap from a trigger is one token.** `--overlay-side-offset`, 4 px, spaces a menu, a
  list, a popover and a submenu from what opened them, and `--overlay-side-offset-hint`,
  8 px, a hint. A `sideOffset` on one overlay still wins. A submenu moves from 0 to 4 px off
  its row; the others stand where they did.
- **Every Dialog fits the screen, and a tall one scrolls**, its title, close button and footer
  with it. Its height stops 12 px short of the
  top and the bottom (8 px on a phone), or clear of the notch and the home bar where they
  are larger. It had no limit, and a tall one ran off the screen. `DialogContent`'s `scroll`
  is removed.
- **A Popover is as wide as its content**, up to 21rem. It was 21rem whatever it held.
- **A toast stands over a Dialog that opened after it**, and stays live.
- **A press beside an overlay.** A press on a GlassDock leaves a `:modal="false"` Dialog or
  Sheet open. A press in a native popover or dialog of your own that stands over a modal
  leaves the modal open, and so does one in a popover or dialog raised after a
  `:modal="false"` one opened. A press in the box a live Sheet was opened from (a Dialog, an
  enlarged ExpandableContainer, a native popover) is beside it and closes it, as in 11. In
  Safari it closed on none of those but the popover, since a clicked button takes no focus
  there and the box round it was taken for the trigger. It closes there too now, and Escape
  gives the focus back to the button.
- **An open menu, list, popover or hint closes when the focus leaves for another document:** a
  press in a frame on your page and, in a page that is itself framed, a press outside the
  frame. A framed page can't tell that press from the reader switching to another window or
  application, so that closes it too. `pointerDownOutside` and `interactOutside` fire first,
  aimed at the frame or at the page's root, and preventing either keeps the overlay open.
- **`--overlay-max-block`** is `24rem`; it was `min(24rem, 60dvh)`. A hint on a short screen
  now grows to the room it has. A Command's list keeps the 60 % limit.
- **`--z-toggle`** is `var(--z-max)`, 9999; it was 999.
- **The entrance attribute is `data-glass-reveal`**, `menu`, `tooltip` or `overlay`; it was
  `data-reveal`. A page's own `[data-reveal]` rule no longer reaches glass's overlays.
- **Removed:** `--z-fullscreen` and `--z-index-fullscreen` (the `z-fullscreen` utility),
  `useSpringMount` with its types `SpringPreset`, `UseSpringMountOptions` and
  `SpringMountRef`, and the `vReveal` directive.
