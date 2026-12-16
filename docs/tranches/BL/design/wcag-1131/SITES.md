# What each site sees

Hi all,

This is about six colour fixes coming in glass-ui 11.3.1, a patch on 11.3.0. Each one
brings a piece of text or an edge up to the contrast WCAG AA asks for. Nothing is removed
or renamed, and no size, corner or motion changes. I read every figure below off drawn
pixels, in Chromium and in WebKit, in light and in dark, with a mouse and with touch.

- **The selected segment of `SegmentedTabs`** draws a 1 px edge where it drew its lit
  rim, in your `--foreground`: at the rung a checkbox draws its edge with in dark, and a
  darker share of it in light, because a light glass Dialog's plate is darker than your
  page. The selected pill stood off its track by its fill alone, 1.0:1 to 1.6:1. With the
  edge it stands at 3.3:1 or more in light and 4.0:1 or more in dark, on a page, a card
  and a glass Dialog. The pill keeps its size and its label, and the underline variant
  doesn't change.
- **A `DataTable`'s header cells and its phone-card labels** draw the strong muted ink.
  The header row is the desktop table's header too, so desktop table headers get a little
  darker as well. A column's `headerClass` still sets its header's colour, and a rule in
  your own stylesheet that colours the header cells still wins, so those headers keep
  your colour.
- **Placeholders.** The placeholder of `Input`, `Textarea` and `NumberField` draws
  `--on-glass-muted`, the muted ink made for the field's own fill, where it drew whatever
  muted ink the surface around the field had. It reads 5.6:1 in light and 6.0:1 in dark,
  resting, hovered and focused. A `Command` whose input is a field (a `Command` outside a
  `CommandDialog`) draws the strong muted ink of the surface it sits on, since its fill is
  see-through. A `CommandDialog`'s input doesn't change.
- **The error red is darker in light.** `--destructive` is now `oklch(0.48 0.19 27.5)`,
  the same hue a step down from `hsl(0 72% 50%)`. A field's error line read 3.6:1 on a
  glass card and 3.3:1 in a popover. It now reads 4.6:1 or more on a page, a card and a
  popover, on glass's paper and on a warm cream one. Everything glass draws in the red
  takes the darker one: the destructive `Badge`'s fill, where the cream label goes from
  4.7:1 to 6.9:1; a destructive `Alert`'s glyph; a destructive `Toast`'s tint, rim and
  glyph; a destructive `Button`'s plate and edge; and the red words of a quiet or text
  `Button`. Dark is unchanged. If you set `--destructive` yourself, this part doesn't
  reach you.
- **A destructive `Button` in the secondary (the default) or primary emphasis** drew its
  words in the red over a plate tinted with that same red. They read 1.4:1 to 3.3:1 in
  light, and in dark they fell to 3.6:1 when hovered on a dark paper. Now its words draw
  your page's ink in light, and in dark the red 30% of the way to that ink, which is what
  a quiet destructive `Button` already draws while it's hovered. They read 4.7:1 or more in
  light and 4.5:1 or more in dark, at rest and hovered, on a page, a card and a glass
  Dialog, at glass's own veil; a deeper veil darkens that plate (atlas, below). The plate
  and its edge stay red, so the button still reads as the dangerous one. Quiet, text and
  chromeless destructive buttons don't change.
- **A light glass Dialog keeps its own red.** Its plate sits over the scrim, so it's
  darker than your page, and glass already gives it a deeper muted ink. It now gives it a
  deeper red beside that, `oklch(0.36 0.13 27.5)`. An error line there read 2.3:1 and now
  reads 5.4:1. The firm plate a Select or a dock menu takes on a phone does the same.
  Because the Dialog sets this red on itself, it also covers a `--destructive` you set on
  your root, wherever glass reads `--destructive` inside it. A colour your own rules set
  on an element, such as a button's plate or words, stays yours. If you'd rather keep
  your own red in a light Dialog, set it on `[data-slot="dialog-content"]` as well, and
  check it holds 4.5:1 there.

I found three things this patch doesn't fix. A light glass bottom `Sheet` under the
default scrim, over a blank page, is a dark grey plate: its title reads 3.9:1, an error
line 1.6:1, a selected segment's edge 2.0:1 to 2.4:1 and a destructive button's words
2.2:1 to 3.0:1. Under the strong scrim everything there holds except an error line, at
3.9:1. Both need a change to the sheet itself and go into 11.4.0; until then, a light
glass Sheet over a plain page reads better under the strong scrim. The third is a card or
popover that sits on a tinted plate rather than on the page: an error line there reads
4.1:1 in the card and 3.8:1 in the popover, up from 2.8:1 and 2.6:1, still short of
4.5:1.

## Site by site

I read each site at origin/master unless I name another line, for `SegmentedTabs`,
`DataTable`, the fields and `Command`, field errors, destructive buttons, badges, alerts
and toasts, glass Dialogs, and anything you set on `--destructive`, the muted inks,
`--on-glass-muted`, `--input-on-glass` or a placeholder. Nobody has to change anything
for 11.3.1. Where a line below says how to keep something as it is, that's only if you'd
rather.

- **atlas** (your line of 15 December, on glass 11.3.0; your July master is on glass 4.2.0
  and 7.0.0 and sees none of this). I read these with your own colours, veil and paper
  plates over glass. The year scrubber's `SegmentedTabs` gets the edge: the chosen pill
  reads 3.3:1 or more against its track, in a glass card on your data plate too, and
  4.4:1 or more in dark. The source browser's and data viewer's `DataTable` headers
  darken. Your plate table is different: its own `thead th` rule reads
  `var(--muted-foreground)`, and that rule now wins over glass's header colour, so the
  plate table keeps your muted ink in its header. On a ground like your data plate
  (`#e5dbd1`) that ink reads 3.4:1 in a header and glass's strong one 4.6:1, so I'd point
  that rule at `var(--muted-foreground-strong)`, or drop its `color` and let glass's
  stand. You set `--muted-foreground` at your root but not `--on-glass-muted`, so glass's
  field placeholders outside a glass card move from your muted ink to glass's on-glass
  one (inside a glass card they already draw it). In dark on your paper that takes them
  from 4.35:1 to 6.0:1, the reading your audit flagged. The dock's search is a
  `CommandDialog`, so its placeholder doesn't change. Nothing of yours draws the error red
  today. You don't set `--destructive`, so whatever does will get the darker red: an
  error line reads 6.6:1 on your paper where it read 4.47:1, and 4.6:1 in a glass card on
  it where it read 3.2:1. In a glass card on your data plate it reads 3.8:1, up from
  2.6:1 but still short of 4.5:1, so a field error in a card there needs another look
  before that audit row is green. Your veil is deeper than glass's (0.18 in light, where
  glass's is 0.14), so a glass card's plate is darker, and so is the red-tinted plate of a
  destructive `Button` inside one: its words would read as low as 4.49:1 at rest and
  3.3:1 to 3.9:1 when hovered there. On your paper they read 4.9:1 or more, and in a
  Dialog 7.5:1 or more, so that's where a destructive `Button` belongs. The segmented,
  placeholder and red-on-paper rows should read green once you take 11.3.1, and the table
  row once the plate table's header rule reads the strong ink.
- **value.js** (29 November, on glass 11.1.0, which you pin, so all of this arrives when
  you move to 11.3.1). The admin names, gradient and mix source `SegmentedTabs` get the
  edge, drawn from the `--foreground` your panes seat, so it follows your certified ink.
  Your panes, floating plates and dialogs set `--on-glass-muted` to the same ink as
  `--muted-foreground`, so placeholders there look as they do now. Your panes and dialogs
  set their own certified red, and your dialog rule outranks glass's new Dialog red, so
  you keep yours. Your delete buttons in the palette panes and the admin panels are
  destructive `Button`s in the default emphasis, so in light their words become your
  panes' ink over the red-tinted plate, and in dark your red drawn 30% toward that ink.
  The colour input's "not a valid color" badge and the palette-service toast sit outside
  your panes, so they take glass's darker red in light, and the badge's label reads 6.9:1.
- **keyframes.js** (4 December, on glass 11.1.0, pinned). The easing catalogue's family
  filter and the channel controls get the edge. The "Clear all" item draws the darker
  red, and on a phone, where the dock's menu sits on the firm plate, the deeper one. The
  confirm's "Clear & reload" button is a primary destructive `Button`: in light its words
  become your ink over the red plate, and in dark a lighter red. Your error toasts (a
  failed copy, and CSS that won't format or compile) take the darker red in their tint,
  rim and glyph.
- **fourier** (28 November, on glass 11.1.0, pinned). The equation mode toggle and the
  gallery's `SegmentedTabs` get the edge. The expression field's error line draws the
  darker red. The paper search's `Command` sits in a plain `Dialog`, so its input is a
  field; in a light glass Dialog the strong muted ink is the Dialog's own deep muted ink,
  so it reads as it does now, 6.1:1. The confirm dialog's button and the admin user
  list's and gallery's delete confirms are primary destructive `Button`s, so in light
  their words become your ink over the red plate and in dark a lighter red. A gallery
  card's quiet delete keeps its red words, a shade darker in light. Your destructive
  toasts take the darker red. In your end-to-end contrast pairs, the delete badge's label
  goes from 4.7:1 to 6.9:1. The gallery search bar's comment says glass's placeholder reads
  `--muted-foreground`; it now reads `--on-glass-muted`, which you don't set.
- **Home Assistant** (`hassio-config` at HEAD, 15 December, on glass 11.2.1; I read HEAD
  because that's the line you deploy). Your theme is generated from glass's published
  tokens, so when you take 11.3.1 and run `npm --prefix frontend run theme`, the light
  `l-color-destructive` becomes `oklch(0.48 0.19 27.5)`, and the theme-drift check will
  ask for that run. Home Assistant's own error colour and the lock states that read
  `--destructive` (unlocked, open, jammed) darken with it in light. Your "No response"
  and "No location" chips are destructive `Badge`s: their fill darkens, which stands
  further off your light tile than the 3:1 your comment notes, and their cream words go
  from 4.7:1 to 6.9:1. The schedule figure's Rings and Lines toggle gets the edge.
  Placeholders draw your `--on-glass-muted` on your `--input-on-glass`, both taken from
  glass, so they read 5.6:1 in light. In light your glass Dialog sheets set the deeper
  red on themselves, over your theme's red, as they already do with the muted ink.
- **daraksha** (14 December, on glass 11.1.4). Your contents finder is a `CommandDialog`,
  your dialogs and sheets are opaque, you use no `SegmentedTabs` or `DataTable`, and I
  found no glass part of yours that draws the red. Nothing changes.
- **gaggle** (the dashboard at HEAD, 16 December, on glass 11.0.0). Only the sends
  drawer's Sheet, with no field errors and no destructive buttons. Nothing changes.
- **The wedding site and the admin** (`refine`, 15 December, on glass 11.2.2). I read the
  admin with its own stylesheet over glass. The chosen tab in the admin's tabs gets the
  edge. In light the gold pill stood off its track at 1.2:1 to 1.4:1, and with the edge it
  reads 6.5:1 or more, on the page and in the reply editor's Coming and Not coming. In
  dark your gold rim already set it off at 3.2:1 to 3.8:1. Glass's edge shows through that
  rim, so the rim reads a little lighter, 5.3:1 or more. You set `--destructive` to your
  `--alert` at the root, so the darker red doesn't reach your alerts, toasts, the reply
  card's quiet Remove or its "Not coming" badge. The remove-reply confirm is a light glass
  Dialog, where glass now sets its own red. Your rules set the Remove button's plate
  (`--glass-capsule-fill: var(--alert)`) and its words (`--button-ink: var(--on-solid)`)
  on the button itself, so both stay yours, at rest and hovered. Only the button's 1 px
  edge reads glass's red there, so in light that hairline turns from your rose to a
  darker, browner red on the rose plate. To keep it rose, set `--destructive:
  var(--alert)` on `[data-slot="dialog-content"]` too. The confirm's error line reads your
  `--alert` directly, so glass's red doesn't reach it, and it needs nothing: your white
  veil keeps the Dialog's plate light, and the line reads 6.6:1 there in light and 7.0:1
  in dark. In dark nothing in the confirm changes. The number field on a message card
  sits in a glass card, which already gives its placeholder glass's on-glass muted ink,
  so it doesn't change either. The RSVP form's fields show no placeholders and use your
  own note for a missing answer, so the form doesn't change.
- **slides** (`npig`, 9 November, on glass 10.1.4) and **Packboard** (3 November, on glass
  10.1.3). You're on glass 10, so none of this reaches you until you move to 11.3.1. When
  you do, Packboard's sort, audience and profile toggles get the edge, its Remove buttons
  (quiet and text ones) and toasts draw the darker red, and the deck gate's field ring in
  slides draws the darker red in light.

Thanks,
Mike
