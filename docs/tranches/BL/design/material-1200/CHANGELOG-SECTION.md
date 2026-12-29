# The 12.0.0 section's lines from this lane

They go under `## 12.0.0`. MIGRATION.md has a step for each name that went.

### Glass and colour

- **Every plate is your card.** A glass surface is `--card` at one alpha a rung, the same in light and
  dark, so a theme sets one colour. In dark, Cards, docks and Dialogs were the page showing through a
  brown tint, and are warm dark cards now. `--glass-veil-ink` and `--glass-veil-base` are gone.
- **Less blur.** The page is blurred by 4, 6 or 8px behind a wash, quiet or resting plate, where it was
  10, 14 and 16, and its colours are left as they are. Menus, popovers, Dialogs, Buttons, fields,
  toggles and a Slider's fill draw no blur at all. MIGRATION.md has the lines that keep 11.5's.
- **One blur, on the plate.** Inside a plate that blurs the page, a second filter sees only the plate,
  so it cost a pass and drew nothing. Rungs inside any plate, a scroll fade or a solid surface draw
  their colour alone.
  `npm run perf:lenses` in this repo opens every page of the demo and names any that comes back.
- **A field shows what is behind its plate.** Its fill is `--glass-well`, the card a tone deeper, a
  little see-through, with no filter of its own. It replaces `--input-on-glass`.
- **`--glass-level` on one surface** thins that surface's blur with its plate. It moved only the plate.
- **Words hold over any page.** Glass's own words, `--primary` and the error red read 4.5:1 or more on
  every plate, light and dark, solid ones too. They hold on the row you are on, highlighted, held or
  marked as the current page, in a menu, a Select's list and a Command, on whatever the list stands
  on: a Card, glass, a Sheet or a Dialog. So does the label of every Button, Chip, Badge and toggle on
  any plate, at rest, focused, hovered and held. On 11.5 `--primary` read 3.8:1 on a dark plate over a
  white page, and a quiet Button that was on and held read 3.9:1 in a dark Popover. In dark `--info`,
  `--success` and `--warning` hold it too. In light those three are for glyphs, and an Alert's, a
  Toast's and a valid field's read 3:1 or more over any page.
- **A field in error keeps its placeholder readable**, at 4.5:1 or more on the page and on every plate.
  It fades to the stronger ink with the red wash.
- **In dark a primary Button stands off further than its secondary**, neutral and red, at rest,
  hovered and pressed, on the page, a Card and a resting plate, over your theme's own page. The red
  one stood off less on 11.5. Over a page that isn't the theme's, a white one under a dark theme, the
  words read 4.5:1 and the red edge 3:1, and which of the two stands off further isn't promised.
- **A Toast leaves without a filter.** It held one at zero for its whole exit, which drew nothing.
- **Deep glass is in order**: a deep menu blurs more than a deep Card, and that more than a deep wash.
- **Edges hold in dark.** A control's edge reads 3:1 or more against its plate in both themes.
- **One track.** A tab strip's and a Slider's track is the same wash of ink in both themes.
- **Selected text** is drawn in the page's ink on a tint of it, on the page and on a plate.
- **More contrast**: the quieter words on glass read 7:1 or more under `prefers-contrast: more`.
- **Reduced transparency**: an Aurora paints the page's ground. It drew the field at full strength.
- **A held dock** opens through its own filter. The two filters it mounted inside itself drew nothing.
- **A Dialog and a Sheet** cast one soft shadow in both themes, without the hard offset stamp. The page
  behind a Dialog dims and stays sharp.
- **`--shadow-card`** is a Card's own shadow and follows no other token.
