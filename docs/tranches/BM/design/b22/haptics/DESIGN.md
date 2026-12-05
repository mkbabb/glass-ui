# Haptics (O-253)

| field | value |
|---|---|
| seat | B22's design seat (claude-fable-5-2, asserted from its own system identity), 2026-12-04 from 18:21 |
| order | the owner, 2026-11-11: "for all of our sites, see if you can integrate haptics into every element." and "NO shortcuts. Full and grand implementations." (IN O-253; `../ACCEPTANCE.md` D1 to D3) |
| target | additive, a minor. By Q-23 it is built after the owner's word: 11.4.0 if that comes before its lanes are cut, otherwise the minor after (§9, the train row) |
| mock | `mock.html` in this folder, opened in headless Chromium 149 through the guard with nothing on its console (`../shots/haptics-check.json`) |
| not run | any phone. Every platform line in §1 is from the sources it cites, read on 2026-12-04; none is this seat's own reading on a device, and §9 makes that reading the build's first step |

## 1 What a web page can do

| Engine | What reaches the motor | Limits |
|---|---|---|
| Chromium on Android (Chrome, Edge, Samsung Internet, Opera) | `navigator.vibrate(pattern)`: on and off times in ms | on and off only: no strength, no sharpness. Needs a first tap on the page (sticky user activation). Ignored in a cross-origin frame, and it stops when the page is hidden. Short pulses depend on the phone's motor |
| Safari on iPhone and iPad | nothing a page can call. WebKit never shipped the Vibration API and opposes it. One control ticks by itself: a real `<input type="checkbox" switch>` that a finger toggles gives the system's own haptic | the tick needs a real tap (WebKit bug 285120, fixed). The trick libraries used, a hidden switch laid over another control or toggled from script, was reported closed in iOS 26.5 by the library that popularised it (its README at 3.1.1). Read at review on 2026-12-04: that library is at 3.3.0, its README now describes a transparent label over the control whose "label forwards the tap to the switch as a trusted click", and it no longer names an iOS version or a patch. Whether that form ticks on iOS 26.5 or later is unread |
| Firefox | nothing: it removed the Vibration API in 129 | caniuse still lists partial support on Android; the W3C's report says disabled. Unread |
| Desktop Chromium | the method exists and does nothing | no motor |

Sources: the W3C Vibration API implementation report; caniuse and MDN on `navigator.vibrate`; WebKit bugs 259380 (the switch) and 285120 (activation); the `ios-haptics` package's README at 3.1.1 ("this only works on ios 17.4 to 26.4, as apple patched it in ios 26.5"), a single source for that line. At review: the package's `latest` on npm's registry is 3.3.0, and its README on GitHub's main branch no longer carries that sentence.

So the facility is real on Android phones in Chromium, and on an iPhone the web has one haptic, which belongs to a switch. This design builds for the first, uses the second only where the control is a switch, and builds around neither: a hidden switch driven for its side effect is a workaround on a route the platform has been closing, which the owner's own law refuses (D3). Where no motor is in reach the answer is what the control already shows, and sound where a site asks for it (§5).

Added at review. The refusal now rests on the law alone, since the route may be open again in its new form and nobody here has tried it on a phone. WebKit bug 285120 ("haptic feedback for <input type=checkbox switch> should require user activation", resolved fixed) asks only for a user's activation, which a finger's own tap passed through a label has; that fits the library's new wording and is an inference, not a reading. By its mechanism it would serve a tap and nothing else: a switch toggles on a click, so a drag's detents and a slider's stops would stay silent, and each control it served would sit under a label that takes its tap. A law of the owner's is his to waive, so this is the question he is asked (§8), and the mock carries one button built that way so his iPhone can say whether it still ticks.

## 2 The facility

One composable, `useHaptics()`, returning `fire(name)`. Every interactive glass part calls it at its commit, so a site has haptics by adopting glass, and a site's own gesture calls the same function.

- **One opt-out.** `provideHaptics({ enabled, sound })` at the app's root; both take a boolean or a ref, so a site's own setting can drive them. With no provider, `enabled` is true and `sound` is false. A site's settings page binds a Switch to `enabled`; glass stores nothing.
- **Drivers.** Vibration, where `navigator.vibrate` is a function and the primary pointer is coarse (a desktop's dead method is not a motor). Sound, only where the site turned it on. Neither: `fire` returns at once.
- **When.** At the commit, never on the way: a tap's release, a choice landing, a surface opening (the study's law 3). A drag ticks as it crosses a stop.
- **The user's preference.** The phone's own vibration and Do Not Disturb settings govern the motor below the page. Under Reduce Motion the stream of drag ticks stops and a pattern is cut to its first pulse, so a confirmation is still felt and nothing rattles. `enabled: false` silences everything.
- **Limits glass keeps.** At most one haptic every 40 ms, and one drag tick every 60 ms (16 a second). A pattern in flight is not cut by a lesser one: success and warning outrank an impact, an impact a selection, a selection a detent.
- **Bytes.** Not priced. The vibration path is a table and a dozen lines; the sound driver is a dynamic import, loaded only where a site turns sound on. G-4 reads each site.

## 3 The six

The web gives on and off times and nothing else, so each is told apart by its length and its count.

| Name | Meaning | Pattern, ms (on, off, on) | Sound, where on |
|---|---|---|---|
| `selection` | a choice landed | 8 | one tick, 2.4 kHz, 6 ms |
| `detent` | a drag crossed a stop, a mark or an end | 5 | one tick, 3.2 kHz, 4 ms |
| `impactLight` | a press committed | 12 | one tap, 1.6 kHz, 10 ms |
| `impactMedium` | a surface arrived | 18 | one thud, 320 Hz, 24 ms |
| `success` | a task finished | 12, 80, 18 | two taps rising, 1.6 then 2.4 kHz |
| `warning` | refused, or destructive | 24, 70, 24 | two taps falling, 520 then 390 Hz |

These are starting values. A phone with an older rotating motor may not feel a pulse under about 15 ms, so the device reading (§9) sets the floor, and may lengthen `detent` and `selection` together.

## 4 Which controls carry it

| Part | Fires | When | What the eye has, motor or none |
|---|---|---|---|
| Button, DockControl, DockTrigger, icon buttons | `impactLight` | at the click | the press: the plate's tone, or the even shrink to 0.97 |
| Switch, Checkbox, DarkModeToggle | `impactLight` | at the change. On an iPhone the Switch's tick is the system's own, if a painted switch can keep it (§9) | the thumb's glide; the check drawing on; the glyph's turn |
| Tabs, SegmentedTabs, a dock run, PagerDots, radio groups | `selection` | when the choice changes; not on a press of the current one | the mark's glide to the new option |
| Select, DropdownMenu and Command rows | `selection` | when a row is chosen | the row's highlight and its check |
| Slider, continuous | `detent` | on crossing a `marks` value, and on reaching either end | the mark going under the fill; the fill's cap meeting the track's end |
| Slider, discrete (`../discrete-slider/DESIGN.md`) | `detent` | at each stop crossed, by drag or by key | the fill's step to the stop, and its dot going under the cap |
| Dialog, Sheet, Popover, menus | `impactMedium` | once, as it opens. A close adds nothing of its own: the button that closed it has already ticked, and a dismissal by Escape, the scrim or a swipe is silent. The placed row lists close as well; this is the one place the design is narrower, and the owner may widen it | its entrance |
| The dock's fold and its layer changes | `selection` | when a person's press folds it, unfolds it or changes its layer; a dock that folds by itself after idling is silent (added at review, from this section's last line) | the fold; the layer's trade |
| A Sheet's detent | `detent` | when it settles on a new detent | the settle |
| Toast | `success` or `warning` | by its kind, as it appears; a toast of no kind is silent | the toast |
| A destructive confirmation; an invalid submit | `warning` | at the click | the destructive tone; the field's invalid edge |
| Carousel | `selection` | when a new card settles | the dots' worm |

Direct callers: keyframes' orbital drag and value's spectrum drag call `fire("detent")` at their own marks.

**Parts the table does not name yet** (added at review). Read against `src/components` on release/11.2.0, these twelve interactive parts have no row: accordion, collapsible and expandable-container; chip and toggle-group; number-field; sortable-list; deck; data-table; timeline; easing; configurator. Each takes the row of its kind, and the lane names each part's moments before it is wired (§9, step 3):

- a part that opens and closes in place is the dock's fold: `selection`;
- a toggle is the Switch's: `impactLight`;
- one choice among several is the Tabs': `selection`;
- a stepped value is the discrete Slider's: `detent` at each step and at either end;
- a row that is lifted, carried past its neighbours and set down: `impactLight`, `detent` at each neighbour passed, `selection`;
- a card that settles is the Carousel's: `selection`.

The order asks for every element, so the lane does not close with a part unread.

Not carried: hover, focus, scroll, typing, and anything that plays without a person's action. A haptic answers a hand. A Toast is the one part that may fire later than the hand, since it reports the end of a task a person began (added at review; the table's Toast row and this line disagreed).

## 5 The stand-ins, where no motor is in reach

- **Sight.** Nothing is added. Each moment in §4 already has its tween under the motion law, named in that table's last column. That is the answer on an iPhone and on a desktop, and it is the same answer everywhere else. A second visual mark for a haptic would be an ornament with no state of its own to carry (`restraint.md`, marks for one state: 1).
- **Sound.** Off unless a site sets `sound: true`. Six short voices built in the page with Web Audio, no file to fetch, each under 25 ms and about 24 dB below full scale. The audio context is made on the first gesture after sound is on. Reported, not read here: an iPhone's ring switch mutes Web Audio.

## 6 Reduced motion

Covered in §2: no drag ticks, each pattern's first pulse only. Sound follows the same two rules.

## 7 What it keeps, and what it changes

**Keeps:** every control's behaviour and markup. No visual changes.

**Changes:** on an Android phone in a Chromium browser, glass's controls vibrate at their commits from the minor that carries this, unless the site turns it off. That is a changed default, so a minor, and each site's note says how to turn it off. Two names are added: `useHaptics` and `provideHaptics`. Nothing is removed.

## 8 The one question for the owner

Changed at review. Whether glass should borrow the switch's tick for its tap controls on an iPhone, if the mock's button shows his iOS still allows it. Default: no. It is a workaround on a route Apple has closed once (§1), it serves a tap and never a drag, and it lays a hidden control over each control it serves. Without it an iPhone gets the system's own tick on a Switch and nothing else.

The design's first question, whether an iPhone should get the sound stand-in by default, keeps its default and is no longer asked: sound stays off everywhere unless a site turns it on.

## 9 The train row, and the build's order

Proposed for `BL/driver/RELEASE-TRAIN-PLACEMENT.md`, in place of F-35's line:

> | F-35 | Haptics: `useHaptics` and `provideHaptics`; six patterns on the Vibration API where a phone has it; sound off unless a site turns it on; fired at each control's commit (B22's `haptics/DESIGN.md`). First a device reading, then the facility, then the parts. Built after the owner's word. | O-253 | a new lane, `haptics`: 11.4.0 if his word comes before its lanes are cut, otherwise the first minor after |

The lane's order:

1. **A device reading**, before any code. On an Android phone in Chrome: which of the six a hand can tell apart, and the shortest pulse it feels. On an iPhone at iOS 18, 26.4 and the current release: whether a real switch input that glass paints (its own drawing over the native control) still gives the system's tick to a finger's tap. If it does, glass's Switch takes that construction in every engine, with no second path. If it does not, an iPhone has no haptics from a page, and the notes say so. Added at review: on the same iPhone, whether a tap passed to a hidden switch by a label over another control still ticks (the mock's "A borrowed tick"), which is the fact §8's question turns on.
2. **The facility** and its provider, with a unit test of the limits (the two rates, the ranks, Reduce Motion, the opt-out).
3. **The parts**, one commit each, in §4's order, each with a cell that counts its `fire` calls: one per commit, none on hover, none on a pressed current tab.
4. **The sites' notes**, with the opt-out and the sound switch.

## 10 What the mock is and is not

It runs the vocabulary, the two limits and the ranks as written above. Its first object is the six patterns drawn to time, two pixels to the millisecond: a bar is the motor on, a gap is the motor off. Each row is a button, and the row that fires lights its bars in time, whether its own press fired it or one of the five controls under it did, since a reviewer on a desktop has no motor. On an Android phone in Chrome it vibrates. Its switch is a real `<input type="checkbox" switch>`, left as the browser draws it where the browser draws a switch (Safari), so an iPhone gives the system's tick there; elsewhere the page draws one over a checkbox. Its sound is the six voices above. It is not glass's parts, and it has not been held: no pattern here has been felt on a device.

Changed at review (2026-12-04; `../REVIEW.md`): a row "A borrowed tick", a button under a transparent label tied to a hidden switch input, for the owner's iPhone to answer §8's fact (the construction is this review's own and not the library's code, so a tick shows the route open and no tick does not prove it closed); under Reduce Motion the tab's mark and the switch's thumb dip (out, across while hidden, in, 100 ms each way) where both cut; the solid button's press is the even shrink to 0.97 on the press clock, where its opacity changed in one frame; a row's lit mark goes when its bars have played, so a change of Reduce Motion no longer replays them; a press on the theme toggle tweens every colour; on a finger the page's buttons are 44 px tall.
