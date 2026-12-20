# DarkModeToggle

One native pressed command for the shared application theme, exported from
`@mkbabb/glass-ui/dark-mode-toggle`.

```vue
<DarkModeToggle />
```

The control owns no theme state. It reads and turns `useGlobalDark`. Its name is
"Dark mode" and `aria-pressed` states the theme.

Its glyph is a sun of the palette's amber whose rays draw in under its disc as a night
slides across to carve an indigo crescent. The rays, the night and the colour run on one
200 ms clock. The glyph is the toggle's on-mark, so the button shows no on fill and no
press: its plate answers hover and focus alone, growing from four fifths. Set
`--toggle-tone` on an ancestor to draw both faces in one ink.

The night carves the crescent through a mask whose id comes from Vue's `useId()`, which
counts within one app. Where two Vue apps on one page each mount the toggle, give each app
its own `app.config.idPrefix`; with the same ids, Chromium can draw the second app's
crescent as a full disc.

The page turns with it in one crossfade (`useGlobalDark`), and the glyph's motion shows
through it. A site's own toggle whose glyph shows its state carries `data-glyph-mark`, so
glass draws no second state mark on it under More Contrast or forced colours.
