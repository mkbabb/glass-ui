# 11.4.1's letters, one per site

Each site was read on 2026-12-23 with `git show` and `git grep` at the refs below. Nothing was fetched or changed in any site.

| Site | Read at | glass | What reaches it |
| --- | --- | --- | --- |
| value.js and color | `origin/master` `b447e4304`; `val-431` `8d68b2a4f` | 11.1.0 | the hover after Escape, the run, the Slider in jsdom |
| keyframes.js | `origin/master` `fae4b7c4`; `kf662` `d1265c38` | 11.1.0 | the hover after Escape on the chrome dock, the run |
| fourier | `origin/master` `8fa4188`; `f62g` `fdee343` | 11.1.0; 11.1.4 | the hover after Escape on the app dock, the run |
| daraksha | `origin/master` `33b37e7` | 11.1.4 | the hover after Escape on the site dock and the controls seat, the run |
| atlas | `u/o95-r12-atlas` `be90b8da` | ^11.3.0, 11.3.1 in dev | the hover after Escape on the plate dock, the section dock's run |
| sci-report | `u/o95-r12-sci` `0e29a45c0` | 11.3.0 | the tool's scrolling docks |
| gaggle | `site-r-w6` `fde26852` | 11.2.2 | the hover after Escape on the site dock, its run |
| the invitation | `refine` `4ca0f81` | 11.2.2 | the hover after Escape on the site dock, off a phone |

No letter goes to Home Assistant (`master` `b99314b1e`: no GlassDock, and its unit tests run on happy-dom, which answers the Slider's question), slides or speedtest (both on 3.x), or the wedding tracker, whose source I couldn't read here.

The letters say what glass's own test pages showed in Chromium and in two builds of Playwright's WebKit. Only value.js's unit test was run on a site's own code.

## value.js and color

Hi,

Glass 11.4.1 is a small patch on 11.4.0. Nothing is renamed or removed, and there's nothing to change on your side.

- If you had tried 11.4.0, one of your unit tests would have failed: the last case in `demo/test/gradient/rail-drag-frame.test.ts`, with `unknown pseudo-class selector ':popover-open'`. That was glass's fault. Its Slider asked your jsdom a question that jsdom 26 can't answer. I ran the test in a copy of your site: it passes on 11.3.1, fails on 11.4.0, and passes again on 11.4.1.
- After Escape folds the shell dock, a hover that opens it again now keeps it open until the pointer leaves. On a page that doesn't match `(hover: hover)` it used to fold again after 0.4 s. No control takes focus when it opens, so no ring or tooltip appears.
- In Chrome, the next Tab after that carries on past the dock, because nothing follows its folded face. It did the same after a hover on 11.3.1.
- When a control in the dock changes width, the row stays on the control it was resting on. Some WebKit builds, and most likely Safari 26, used to shift the whole row by one control.

Thanks,
Mike

## keyframes.js

Hi,

Glass 11.4.1 is a small patch on 11.4.0, with nothing for you to change.

- After Escape folds the chrome dock, a hover that opens it again keeps it open until the pointer leaves, on pages that don't match `(hover: hover)` too. It shows no ring and no tooltip as it opens. In Chrome the next Tab carries on past the dock, as it did after a hover on 11.3.1.
- The transport dock behaves as it did. Play stays on screen when that dock folds, so Escape puts focus on Play, and it keeps its focus and its ring when a hover opens the dock.
- A keyboard focus on the chrome dock's Scene control still opens the dock and moves on to the scene trigger, since your own code places that focus. I read that from your code and haven't run it.
- When a control in either dock changes width while its row is scrolled, the row stays on the control it was resting on, or at its end.
- 11.4.0's Slider could throw in jsdom 26. Your jsdom, 29.1.1, answers the question it asks, so I don't expect your tests to have met it.

Thanks,
Mike

## fourier

Hi,

Glass 11.4.1 is a small patch on 11.4.0, and it asks nothing of you.

- After Escape folds the app dock, a hover that opens it again keeps it open until the pointer leaves, on pages that don't match `(hover: hover)` too. No ring or tooltip shows as it opens.
- In Chrome the next Tab then goes on from where the folded face stood. With the Controls seat showing, that's Controls. Without it, Tab leaves the dock, as it did after a hover on 11.3.1.
- The stage dock opens on a press, so a hover changes nothing there.
- The app dock widens a section's seat as its name comes and goes. In some WebKit builds, and most likely in Safari 26, that could shift the whole row by one seat. Now the row stays on the seat it was resting on, and a row at its end stays at its end in every browser.

Your `f-1105-dock-collapse`, `dock-theme-press` and `dock-open-width` tests should read as they do now, by my reading of them. I haven't run them on 11.4.1.

Thanks,
Mike

## daraksha

Hi,

Glass 11.4.1 is a small patch on 11.4.0. You don't need to change anything for it.

- After Escape folds the site dock or a page's controls, a hover that opens them again keeps them open until the pointer leaves, on pages that don't match `(hover: hover)` too. No seat takes focus, so no ring or tooltip shows, and the site dock's `busy()` sees no focus inside it.
- In Chrome the next Tab then goes on from where the folded face stood: to the seat after it where the page has one, as the motion page does, and otherwise past the dock. That's what a hover did on 11.3.1.
- The phrase tray opens on a press, so a hover changes nothing there.
- When a seat changes width while its row is scrolled, the row stays on the seat it was resting on, or at its end. In some WebKit builds, and most likely Safari 26, it used to shift by one seat.

Thanks,
Mike

## atlas

Hi,

Glass 11.4.1 is a small patch on 11.4.0, with nothing for you to change.

- After Escape folds a plate's tools, a hover that opens them again keeps them open until the pointer leaves, on pages that don't match `(hover: hover)` too. No tool takes focus as they open. The plate's reading dock opens on a press, so it's unchanged there.
- The section dock keeps a seat on screen when it folds, so its focus works as before.
- When a seat in the section dock changes size while its row is scrolled, the row stays on the seat it was resting on, or at its end, on the vertical axis too. In some WebKit builds, and most likely Safari 26, it used to shift by one seat.
- If your page scrolls the row away from the current section, a resize now leaves it where it was. It used to jump back to the current section.

Thanks,
Mike

## sci-report

Hi,

Glass 11.4.1 is a small patch on 11.4.0. There's one thing in it you might notice.

On a narrow screen the SVF tool's docks scroll. When a control in one of them changes width, the row now stays on the control it was resting on, or at its end. In some WebKit builds, and most likely Safari 26, the whole row used to shift by one control, and in every browser a row at its end was left a little short of it.

Your docks never fold, so the patch's other dock fix, for a hover after Escape, doesn't reach them.

Thanks,
Mike

## gaggle

Hi,

Glass 11.4.1 is a small patch on 11.4.0, and there's nothing to change for it.

- After Escape folds the site dock, a hover that opens it again keeps it open until the pointer leaves, on pages that don't match `(hover: hover)` too. No control takes focus, so no ring or tooltip shows as it opens.
- When a control in that dock changes width while its row is scrolled, the row stays on the control it was resting on, or at its end.
- The report's own dock gets the same fix after Escape wherever a hover opens it. On a coarse pointer it opens on a press, which works as before.

Thanks,
Mike

## the invitation

Hi,

Glass 11.4.1 is a small patch on 11.4.0. One thing in it reaches the invitation.

Off a phone, after Escape folds the dock, a hover that opens it again keeps it open until the pointer leaves, on pages that don't match `(hover: hover)` too. No card takes focus as it opens. On a phone the dock opens on a press, and that hasn't changed.

Thanks,
Mike
