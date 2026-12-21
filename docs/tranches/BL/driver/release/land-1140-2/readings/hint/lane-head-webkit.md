### lane-head on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 2 ms after arrival; first closed: true |
| neighbour | dark | green | next open 2 ms after arrival; first closed: true |
| escape | light | green | closed: true |
| escape | dark | green | closed: true |
| toolbar | light | green | covers u1 u2 u3 u4; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| toolbar | dark | green | covers u1 u2 u3 u4; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| column | light | green | covers r2; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| column | dark | green | covers r2; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| moving | light | green | at rest covers none (hoverable false); moved covers u3 u4 (hoverable true); back covers none (hoverable false) |
| moving | dark | green | at rest covers none (hoverable false); moved covers u3 u4 (hoverable true); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| tap | light@390 | green | pointer coarse: true; open after a tap: false |
| tap | dark@390 | green | pointer coarse: true; open after a tap: false |
| delay | light | green | first hint open 318 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 319 ms after the pointer arrived |
| delay | dark | green | first hint open 321 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| fade | light | green | in 126 ms (12 frames between), out 102 ms |
| fade | dark | green | in 119 ms (12 frames between), out 103 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 169, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 175, end band 169, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 175, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 169, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 175, end band 169, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 175, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 146, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 212, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 146, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 212, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 175, end band 169, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 146, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 10 frames, start ramp falling over 10 |
| tween | light-reduced | green | end ramp rising over 10 frames, start ramp falling over 10 |
| tween | dark-motion | green | end ramp rising over 10 frames, start ramp falling over 10 |
| tween | dark-reduced | green | end ramp rising over 10 frames, start ramp falling over 10 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners (not read) |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners (not read) |
