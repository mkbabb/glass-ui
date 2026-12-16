# A slider value written from outside glides, in 11.4.0: the sites

Read 2026-12-16 by the build seat, round 1 between 04:30 and 04:45, again in round 2 at 06:25 and in round 3 at 09:10, each site read-only at the ref in the table with `git log`, `git grep` and `git show` (`tools/sites.sh`; its output is `readings/sites.txt`, `readings/r2-sites.txt` and `readings/r5-sites.txt`, the same refs each time). Nothing was changed in any of them. Each ref is the clone's own remote-tracking ref; nothing was fetched.

What every site sees: a value the page writes into a glass Slider now glides there instead of landing on the frame it arrives. The slider tells a set from a stream by the time since the page's previous write, and needs no prop.

- **A set** is a value written after a moment's quiet (400 ms): a preset, a reset, a typed number, a link restored. It glides 200 ms on the present spring, which comes to rest at the value without passing it, so a set to an end never runs past the track.
- **A stream** is values written less than 400 ms apart: a clock, a linked control under a drag, a device reporting as it moves. Each value glides on a straight line over one and a half times the stream's interval, up to 200 ms; the interval is the longest of the stream's recent gaps, coming down an eighth of the way when a gap is shorter. Values less than 200 ms apart keep the thumb moving between them, and it trails the stream by about one and a half gaps. Values 200 to 400 ms apart each glide 200 ms, and the thumb rests until the next one.
- **A clock that writes every frame** no longer lands each value on its frame: each value glides over a frame and a half, so the thumb trails the clock by a frame and a half on a steady display (25 ms at 60 Hz, 12.5 ms at 120 Hz) and moves on every frame. A missed frame or a change of pace no longer holds the thumb a frame and then jumps it.
- **A stream that starts while the thumb is still** (Play, a resume after a pause, the release of a scrub while a clock runs) is met within 200 ms of its first value, on an eased turn that speeds the thumb up into the stream. That holds whether the first value came after 400 ms of quiet or sooner.
- **A value written mid-glide** turns the glide from where the thumb is drawn, and the glide ends no sooner than it would have, except for a value written back to where the running glide set out from: the browser reverses a transition at the speed it went, so that glide returns sooner.
- **A site rule that sets `transition` on `.slider-thumb` or `.slider-range`** replaces glass's list for that part, and glass's list is what carries the glide: `translate var(--slider-step-duration) var(--slider-step-curve)`. Without that entry the part lands on every value, as before. Two sites carry such a rule (value.js and the atlas repository's /eddiediff), and their letters say what to change.

The slider's own hand works as before: a drag follows the finger, and a key step or a press on the track travels on the spring. Under Reduce Motion a set takes the short 100 ms clock and a stream's glides stop at 100 ms.

| Site | Read at | glass there | What writes a slider's value | What it sees |
|---|---|---|---|---|
| keyframes.js | `origin/master` `fae4b7c4` (Dec 4) | 11.1.0 | the transport's `[t]` (`TransportScrub.vue:17`), which its ticker writes every frame while the group plays (`:63`) and for 30 frames after a move while paused (`:50`); the ribbon's `[currentT]` (`PlaybackRibbon.vue:74`); the layer weight, disabled while a spring drives it (`LayerConfigPanel.vue:155`, `:163`); the spring scene's parameters under its presets (`SpringPhysicsFacet.vue:144`) | After Play, and after a scrub released while playing, the thumb sets off from rest and meets the clock within 200 ms, then trails it by a frame and a half, moving every frame. A loop's wrap sweeps back over a frame and a half. A move while paused (a reset, a step) glides 200 ms. The spring-driven weight follows its spring a frame and a half behind. A preset glides each parameter there. No site rule on the thumb or fill |
| fourier | `fourier-analysis` `origin/master` `8fa4188` (Nov 28) | 11.1.0 | the timeline's clock, rounded to its step before it is written (`FourierTimeline.vue:107-112`, `:222`), so it changes only when the clock crosses a step; the picture's strength (`AnimationControls.vue:362`) and the parameter rows (`SliderControl.vue:187`) | The timeline slides where it stepped: a sweep of N seconds writes 100/N values a second, and each glides over one and a half of its gaps, up to 200 ms. The thumb keeps moving between steps on a sweep under 20 s; from 20 to 40 s each step glides 200 ms and rests; slower than 40 s each step is a set. A sweep of about 2 s, which changes the value on five frames in six, moves on every frame where it now holds one frame in six. The rows glide to a value the page sets. No site rule on the thumb or fill |
| value.js and color | `origin/master` `b447e4304` (Nov 29) | 11.1.0 | the channel sliders read the colour (`ComponentSliders.vue:70`, `sliderValue` `:140`); the scene and workbench sliders read their configs | The channel thumbs' own rule (`ComponentSliders.vue:380-399`, unscoped, so it reaches every `.channel-slider` thumb) replaces glass's list and leaves out `translate`, so the channel thumbs keep landing, on key steps too, while their fills glide. With the entry added, a typed colour, a pick or a space switch glides each channel 200 ms, and a drag elsewhere feeds them a stream that glides. The scene and workbench sliders glide as they are |
| daraksha | `origin/master` `33b37e7` (Dec 14) | 11.1.4 | the name's time and the figure's terms (`NameDock.vue:113`, `PortraitsDock.vue:90`), each written by `useScrubbed` (`src/shell/scrub.ts`) when the thumb would move a device pixel, and once more 89 ms after the value stands | A slow page move slides the thumb where it stepped a pixel at a time, a fast one trails by a frame and a half, a move that speeds up is followed without a jump, and the last exact write settles the remainder. No site rule on the thumb or fill (its gilt sets only colours) |
| atlas | `~/Programming/atlas` `u/o95-c-atlas` `ea06af4` (Dec 15), on 11.3.0; the live line `u/lv-atlas` `d581ebb` is on 10.1.0, `origin/master` `e46ec71` on 6.0.0 (the brief's `~/Programming/.u-build/lv-atlas` does not exist, read again at 06:25 and 09:10) | 11.3.0 | `RangeFacet` re-syncs its face when the window moves on its own: a reset, a link restored, another control (`RangeFacet.vue:42-45`) | Both thumbs glide to the new window 200 ms on the spring. No site rule on the thumb or fill |
| the atlas repository | `~/Programming/sci-report` `origin/master` `bbcbd503` (Sep 23), on 7.0.0; its dashboards' line `u/o95-c-sci` `c2c0f7ef` (Dec 15), on 11.3.0 | 7.0.0, 11.3.0 | the filters (`SciFilter`, `DemandFilter`, `EcfFilter`, `UsfFilter`, `SvfFilter`), the grades' weight dials and what-if dock, and /eddiediff's level slider (`LevelSlider.vue`), whose model takes a key step only on a commit 600 ms later (`:20`, `:24-35`) and whose own rules transition the thumb's and fill's `left` and `right` (`:185-200`) | On `origin/master` nothing until it moves. On the dashboards' line a reset or a link restored glides. /eddiediff's rules replace glass's lists without `translate`, so its level lands on a press and on the commit while they stand; with the block gone it glides. On a key step the thumb stays put until the commit lands |
| Home Assistant | `hassio-config` `hassos/master` `0ffb9a396` (Dec 8); `origin/master` `a820751bb` carries no frontend | 11.2.1 | each rail shows the house's value outside a hand (`frontend/src/tiles/rails.ts:176`, `:201`) | A lamp dimmed from elsewhere, a blind's reported position, a refusal that springs the rail back: each glides there. Reports less than 200 ms apart keep the rail moving; 200 to 400 ms apart each glides 200 ms and rests; 400 ms or more apart each is a set. `[data-tracking] .slider-range { transition: none }` (`rooms.css:103`) applies only under a hand, where glass lands anyway; the breathing thumb animates only its opacity (`bubble.css:129`) |
| gaggle | `origin/master` `648b2b05` carries no glass; `origin/site-redesign` `15780887` (Nov 29) uses no Slider | 11.1.0 on the redesign | nothing | Nothing |

## Letters

Each letter goes to a site that sees a change, in the order of the table.

### keyframes.js

Hi keyframes.js,

11.4.0 lets a glass Slider glide to a value your page writes, instead of landing on the frame the value arrives. The slider tells a set from a stream by time, so there is nothing to opt into.

Your transport bar (`TransportScrub.vue`) and the ribbon's scrub (`PlaybackRibbon.vue`) follow the ticker while the group plays, and the ticker writes `[t]` every frame. Each of those values now glides over a frame and a half, so while the group plays the thumb moves on every frame and runs a frame and a half behind the clock: about 25 ms at 60 Hz, half that at 120. When playback starts, from Play or from letting go of the bar mid-play (the transport pauses at the press and resumes at the release), the thumb sets off from where it rests and meets the clock within 200 ms, easing up to its speed rather than jumping. That is the same after a long pause or a short one. A loop's wrap now sweeps back across the track over that frame and a half instead of landing in one frame. A move while paused (a reset, Home, a paint the dock didn't cause) reaches the bar as one write in the ticker's settle window and glides there over up to 200 ms.

The layer weight in the channel pane is disabled while a spring drives it. It still glides, so it follows the spring a frame and a half behind. On the spring scene, a preset glides each parameter slider to its value.

Your drags and keys are unchanged: a drag follows the finger, and a key step travels as before.

Thanks,
Mike

### fourier

Hi fourier,

From 11.4.0 a glass Slider glides to a value your page writes. Your timeline rounds its clock to its step before it writes it (`FourierTimeline.vue:107-112`), so the bar's value only changes when the clock crosses a step: at the default 0.01, a sweep of N seconds writes 100/N values a second. Each of those now glides on a straight line over one and a half of the gaps between them, up to 200 ms. On a sweep shorter than 20 seconds the thumb is still moving when the next step comes, so it slides where it stepped. From 20 to 40 seconds each step glides 200 ms and the thumb waits there for the next one, and on a sweep slower than 40 seconds each step glides as a set, on a spring that stops at the value. A short sweep that changes the value on most frames (about two seconds on a 60 Hz display, where five frames in six carry a new value) now moves on every frame; today it holds still on the sixth. Writes of the same rounded value don't count, so a clock that renders every frame doesn't restart the glide.

The picture's strength in More and the parameter rows glide to any value the page sets on them over 200 ms, on that same spring. A drag on any of them still follows the finger.

Thanks,
Mike

### value.js and color

Hi value.js,

This goes for the library's demo and the color site, since both live in this repository. In 11.4.0 a glass Slider glides to a value the page writes, instead of landing on it.

Your channel sliders need one change to take part. The rule on `.channel-slider .slider-thumb` (`ComponentSliders.vue:380-399`) sets its own `transition` list, which replaces glass's for the thumb, and glass's list is what carries the glide. Without a `translate` entry the channel thumbs land on every value, key steps included, while their fills glide. Adding `translate var(--slider-step-duration) var(--slider-step-curve)` to that list (it can take the place of `transform`, which nothing on the thumb animates any more) brings them in line, and the short glide under Reduce Motion comes with it. The note from the slider changes for 11.4.0 asked for the same entry, so it's one edit for both.

With it in place, a typed colour, a pick from a palette or a switch of space glides each channel to its value over 200 ms, on a spring that stops at the value. A drag on the colour field or on another control feeds the channels a stream: each value glides on into the next, so the channels move on every frame, a frame and a half behind the pointer when its values come a frame apart. When the drag pauses and moves on, the channels ease back up to its speed within 200 ms rather than jumping. The hue hold at the track's end (`:133-150`) works as it does now.

The sliders in the scenes and workbenches have no rule of their own on the thumb, so they glide as they are when their config changes from outside. A drag on a slider itself still follows the finger.

Thanks,
Mike

### daraksha

Hi daraksha,

In 11.4.0 a glass Slider glides to a value the page writes. Your name and figure docks feed their sliders through `useScrubbed`, which writes when the thumb would move a device pixel and once more 89 ms after the value stands. Each of those writes now glides on a straight line over one and a half times the gap between writes (the longest of the recent gaps, coming down slowly when they shorten), up to 200 ms. A slow page move slides the thumb where it stepped a pixel at a time. A fast move that writes on every frame moves it on every frame, a frame and a half behind; today it lands each value on its frame. A move that speeds up is followed without a jump, and the last exact write settles the remainder.

A drag on either slider still follows the finger.

Thanks,
Mike

### atlas

Hi atlas,

From 11.4.0 a glass Slider glides to a value the page writes, instead of landing on it. Your `RangeFacet` re-syncs its face when the window moves on its own (`RangeFacet.vue:42-45`): a reset, a link restored, another control. Both thumbs now glide to the new window over 200 ms, on a spring that stops at the value, so neither runs past the track's end. A drag still follows the finger, and the window is still written once, on the commit.

In the atlas repository, the dashboards on `origin/master` are on glass 7.0.0, so nothing changes there until they move. On the dashboards' current line (11.3.0), the filters, the grades' weight dials and the what-if dock glide the same way on a reset or a restored link.

/eddiediff's level slider needs its own rules to go for its level to glide. The block at `dashboards/eddiediff/tool/docks/LevelSlider.vue:185-200` sets a `transition` list on the thumb and the fill, and a site's list replaces glass's for that part. In 11.4.0 the thumb and fill move by `translate`, which the block doesn't list, so while it stands the level lands on a press on a count and on every commit; its `left` and `right` entries no longer reach anything. With the block gone, glass glides the level itself: a press on a count travels there on the spring, and so does a commit. Under Reduce Motion the block doesn't apply, so the level already takes glass's short glide there.

One more thing on that slider. A key step only sets `edd.preview`, while the slider is bound to `edd.level` (`:20`, `:66`), and the commit comes 600 ms later. Glass returns a slider to the value it's given before the step is drawn, so on a key step the thumb stays where it is until the commit lands, then moves to the new level (gliding once the block is gone). Binding it to the preview while one stands, `[positionOf(edd.preview ?? edd.level)]`, puts the thumb on the step at once.

Thanks,
Mike

### Home Assistant

Hi Home Assistant,

In 11.4.0 a glass Slider glides to a value the page writes, instead of landing on it. Your rails show the house's value whenever no hand is on them (`frontend/src/tiles/rails.ts:176`), so a lamp dimmed from elsewhere, a thermostat set from its own panel, or a refusal that springs a rail back to the house's value now glides there over 200 ms, on a spring that stops at the value. A blind that reports its position as it moves glides to each report. Reports less than 200 ms apart glide into one another, so the rail keeps moving and trails the blind by about one and a half reports. Reports 200 to 400 ms apart each glide 200 ms, and the rail waits at each for the next; reports further apart than that each glide as a set. The asked mark ahead of a travelling blind stays where it is.

A hand on a rail is unchanged: a mouse, a finger or a pen drags through glass, and the thumb follows it. Your `[data-tracking] .slider-range { transition: none }` (`rooms.css:103`) only applies under a hand, where glass lands the value anyway, so it can stay.

Thanks,
Mike
