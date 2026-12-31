# DarkModeToggle

One native pressed command for the shared application theme, exported from
`@mkbabb/glass-ui/dark-mode-toggle`.

```vue
<DarkModeToggle />
```

The control owns no theme state. It reads and turns `useGlobalDark`. Its name is
"Dark mode" and `aria-pressed` states the theme.

Its glyph is a gold eight-point star by day and a gold crescent by night, both flat. The star
turns an eighth and draws its points into a disc as a night slides across to carve the
crescent, in 450 ms; the gold turns with the page, in 200 ms. A second press turns every part
round from where it is. Under Reduce Motion the two faces crossfade in place. The glyph is the
toggle's on-mark, so the button shows no on fill; its plate answers hover, focus and a press,
growing from four fifths, and a press dips the glyph to 0.96. In a dark
dock the gold is paler, since a dark dock lets a bright picture through. Set `--toggle-tone` on
an ancestor to draw both faces in one ink, in a dock too.

The night carves the crescent through a mask whose id comes from Vue's `useId()`, which
counts within one app. Where two Vue apps on one page each mount the toggle, give each app
its own `app.config.idPrefix`; with the same ids, Chromium can draw the second app's
crescent as a full disc.

The page turns with it in one crossfade (`useGlobalDark`), and the glyph's motion shows
through it. While Chromium takes the page's old picture it sends every press to `<html>`;
glass holds such a press and gives it on, a frame or so late, as the browser would have:
its down to the element under it (inside an open shadow root too), its click to the
nearest element that holds the down's and the up's, and a right press with its context
menu. A given press is not trusted, so a native `<select>` does not open, a range input
does not follow the pointer and a drag selects no text, and a control inside an iframe
gets nothing. A site's own toggle whose glyph shows its state carries `data-glyph-mark`, so
glass draws no second state mark on it under More Contrast or forced colours.
