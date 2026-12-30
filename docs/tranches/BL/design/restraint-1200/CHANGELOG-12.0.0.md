### The press, the hover and the light

- **A press is tone.** A Button, a menu's row, a Checkbox, a tab, a Chip, a table's header, a
  Timeline's mark and every other control outside the dock step past the hover, and keep their
  size. On most of them the step is a layer in the colour of the words, over the fill and under
  the words, so it shows on a control whose background a site has set as well. A key's press
  shows as a finger's does, and a tap shows for at least 120 ms. Under Reduce Motion the press
  looks the same.
- **A press lets go in WebKit when it turns into a drag.** A control whose words were part of a
  selection stayed pressed until the next press, since WebKit sends no release for a drag.
- **Parts that had no answer to a press have one now**: a Chip, a Select's scroll buttons, a
  Toast's action and its close, a DataTable's rows and sort headers, an Accordion's header, the DarkModeToggle.
  A control you build from `chipVariants({ interactive: true })` presses as a Chip does.
- **Nothing scales under a pointer.** The Slider's growth in the hand, a NumberField's held value
  and a SortableList's lifted row keep theirs, since each follows something you hold.
- **The gleam that followed the pointer is gone**, and so is the still light on a control that is
  on. A glass Button that is on, is the current page or holds a menu open keeps a fill in its
  place.
- **`useLiquidPress`, `vSpecular`, `createSpecularWriter` and `useSpecularTracking`** leave the
  package, with `tap-squish`, `scale-on-hover`, `.glass-specular-track`, `--scale-hover`,
  `--scale-press`, `--scale-press-sm` and every `--glass-specular-*`. `--scale-press-dock` is
  still declared, at 0.96, for the dock's seats.
- **A selected Chip's light dims under a pointer**, the press lies over it, and it comes in over
  200 ms as the Chip is chosen, with no wait. It took longer, after 60 ms.
- **`press` is no longer a spring preset.** `springPreset("press")` throws; the curve
  `--spring-press` stays in the stylesheet.

### Entrances and exits

- **Nothing blurs or stretches as it comes or goes.** A surface fades and makes one movement. The
  tokens that held the blur and the stretch at zero are gone, with `.is-cel`, `--enter-menu-slide`
  and the blur over a dismissed Toast's words.
- A Timeline's detail pane that is replaced part-way through its arrival fades from what it shows.

### Collapsible and Accordion

- **One engine opens and closes them, and a Configurator's sections with them.** A press part-way
  turns the motion round from where it stands; it used to jump to the far end and start again.
- **`CollapsibleContent` holds its slot in a box of its own**, as an AccordionContent does, and its
  `class` lands there, with the scope of your `<style scoped>`. MIGRATION.md has the selectors
  that change.
- **A scoped rule for an AccordionContent's class applies again.** It has matched nothing since
  10.0.0.
- A region with `force-mount` stays closed once it has closed.
- The `--reka-*-content-height` and `-width` variables are no longer written.
