- **A static dock's edge takes `--glass-border-dock`.** Since 11.2.0, a dock with
  `backdrop-mode="static"` that sets neither `--dock-plate-expanded-border` nor
  `--dock-plate-collapsed-border` draws both ends of its edge in the dock's own hairline,
  `--glass-border-dock`. So your `--glass-border-dock` colours that edge, and your
  `--glass-border-floating` does not. 11.2.0's entry ("A static dock keeps its own
  hairline") left this out, and 11.0.2's said `--glass-border-floating` coloured it. Each
  knob still colours its own end of any dock. A static dock with
  `--dock-plate-expanded-border` alone still draws its folded end in
  `--glass-border-floating`, so set `--dock-plate-collapsed-border` beside it to choose that
  end as well. With neither knob set, `--glass-border-floating` still colours a live dock's
  folded end and the whole edge of a held dock.
