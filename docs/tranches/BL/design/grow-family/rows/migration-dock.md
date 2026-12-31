### A dock that opens into a panel

A round Menu button whose glass becomes the panel, and takes it back. Put the trigger alone in its dock and write
`grow`; without it the panel opens beside its button, as before.

```vue
<GlassDock :collapse="false" class="menu-dock">
  <Popover v-model:open="open" grow>
    <DockTrigger for="popover" aria-label="Menu"><Menu /></DockTrigger>
    <PopoverContent side="bottom" align="end" aria-label="Menu" class="panel">
      <header><h2>Menu</h2><Button variant="ghost" icon-only class="close" aria-label="Close menu" @click="open = false"><X /></Button></header>
      <nav class="list">…</nav>
    </PopoverContent>
  </Popover>
</GlassDock>
```

```css
/* One round 44 px seat with 8 px round it, 60 by 60. */
.menu-dock.glass-dock { --dock-padding-block: 0.5rem; --dock-padding-inline: 0.5rem; margin: 0; }
.menu-dock .dock-trigger { inline-size: 44px; block-size: 44px; padding: 0; border-radius: 50%; }
/* The close is 44 px and 8 px in from the panel's top and end, so it stands where the bars were. */
.panel { display: flex; flex-direction: column; inline-size: min(22.375rem, calc(100vw - 2rem)); max-inline-size: none; padding: 7px 0 0; overflow: hidden; }
.panel > header { flex: none; display: flex; align-items: center; justify-content: space-between; block-size: 44px; padding-inline: 16px 8px; }
.panel .close { min-inline-size: 0; min-block-size: 0; inline-size: 44px; block-size: 44px; padding: 0; border-radius: 50%; }
.panel > .list { flex: 1; min-block-size: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 8px 8px; }
```

- `side` is the way it grows and `align` the corner it shares: from a bottom corner `side="top"`, from a left one
  `align="start"`. The two offsets aren't read.
- A list of commands alone is a `DropdownMenu`, which takes `grow` in the same place. It keeps a line with the button's
  name and a close where the button was.
- A mark beside the dock that the panel covers shows its colour through the glass. Fade it while the panel is open:
  `.corner:has([aria-expanded="true"]) > .mark { opacity: 0; }`.
- A site that wrote its own opening for 11.4.2 (a `clip-path` on `.menu-panel[data-state]`, and `opacity` on
  `.dock-plate`) deletes those rules.
- `grow` is on `Select` and `Dialog` too, and a `Dialog` or an `ExpandableContainer` with an `origin` now opens as the
  thing that was pressed and goes back into it, with nothing to write.

