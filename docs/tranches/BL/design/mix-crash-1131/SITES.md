# What each site sees

Hi all,

This is about the edge of glass-ui's dock, and one WebKit build that crashes on it.

The dock's edge mixes its open colour into its folded colour as it folds. The open colour
is `--dock-plate-expanded-border`, or with it unset `--glass-border-dock`. The folded
colour is `--dock-plate-collapsed-border`, or `--glass-border-floating`. Since 11.0.2,
glass writes its two rings as relative colours of your root's `--foreground`.

The WebKit build that Playwright 1.61.0 and 1.61.1 install (build 2311) crashes the page
when both colours the edge mixes hold a `color-mix()` or `currentcolor`. A colour holds a
mix when it is one, or when it is a relative colour or a registered `<color>` made from
one. There are four ways in:

- both ends set to a mix, which is what the wedding site did on 14 December;
- a root `--foreground` that is a mix, which makes both of glass's rings mixes, so a live
  dock crashes the page with neither knob set;
- a mix that applies only in dark, or in some other mode, which crashes the page when the
  page turns to it rather than on load;
- glass itself before 11.0.2. From 3.10.0 to 11.0.1 its two rings are mixes with
  `transparent`, and the dock's edge mixes the two, so on those releases a page with
  glass's dock can crash that build whatever you set. 11.0.2 rewrote the rings.

Chromium draws all of these, and so does the WebKit of every other Playwright release
from 1.60 to 1.66. I read each of those builds on a real dock, and the colours match
Chromium's. Playwright calls 1.62's build WebKit 26.5 as well, so go by the Playwright
release rather than the WebKit number. I haven't tried Safari itself, so I can't promise
your visitors never see this. So far it looks like the fault of that one Playwright
release.

If your tests run on Playwright 1.61, the easiest way out is to move them to 1.62 or
later. If you'd rather stay on 1.61, be on glass 11.0.2 or later, keep your root's
`--foreground` free of a mix, and keep at most one of the four colours a mix or
`currentcolor`. A colour that changes can be a registered `<color>` that holds a plain
colour, or a relative colour of one, and transitions between them. A registered colour
that holds a mix crashes that build all the same.

Glass's edge isn't changing. I looked for a way to settle your mix into one colour before
the edge mixes it, and in that build every form I tried crashed too. The dock's README and
the changelog will say what's above.

## Site by site

I read each site at origin/master unless I name another line. In each one I read the four
colours and your root's `--foreground`, in light, in dark and in any mode that swaps them.
No site sets a mix on its ink or on both ends. slides, parkway and speedtest are on glass
from before 11.0.2, and so is atlas's July master, so glass's own dock mixes two mixes
there. None of those lines tests in that build, so nobody has anything to change.

- **The wedding site and the invitation** (`refine`, 15 December, glass 11.2.2). On
  14 December `--dock-line` was a `color-mix()` with a `calc()` share, and both knobs read
  it. That put a mix at both ends, and the build crashed every page. Your probes import
  glass's own Playwright 1.61.1, which is why you hit it. Since that evening `--dock-line`
  is a registered colour that holds `var(--rule)`, a relative colour of your gilt, or the
  gilt itself, and it transitions between the two. Your ink is a registered plain colour.
  There's no mix in light or in dark.
- **atlas.** Your newest lines of 15 December (glass 11.3.0) set `--glass-border-dock` to
  a relative colour of your ink, both knobs to it, and the paged rail's pair to
  `transparent`. Your ink is a plain `oklch()` in both schemes, and your tests run
  Playwright 1.60, whose WebKit draws two mixes anyway. Your July master is on glass
  6.0.0, whose own dock edge mixes two mixes, so that build would crash it with nothing
  set, but that line has no Playwright. The live-line copy I read on 2 December is no
  longer on disk, so I read the branches instead.
- **daraksha** (14 December, glass 11.1.4). The occasion's gilt ring sets both knobs to a
  relative colour of your plain gilt, and the head dock and the phrase tray set both to
  `transparent`. Your ink is glass's own. There's no mix, inside the occasion or out. You
  pin Playwright 1.61.0 and run a WebKit project, so if a mix ever comes back to both ends
  of the dock's edge, your WebKit runs are where it will show. Playwright 1.62 or later
  draws it.
- **Home Assistant.** The config's master as it stands today (15 December, glass 11.2.1)
  mounts a dock and sets none of the four. Your ink comes from the theme as a plain
  `rgb()` in light and in dark. origin/master (5 July) has no dock. Your tests run
  Playwright 1.64.1, whose WebKit draws two mixes anyway.
- **slides** (origin/main, 11 June, glass 3.13.0, and your local `main` of 24 September,
  glass 10.1.0). `--glass-border-floating` is a `color-mix()` in the default scheme and in
  the ink scheme. On both releases glass's own `--glass-border-dock` is a mix too, so your
  dock's edge mixes two mixes, and that build crashes it. Your tests run Playwright 1.60.0
  in Chromium only, and 1.60's WebKit draws it as well. On glass 11.0.2 or later the open
  end is a relative colour of your plain ink, so your one mix at the folded end draws in
  every build.
- **parkway** (glass 10.1.4). You set none of the four and your ink is plain, but on
  10.1.4 glass's own two rings are mixes, so your dock's edge mixes two mixes and that
  build would crash it. Your tests run Playwright 1.64.1, which draws it. Glass 11.0.2 or
  later takes the two mixes away.
- **speedtest** (glass 3.10.0). The same as parkway: you set none of the four, but glass
  3.10.0's own dock mixes two mixes, in its edge and in its background. Your tests run
  Playwright 1.60.0 in Chromium.
- **fourier** (the web app, glass 11.1.0). You set none of the four, and your ink is
  plain. You lock Playwright 1.61.0, but your projects run Chromium, so a mix at both ends
  would show only if you added a WebKit project on 1.61.
- **value.js and keyframes** (glass 11.1.0). Neither sets the four, and each ink is a
  plain colour or glass's own, in both schemes. value.js gives skeletons its page colour
  as ink in dark, which isn't a mix. Its WebKit project runs Playwright 1.60.0, which
  draws two mixes anyway.
- **sci-report**'s dashboards are on glass 7.0.0 and mount no dock. **gaggle** doesn't
  use glass.

Thanks,
Mike
