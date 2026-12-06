# Notes to the sites, for glass-ui 11.2.1's controls

Each note goes to its site as written below.

## gaggle (the student safety dashboard)

Hi,

You wrote that DarkModeToggle dropped the pointer and blur handlers of anything wrapped around it, so a tooltip trigger set straight on the toggle lost its focus-opened tooltip, and the dashboard wraps the toggle in a span to get its explaining hover back.

In 11.2.1 the toggle merges those handlers with its own press instead of writing over them. Yours run first, then the press, for all eight: pointer enter, down, up, cancel and leave, key down and up, and blur. A `TooltipTrigger as-child` placed directly on the toggle now opens on hover and on keyboard focus, so the span can go when you move to 11.2.1. The press itself looks and feels the same.

Thanks,
Mike

## daraksha

Hi,

The portraits page windows its PagerDots on narrow screens (`window-fit` 3 or 5). In 11.2.1, when that window slides, each dot carries on from where it is drawn and moves the way the window moves. Before, every dot jumped a dot's width past its new place and drifted back, and a second hop made while the first was still moving stalled some dots while the rest went on. A dot that enters the window now slides in from just past its edge. If the rail's edge cuts that dot in a way you don't like at 390 px, send me a frame and I'll look at it.

Two smaller changes reach every Slider. A right or middle press on a slider, or a Control-click on a Mac, no longer moves its value; a listener of yours that hears `pointerdown` on the way back up from a slider (the bubbling phase) no longer hears such a press on it, while a capture listener and `contextmenu` still do. Your dock scrubs listen in the capture phase, so they are unaffected. And on a touch screen that also hovers, a finger's tap leaves no hover paint on the slider until a mouse or trackpad moves over it.

Thanks,
Mike

## atlas

Hi,

I couldn't find the words of your ask about the segmented tabs' option radius, so here is what I measured, and a question.

On a fine pointer, a strip wider than 20rem takes the bar shape: the options and the pill have 12 px corners on a 35 px tall pill, so they read as rounded rectangles, and the track is concentric at 16 px. A narrower strip keeps the capsule. On a coarse pointer the options are 44 px tall with 22 px corners, which makes them capsules, with the track at 25 px. Every option's own corner (the hover, press and focus box) matches the pill's in each case, in Chromium and WebKit.

Is the ask that a wide strip on a fine pointer should keep capsule options, or is it something else about the corners? If you can point me at the screen and the frame, I'll take it from there.

Thanks,
Mike

## scaena

Hi,

Scaena still installs its vendored 8.0.3 build of glass-ui. Here is where each fix in that build stands in the registry releases, so you can decide when it can go.

The press on the active tab staying put, a press with no movement closing its gesture, Collapsible's uncontrolled state, the tabs' touch floor and the Web Bluetooth types are all in 11.2.0. The other two land in 11.2.1: the Input `enterkeyhint` typing for Vue 3.5 releases before 3.5.25, and a fling on a dragged tab pill giving way to a newer choice made while it is still flying. A click on another tab during the fling, or a model change from your own code, now wins, and the pill goes there. It needs nothing new from you: the tabs read your model as they always have.

So the vendored build can go once you're on 11.2.1. Moving from 8 to 11 is a bigger step than these fixes, so the migration notes between the two are worth a read first.

Thanks,
Mike

## fourier

Hi,

The gallery fills InfiniteScroll's `loading` slot with a skeleton row for the next page, and gives it `w-full` because the loading row used to centre whatever it held at its narrowest width. In 11.2.1 a block in that slot takes the list's full width by itself, and the row no longer pads it 16 px above and below; only the default ring keeps that spacing. So `w-full` can stay or go, and your row's own `pt-3` alone sets its gap from the cards above, the same gap the grid puts between its rows. The first page's placeholders inside the grid are untouched.

Thanks,
Mike

## The wedding tracker

Hi,

A primary Button whose fill a site sets through `--glass-capsule-fill` now answers a hover in light, the way it already did in dark: its fill steps 8 % toward the foreground. The tracker's own hover rule, a step lighter over 200 ms, still wins over glass's, so nothing changes for you unless you remove that rule to take glass's step instead.

Thanks,
Mike
