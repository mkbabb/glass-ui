## 11.3.1 — unreleased

A patch on 11.3.0. Nothing is removed or renamed, and the package exports no new name. Your
production build draws and behaves as it did.

### Dock

- **A dock whose edge would end a WebKit page says so in your development build.** A dock's
  edge mixes its open end into its folded end as it folds: `--dock-plate-expanded-border`,
  or with it unset `--glass-border-dock`, into `--dock-plate-collapsed-border`, or
  `--glass-border-floating`. When both of those colours are a `color-mix()`, Playwright's
  WebKit 26.5 ends the page as it draws the dock, on load and on every page the dock is on.
  Chromium and Playwright's WebKit 26.4 draw it; Safari itself has not been tried. One
  `color-mix()` at either end is fine, and so is a static dock with neither knob set, which
  draws `--glass-border-dock` at both ends unmixed. Glass cannot settle your mix to one
  colour before the edge mixes it: in that WebKit a registered colour that holds a
  `color-mix()` ends the page too. So give at least one end a plain colour, a relative
  colour of one, or a registered colour that holds one, which can also transition between
  two such colours. Your development build now names the two colours when both are mixes,
  in Chrome or any browser that draws the page (that WebKit ends it before the warning
  reaches the console), and the dock's README says which colour stands at each end.
