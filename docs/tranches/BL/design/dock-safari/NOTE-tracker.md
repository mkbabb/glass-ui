Hi,

Thank you for the frame pass; it matches what I measured. Nothing in NavDock.vue moves the dock. I read your dock as it is now (eight icon seats on a phone, no More, no chevron, the face padded 14 and 10 px, the 24 px lift on touch) from the file and from the live site, which carries the same eight seats.

**Where to put the dock on a phone.** The jump Mike saw is Safari's bar growing: a dock fixed to the bottom of the screen rides up with it as the bar takes its room back. Why the first tap went to Safari and not to the switch isn't something I can settle from here. Apple doesn't document what a tap near the shrunk bar does or how much of the bottom edge Safari keeps for itself, so Mike's phone has to tell us. What I can say is that glass-ui doesn't stand in the way: a first tap on the switch of a folded dock changed the colours every time, 96 of 96 across the two engines I test with, in every width, scheme and motion setting I tried, on 11.1.2 and on the coming fix.

To keep the dock clear of that bottom band, two changes:

1. In `index.html`: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />`. Without `viewport-fit=cover` Safari insets the page itself, and glass-ui's own demo sets it so that `env(safe-area-inset-bottom)` carries Safari's inset. With it the page reaches the screen's edges, so anything else pinned to an edge needs the inset too.
2. In the `(pointer: coarse)` rule for `.hq-dock`: `bottom: max(calc(env(safe-area-inset-bottom, 0px) + 24px), 44px);`

The inset is Safari's own measure of the room its bar takes, updated as the bar shrinks and grows (the same WWDC21 session). The 44 px floor is the smallest hit target in Apple's Human Interface Guidelines, so the dock's lower edge stays at least a full fingertip off the screen's edge whatever the inset reads. Apple doesn't publish the band's height, so the phone check below settles the number.

**The shaking.** That part was glass-ui's: the dock measured itself again on every frame of Safari's bar animation. 11.1.3 stops that, and nothing changes on your side; move to it when it's out.

**The sideways run.** It works with no glass-ui change, and you've already dropped More. The eight icon seats run inside the dock's width cap (`max-inline-size: 100%`), the switch and its separator stay in the persistent end outside the run, and the row scrolls sideways. At 390 the row has 277 px for 416 px of seats, so five show whole and one is cut, and a swipe of 139 px reaches the rest; at 430, six show whole. It settles on an icon's edge, its ends take glass-ui's cut edge while icons are hidden, the switch stays put, and the switch takes a tap after a swipe. Keep `--dock-open-pitches: 1` under `data-sill`: at glass-ui's default the current seat is three seats wide (148 px) and only three show at 390.

One correction to the comment above `.hq-dock__shell`: glass-ui doesn't keep the current seat in view. It scrolls a seat into view when that seat is tapped or reached with the arrow keys, not when the dock opens. So with Checklist current, at 390 or 430 the dock opens with Checklist past the edge, and a swipe brings it in. I've put bringing the current seat into view on open on the list for 11.2.0; until then the comment should say a swipe reaches it.

**The desktop jerk, the up and down, the blur.** What Mike saw at 14:58 and 15:06 was 11.1.1, which grew every seat from 0.82 to full size as it came in and held its box for about 280 ms after the motion before stepping. 11.1.2 took that out. On your live site now, at 1440 and 390, an open or a fold takes 266 to 292 ms, nothing moves up or down, nothing changes size, and there's no step in the last frames. You were right that the counter-scaled layers soften in Chrome: the switch's icon reads 8 to 14 % less sharp on my measure while the dock moves, and a little more on a phone-width Chrome while the row of icons scrolls. The quick fix for it made the leaving face hop 8 to 12 px in the first frame of every open and fold, so 11.1.3 leaves the motion as 11.1.2 draws it, and the softening goes to 11.2.0 with a cure that keeps the first frame still. Safari's engine shows no softening in my tests.

**The folded pill.** glass-ui spaces it the same on both sides of the separator: 8 px from the pill's edge to your face, 12 px from the face to the separator, 12 px from the separator to the switch, 8 px to the far edge. Your 14 and 10 px padding puts the icon and name at the centre of the part left of the separator, to the pixel on the live site, so you can keep it. Against the whole pill they sit 32.5 px left of centre at 390 (30.5 px at 1440), because the switch lives inside the pill. Whether that should change is Mike's call, and there are three ways it could go:

1. As it is: the section centred in its part, the switch beside it.
2. The section centred on the whole pill: about 65 px of empty room on its left, and a wider pill.
3. The switch folded away with the sections: the folded pill is the section alone, centred, and the switch needs the dock open first, which means two taps on a phone.

I'd keep the first. If Mike still reads it as off centre, the switch is the reason.

**Folded on load.** `collapse="closed"` is glass-ui's default, so the dock rests folded on every load with or without that line.

**A check for Mike's iPhone.** I can't drive Safari from here, and the WebKit I test with has no Safari bar, so his phone is the real check. First, two things to note down: the iOS version (Settings, General, About) and the tab layout (Settings, Apps, Safari, Tabs: Compact, Bottom or Top). Then, in Safari:

1. Open tracker.wedding.babb.dev and scroll down until the bottom bar shrinks.
2. Make the first touch a tap on the day-and-night switch. The colours should change and Safari's bar should stay small. If the bar grows instead, Safari took the tap: raise the 44 by 12 and try again.
3. Tap the folded pill to open the dock, then tap the page to fold it. It should grow and shrink sideways only, with no hop up or down.
4. With the dock open, scroll so the bar grows and shrinks a few times, then do the same with it folded. The dock should ride the bar in one smooth motion. A shudder here before 11.1.3 is expected.
5. Swipe the row of icons. It should glide and settle on an icon, and the switch should stay put and still work.
6. Go to Checklist and open the dock. Checklist will start out of view until 11.2.0; a swipe should bring it in.

Thanks,
Mike
