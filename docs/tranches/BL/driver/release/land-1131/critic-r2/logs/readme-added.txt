+The plate's edge mixes two colours by how far the dock is open. The open colour is
+`--dock-plate-expanded-border`, or with it unset `--glass-border-dock`; the folded colour
+is `--dock-plate-collapsed-border`, or with it unset `--glass-border-floating`. Set them
+on `.glass-dock` or an ancestor. A live dock that is held, with no open colour set, takes
+`--glass-border-floating` as its open colour, and a static dock with neither set draws
+`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
+`--foreground`, so a root `--foreground` that holds a `color-mix()`, as a mix or a
+`light-dark()` of mixes does, makes both of them hold one. The WebKit build that
+Playwright 1.61.0 and 1.61.1 install (build 2311) crashes the page when both colours the
+edge mixes hold a `color-mix()` or `currentcolor`. A colour holds one when it is one, or
+when it is a relative colour, a registered `<color>` or a `light-dark()` made from one, so
+`rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds one
+only in a scheme whose arm does; a `light-dark()` of plain colours holds neither. The
+builds of Playwright 1.60 and of 1.62 to 1.66 draw it.
+
