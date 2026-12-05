# Four designs to see before any code

Mike, here are the four designs you asked to see before anything is built for the next glass minor: the discrete slider, the Blob's body, the thin line on a colour slider, and haptics. Each has a small page you can open and use, and each ends in one question. None of the four gets built until you've said yes to it. Each question has a default, and that's what gets built if you say yes to a design without answering its question.

The pages are files, so open them in a browser. They're stand-ins drawn from glass's own values: they show shape and motion, not the shipped components. Each one has been run in headless Chromium with nothing on its console. None has been in Safari or on a phone yet.

## 1 The discrete slider

`/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/design/b22/discrete-slider/mock.html`

Your note on color was "thicker and shorter, with its stops shown as dots (discrete values)", wherever a slider is discrete. The page opens on the "Colors" count drawn that way. Right under it is where it came from: the thin, full-width slider you were looking at on 23 November, the stand-in color has since built out of glass's own parts, and glass's version beside them. Under those are two frames of the ChatGPT app's slider, since that's the one you named for the grow on use, and it's short and thick with a dot at every stop.

For every slider with 16 stops or fewer, glass would draw it 8 px thicker than its size, make it as long as its stops and no longer (a stop every 20 px at the middle size, so twelve stops come to 248 px), put a dot on each stop the value hasn't reached, and rest the fill's end only on a stop. It still grows when you use it and it still has no knob. A site that wants one of its sliders left as it is sets a single prop. Atlas asked whether the same form can run a row's full width with its year labels under it, and it can; that's on the page as well.

**The question:** should the stops the fill has already passed still show as dots? The references part here. iOS 27's slider swallows each dot as its pill reaches it, and color's stand-in does the same, so a slider at its last stop shows no dots at all. The ChatGPT app's slider keeps them, lighter, inside the fill, so every stop shows at every value. The page has both, side by side, under "The one choice left".

**If you say nothing:** the fill swallows them, as iOS 27's slider and color's stand-in do.

## 2 The Blob's body

`/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/design/b22/blob-body/mock.html`

You asked for the hero to be "more substantial, larger satellites, less jittery", and on 9 November for the satellites and the goo to be "more pronounced, less shaded". Going through it turned up three things.

The first is the jitter. Two faults were already fixed for 11.2.0. Reading the film from that work frame by frame, I found a third: the body's breathing loses its place every time the Blob's mood changes, which is whenever the pointer comes over it, on every click and at every split, and it gets worse the longer the page has been open. That's a bug, so I've written it up to be fixed as one, and it doesn't need your word. On the page, move the pointer over the left pane to see it; the page can draw it stronger than the film of the real hero shows it. The right pane is the same Blob without it.

The second is the satellites, which are painted a good deal smaller than their number says. color raised them after your note, and what's drawn is still a bead 11 px across on a 180 px Blob. The design draws them 18 px across and brings their orbit in a touch, so they're cut at the edge of the hero's box less often than they are now. The cost is that a bead stands free of the body about half as often as it does now, by the page's own arithmetic, and hangs on a neck the rest of the time. The body keeps the size color gave it after your note, which is as much as its box holds with satellites that large.

The third is the colour. The body is painted from only the first four fifths of its palette today, which pulls a green hero's hue about 8 degrees off the green you picked. The design paints the whole palette, and that brings the hue to within 3 degrees. The body will still read lighter than your swatch, because color's palette for the hero climbs from the colour you picked toward a lighter one.

**The question:** should the hero keep splitting a bead off about every half minute at rest, as your 9 November note set it? The splitting was never the jitter, so I'd keep it, and redraw each split so the bead tucks in, pulls away on a neck that thins until it parts, and settles once.

**If you say nothing:** it keeps splitting as often as it does now.

## 3 The thin line on a colour slider

`/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/design/b22/spectrum-line/mock.html`

You said the slider thumbs shouldn't be full circles, and you said yes to a thin capped line for colour ramps. The page shows it on four ramps laid out like color's L, C, h and alpha: a slit the height of the ramp where the ring was, which thickens under the pointer and grows a little while you hold it. It stands a whole ramp tall at both ends, which was the part still open. It's color's own little needle, the 1 px one inside the ring today, made the whole mark.

Two cautions. I couldn't open the study page where you saw the line you said yes to, so this is drawn from your words and isn't a copy of that frame. If that frame dimmed or hid the ramp past the value, this one differs: I've left the whole ramp showing, since those are the colours you're choosing among. And three of the four rows show the line in glass's own colour, the page's, which is faint on a mid-toned ramp in the light theme (between 2.1 and 2.6 to 1 on the hue ramp), as the ring's edge is today. The L row is inked the way color inks its ring.

**The question:** is this the line you meant?

**If you say nothing:** the ring stays in 11.4.0, and the line waits for the minor after you've looked at it.

## 4 Haptics

`/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/design/b22/haptics/mock.html`

You asked for haptics in every element, with no shortcuts, so here is what a web page can really reach. On an Android phone in Chrome a page can run the motor: on and off times, with no say over strength. On an iPhone a page can't reach the motor at all. The one exception is a real switch control, which ticks by itself when you flip it.

One library borrows that tick for other controls by hiding a switch behind them. By that library's earlier note Apple closed the trick in iOS 26.5. Its current release does it another way, with a see-through label over the control that hands your own tap to the hidden switch, and it no longer says which iOS versions it works on. Nobody here has tried it on a phone, so the page has a button marked "A borrowed tick" that does the same thing, for you to tap on your iPhone. If it ticks, the trick still works. If it doesn't, that isn't proof it's closed, since the button is my own build of the trick and not the library's code.

The design is one facility in glass with six short patterns: a selection, a drag's stop, a light and a medium press, success, and warning. Each fires once, when a control commits, on every interactive part, so a site has it by adopting glass and has one switch to turn it off. Where there's no motor in reach, the control's own motion is the answer, and there's a sound to stand in, off by default. The page draws each pattern as you press things, vibrates on an Android phone, and has a real switch on it for your iPhone.

Before any of it is built, the six lengths get tried on a real Android phone, and a painted glass Switch gets tried on your iPhone to see whether it can keep the system's tick.

**The question:** if the borrowed tick still works on your iPhone, do you want glass to use it? It would give an iPhone a tick on buttons, tabs and menu rows, and nothing on a drag. It leans on a side effect Apple has already closed once, and it lays a hidden control over every control it serves, which is the kind of workaround your own rule turns down.

**If you say nothing:** glass doesn't use it. An iPhone gets the system's tick on a real Switch and nothing else, and sound stays off everywhere unless a site turns it on.
