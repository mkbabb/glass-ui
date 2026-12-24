# Letters to the sites: weight, motion and defaults

One letter a site. Each was read at the ref named in LANDING.md.

## daraksha

Hi,

The next glass minor, the one after 11.4.0, takes up three things you asked for, and it changes nothing on your side unless a line below names it.

The surfaces that fade in (your Gloss card's kind of entrance) no longer start wide, squashed and blurred. They rise half a rem and fade. So the `--lq-stretch-*` lines you set in `Gloss.vue` say what glass now does by itself, and you can drop them when you take the minor. Your 4px travel and your own clock still win if you want to keep them.

Page crossings have one clock now, `--route-page-clock` at 370 ms, and what leaves has its own, `--route-page-exit-clock` at 222 ms. Your pages carry their own names and your own 382 ms clock, so your crossing plays exactly as today. If you'd rather follow glass, point `--page-clock` and `--page-exit-clock` at those two and the dock and the pages will still end together. I left the ground's crossing cut as it is, because your comment in `styles.css` leans on it.

Thanks,
Mike

## value.js

Hi,

The next glass minor, after 11.4.0, changes a few looks on color. None of your code has to change.

Titles and headings go to regular weight, and so does `SpaceCode`, since it reads `--type-weight-display`. `ColorNutritionLabel` reads the same family of tokens, so look at that one: if its heavy face was the point, set the weight there. Card titles and everything on `text-subheading` go to regular too, and your badges and the primary Button to 500. The delete dialogs set `font-medium` on their own titles and stay as they are.

The status chip's dot is quieter, about a third of its colour, and an error stays fully red. `--feedback-state-strength: 100%` on the chip brings the full colour back.

In the gradient editor the easing picker draws only the curve you're editing, and `:presets="false"` hides its list, which I think you wanted beside your own catalogue. Every preset in the list now has a small drawing of its curve.

On the search filters and in `SpaceMix`, the words on a toggle that's off are darker in light.

Thanks,
Mike

## keyframes.js

Hi,

Here's what the next glass minor, after 11.4.0, does to the demo. You can take it without touching a line.

Scene swaps get longer and softer. You read `--route-lateral-clock` and `--route-lateral-spring` for your list items, and they go from 210 ms to 370 with the curve glass's other entrances use, so your dock pills and the scene still land together. A swap with `--route-direction: 0` used to happen in place, and now it slides in from the right.

One thing stays as it is: you name the scene in your own CSS and start the browser's view transition yourself, so its box still stretches from the old scene's size to the new one's, now over 370 ms. If you'd like the old scene to stand still while the new one slides over it, run the swap through `routeTransition` with `nav: "lateral"`, the old scene as `source` and the new one as `target`. That's a choice, and nothing breaks without it.

The controls pane feels different under a thumb. Flick it to a stop and it lands there, where it used to run past and come back, and if you let go at its last stop it stays put. In the layer settings, the z-index field grows about 6 % in height while one of its step buttons is held, then settles back. If a test of yours measures that row during a press, that's the 2 or 3 px it will find.

The easing picker drops the faint second curve, draws each preset beside its name, and takes `:presets="false"` where your gallery already does the choosing. If a test of yours counts the picker's strokes, it'll find one.

You already set the display weight to 400. Headings, dialog titles and card titles now match it.

Thanks,
Mike

## fourier-analysis

Hi,

The next glass minor comes after 11.4.0, and you'll mostly notice it in the type. Nothing in your code needs to move.

Every Metric loses its capitals and its bold mono numbers: the label is an ordinary sentence, the number is in the text face with figures that still line up, and the unit sits close to it. Titles, card headings and the configurator's section labels go to regular weight, and badges and the primary Button to 500. Your contrast and readout specs name Metric's parts, so run those first, since a font or weight written into one will be out of date.

The dot on the plot tools' view button is quieter, about a third of its colour. In light, the words on a toggle that's off are darker. Your route changes use the cross-fade, which stays the same, and the configurator keeps its width on either side.

Thanks,
Mike

## atlas

Hi,

You'll see little of the next glass minor, the one that follows 11.4.0, and it breaks nothing.

Your `type.css` sets the three title weights to 600, so your titles stay as you have them. If you'd like glass's new regular weight, take those three lines out. `text-subheading` is your own recipe and doesn't move.

The phone sheets feel different under the hand. Throw the filters or an entity's detail hard at a stop and it lands there, where it used to run a little past, and one let go at its top stop stays where it is. The words on a toggle that's off, in the selection sets and the source browser, now read `--muted-foreground-strong`. Your `color.css` sets `--muted-foreground` without that pair, so those words go from your ink to glass's stronger one. Set the pair beside it if you want them in yours.

Your two number fields in the range facet have no step buttons, so they look and behave as before. `StoryNumeral` sets its own `data-held`, and glass leaves that one alone.

Thanks,
Mike

## sci-report

Hi,

The next glass minor follows 11.4.0 and breaks nothing on your side.

Your two sheets with stops land where they stop. A hard throw used to carry one past its stop and back, and one let go at the top stays there now. A tab flung to the end of its track does the same. The words on a toggle that's off now read `--muted-foreground-strong`, which is darker in light. Where a dashboard sets only `--muted-foreground` to its own ink (the grades tokens and the VFT tokens both do), add the strong one if it has a toggle and you want the words in that ink.

Your titles come from atlas, which sets its own weights, so those don't change. The clock your swaps read, `--route-world-fade-clock`, is still 0.57 seconds, and the tests that hold it will pass.

Thanks,
Mike

## gaggle

Hi,

The next glass minor, after 11.4.0, makes the dashboard quieter, and you don't have to change anything for it.

On the new site, the Metrics lose their capitals, and the numbers leave the bold mono face for the text face, with figures that still line up. That's the look the kit was already reaching for, so any override you carry for it can go. The item, feed and popup sheets land on their stop on a phone, even off a hard throw, and stay there if you let go at the top one. The primary Button on a state plate is a shade lighter, at 500.

Status dots are toned down to about a third of their colour, except errors, on both the old dashboard and the new one. If a lamp of yours needs to shout, put `--feedback-state-strength: 100%` on it. On the old one that's nearly all you'll see, since its display weight is 400 already.

Thanks,
Mike

## Home Assistant

Hi,

When you next move glass forward, past 11.4.0, the tiles pick up a few looks. None of them needs a change from you.

You can delete a workaround, though: a Metric's number is now only as wide as its digits, so the two `min-inline-size: 0` rules on `.metric__value`, in `room.css` and `dial.css`, do nothing any more. The number also moves from the bold mono face to the regular text face, so look at the ring once, because its centre number will have a different width.

Three fields grow about 6 % in height while a step button is held, then settle back: the minutes in the hours form, the fan's "After" minutes and the thermostat's set point. The thermostat's is the big one, so check that its row has 2 or 3 px to spare. The field is only drawn larger, and nothing around it moves.

The phone sheets land on their stop when they're thrown, and one let go at the top stays there. Card titles go to regular weight. The words on a toggle that's off read `--muted-foreground-strong` now, which your colour bridge in `tokens.css` doesn't carry; add it there if they should follow the theme when they aren't on a glass plate. Status dots are quieter, except errors. If the room presence dot is hard to see across the room, `--feedback-state-strength: 100%` on the tile brings its colour back.

Thanks,
Mike

## slides

Hi,

There's very little for the decks in the next glass minor, which comes after 11.4.0, and nothing breaks if you leave it.

Your type sizes and weights are your own, so no slide changes weight. The Unlock button on a locked deck is a shade lighter, at 500. In the parkway deck's guide, the words on the modes that are off read `--muted-foreground-strong`. The deck's theme sets only `--muted-foreground`, so they go from the deck's blue-grey to glass's darker brown in light; set the strong one in `theme.css` if you want the blue-grey back. The turn bank sets its own colours and stays as it is.

The parked briefing deck is the one place with a status dot. If you ever bring it back, that dot will be quieter.

Thanks,
Mike

## wedding

Hi,

The next glass minor, the one after 11.4.0, touches the admin more than the invitation, and it needs one line at most.

In the admin, badges, card titles and the primary Button get lighter, and the status dots on the replies page calm down to about a third of their colour, with errors as red as before. The counts look the same, since you already set their face and weight, and your `min-inline-size: 0` line on them can go because glass no longer holds that width.

On the reply form, the answers a guest hasn't picked change ink. They read `--muted-foreground-strong` now, and `src/styles.css` sets only `--muted-foreground` to your quiet ink. If you want them as they are, add `--muted-foreground-strong: var(--ink-quiet)` beside it, the way the admin already does.

An alert, and anything else that uses glass's fade-in, now rises gently without the little squash and blur it had. The leave you copied into `tokens.css` is your own and stays as it is. I haven't touched anything to do with replies being sent.

Thanks,
Mike

## speedtest

Hi,

You asked for one voice in Metric, and it's in the next glass minor, after 11.4.0. Nothing breaks if you leave your side alone.

The label is a sentence in regular weight, the value is the text face at regular weight with figures that line up, and the unit sits close to it whatever the length, so "18 ms" no longer has a hole in the middle. Any face or weight you still set on a Metric yourself can go, as you said you'd do. I didn't add a mono switch: pass your own `#value` if a number should look like code. Where you swap a value with `metric-swap` it still crosses on your timing, only without the small change of size.

The map's sheet lands on its stop now. A hard throw at the peek, half or full height used to carry it past and back, and one let go at full height stays there.

Titles and headings go to regular weight, and `StatsCards` follows, since it reads the display weight. Your page changes are your own transition, so they don't move. The number fields in the settings and the subnet dialog have no step buttons, so nothing about them changes.

Thanks,
Mike

## parkway

Hi,

The next glass minor follows 11.4.0, and nothing breaks if you leave your code as it is.

You set the display weight to 400 already, so your big type doesn't change. The primary Button goes to 500. The words on a toggle that's off read the stronger muted ink now. You set `--muted-foreground` and `--on-glass-muted` to `--ink-2`, so set `--muted-foreground-strong` and `--on-glass-muted-strong` to it too if you want those words to keep your ink.

Your map's sheet lands on its stop now, even off a hard throw, and stays put if you let go at the top one. A tab flung to the end of its track does the same.

Thanks,
Mike

## gregg

Hi,

Your heat plate, state thread and home strip all use Metric, and the next glass minor, after 11.4.0, changes how it looks. You don't need to do anything.

The labels stop being capitals, and the numbers move from bold mono to the regular text face with figures that line up. Each unit sits right beside its number. If a strip was laid out around the old width, check it once, because a short number now takes less room.

Thanks,
Mike
