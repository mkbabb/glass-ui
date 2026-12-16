### base on chromium: 62 green, 34 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| pass | dark | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| neighbour | light | **red** | next open 407 ms after arrival; first closed: true |
| neighbour | dark | **red** | next open 408 ms after arrival; first closed: true |
| escape | light | green | closed: true |
| escape | dark | green | closed: true |
| toolbar | light | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| toolbar | dark | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | light | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | dark | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| moving | light | green | no reading on the base: every hint takes the pointer |
| moving | dark | green | no reading on the base: every hint takes the pointer |
| capped | light | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| tap | light@390 | green | pointer coarse: true; open after a tap: false |
| tap | dark@390 | green | pointer coarse: true; open after a tap: false |
| delay | light | **red** | first hint open 723 ms after the pointer arrived |
| delay | light@1280 pager | **red** | pager dot's hint open 715 ms after the pointer arrived |
| delay | dark | **red** | first hint open 718 ms after the pointer arrived |
| delay | dark@1280 pager | **red** | pager dot's hint open 716 ms after the pointer arrived |
| fade | light | **red** | in 194 ms (26 frames between), out 116 ms |
| fade | dark | **red** | in 198 ms (25 frames between), out 117 ms |
| type | light@1024 | **red** | 13.5104 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | **red** | 13.5104 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | **red** | top 3.8, right 3.91, bottom 4, left 3.88 |
| gap | dark | **red** | top 3.8, right 3.91, bottom 4, left 3.88 |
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
| paint | light-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| prm | dark mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| tween | light-motion | **red** | no port |
| tween | light-reduced | **red** | no port |
| tween | dark-motion | **red** | no port |
| tween | dark-reduced | **red** | no port |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | **red** | no useStripOverflow on this ref |
| rail | dark | **red** | no useStripOverflow on this ref |

### base on webkit: 62 green, 34 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| pass | dark | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| neighbour | light | **red** | next open 358 ms after arrival; first closed: true |
| neighbour | dark | **red** | next open 379 ms after arrival; first closed: true |
| escape | light | green | closed: true |
| escape | dark | green | closed: true |
| toolbar | light | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| toolbar | dark | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | light | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | dark | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| moving | light | green | no reading on the base: every hint takes the pointer |
| moving | dark | green | no reading on the base: every hint takes the pointer |
| capped | light | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| tap | light@390 | green | pointer coarse: true; open after a tap: false |
| tap | dark@390 | green | pointer coarse: true; open after a tap: false |
| delay | light | **red** | first hint open 719 ms after the pointer arrived |
| delay | light@1280 pager | **red** | pager dot's hint open 711 ms after the pointer arrived |
| delay | dark | **red** | first hint open 711 ms after the pointer arrived |
| delay | dark@1280 pager | **red** | pager dot's hint open 716 ms after the pointer arrived |
| fade | light | **red** | in 200 ms (19 frames between), out 119 ms |
| fade | dark | **red** | in 199 ms (19 frames between), out 124 ms |
| type | light@1024 | **red** | 13.5104 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | **red** | 13.5104 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | **red** | top 3.81, right 3.91, bottom 4, left 3.84 |
| gap | dark | **red** | top 3.81, right 3.91, bottom 4, left 3.84 |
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
| paint | light-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | **red** | no port |
| tween | light-reduced | **red** | no port |
| tween | dark-motion | **red** | no port |
| tween | dark-reduced | **red** | no port |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | **red** | no useStripOverflow on this ref |
| rail | dark | **red** | no useStripOverflow on this ref |

### stack on chromium: 62 green, 34 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| pass | dark | **red** | pointer-events auto/auto; press lands under: false; kept on the hint: true; closed away: true |
| neighbour | light | **red** | next open 389 ms after arrival; first closed: true |
| neighbour | dark | **red** | next open 382 ms after arrival; first closed: true |
| escape | light | green | closed: true |
| escape | dark | green | closed: true |
| toolbar | light | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| toolbar | dark | green | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | light | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| column | dark | green | covers r2; data-hoverable false (0 writes); kept on the hint: true; other opened: none |
| moving | light | green | no reading on the base: every hint takes the pointer |
| moving | dark | green | no reading on the base: every hint takes the pointer |
| capped | light | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable false; kept on the hint: true; wheel scrolled to 240; open after: true |
| tap | light@390 | green | pointer coarse: true; open after a tap: false |
| tap | dark@390 | green | pointer coarse: true; open after a tap: false |
| delay | light | **red** | first hint open 712 ms after the pointer arrived |
| delay | light@1280 pager | **red** | pager dot's hint open 719 ms after the pointer arrived |
| delay | dark | **red** | first hint open 725 ms after the pointer arrived |
| delay | dark@1280 pager | **red** | pager dot's hint open 713 ms after the pointer arrived |
| fade | light | **red** | in 199 ms (26 frames between), out 117 ms |
| fade | dark | **red** | in 202 ms (26 frames between), out 125 ms |
| type | light@1024 | **red** | 13.5104 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | **red** | 13.5104 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | **red** | top 3.8, right 3.91, bottom 4, left 3.88 |
| gap | dark | **red** | top 3.8, right 3.91, bottom 4, left 3.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-coarse start | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| prm | dark mid | **red** | ends ; ramps -/-; Δ start band 0, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| tween | light-motion | **red** | no port |
| tween | light-reduced | **red** | no port |
| tween | dark-motion | **red** | no port |
| tween | dark-reduced | **red** | no port |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | **red** | no useStripOverflow on this ref |
| rail | dark | **red** | no useStripOverflow on this ref |

### cure on chromium: 88 green, 8 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light@1280 pager | green | pager dot's hint open 310 ms after the pointer arrived |
| delay | dark | green | first hint open 315 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 316 ms after the pointer arrived |
| fade | light | green | in 116 ms (15 frames between), out 102 ms |
| fade | dark | green | in 122 ms (15 frames between), out 97 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | **red** | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine mid | **red** | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-fine end | **red** | ends start ; ramps 16px/0px; Δ start band 179, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 178, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | **red** | ends end; ramps 0px/16px; Δ start band 0, end band 217, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine mid | **red** | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-fine end | **red** | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | **red** | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| prm | dark mid | **red** | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom not read/not read; track mask none |
| tween | light-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 15 frames, start ramp falling over 15 |
| tween | dark-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### cure on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 315 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 310 ms after the pointer arrived |
| delay | dark | green | first hint open 314 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 311 ms after the pointer arrived |
| fade | light | green | in 127 ms (12 frames between), out 103 ms |
| fade | dark | green | in 123 ms (12 frames between), out 104 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 165, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 10 frames, start ramp falling over 10 |
| tween | light-reduced | green | end ramp rising over 9 frames, start ramp falling over 9 |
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

### cure-paint on chromium: 14 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 179, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 178, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 217, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |

### gate-shape0309 on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 316 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 312 ms after the pointer arrived |
| delay | dark | green | first hint open 313 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| fade | light | green | in 122 ms (14 frames between), out 103 ms |
| fade | dark | green | in 116 ms (15 frames between), out 102 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 224, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 13 frames, start ramp falling over 13 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### gate-shape0309 on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 2 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 312 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 312 ms after the pointer arrived |
| delay | dark | green | first hint open 311 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 312 ms after the pointer arrived |
| fade | light | green | in 127 ms (12 frames between), out 103 ms |
| fade | dark | green | in 126 ms (12 frames between), out 103 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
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

### gate on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 319 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 319 ms after the pointer arrived |
| delay | dark | green | first hint open 314 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 319 ms after the pointer arrived |
| fade | light | green | in 124 ms (16 frames between), out 101 ms |
| fade | dark | green | in 124 ms (15 frames between), out 102 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 224, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 13 frames, start ramp falling over 13 |
| tween | light-reduced | green | end ramp rising over 15 frames, start ramp falling over 15 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 13 frames, start ramp falling over 13 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### gate on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 314 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 316 ms after the pointer arrived |
| delay | dark | green | first hint open 318 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| fade | light | green | in 123 ms (12 frames between), out 103 ms |
| fade | dark | green | in 125 ms (12 frames between), out 105 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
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

### plant-nocover on chromium: 4 green, 6 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |

### plant-nobridge on chromium: 0 green, 4 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable true (3 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable true (3 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable true (3 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable true (3 writes); kept on the hint: false; other opened: r2 |

### plant-noplace on chromium: 2 green, 2 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | green | covers u1 u2 u3 u4; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| toolbar | dark | green | covers u1 u2 u3 u4; data-hoverable true (1 writes); kept on the hint: true; other opened: none |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |

### plant-masktrack on chromium: 0 green, 8 red

| cell | case | | reading |
|---|---|---|---|
| paint | light-fine start | **red** | ends end; ramps 0px/0px; Δ start band 0, end band 194, middle 0; track's trim bands Δ top 0/10, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 0px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |
| paint | light-fine mid | **red** | ends start end; ramps 0px/0px; Δ start band 187, end band 200, middle 0; track's trim bands Δ top 14/10, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |
| paint | light-fine end | **red** | ends start ; ramps 0px/0px; Δ start band 187, end band 0, middle 0; track's trim bands Δ top 14/0, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) 100%, rgba(0, 0, 0, 0) 100%) |
| paint | dark-fine start | **red** | ends end; ramps 0px/0px; Δ start band 0, end band 219, middle 0; track's trim bands Δ top 0/12, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 0px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |
| paint | dark-fine mid | **red** | ends start end; ramps 0px/0px; Δ start band 140, end band 219, middle 0; track's trim bands Δ top 13/12, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |
| paint | dark-fine end | **red** | ends start ; ramps 0px/0px; Δ start band 204, end band 0, middle 0; track's trim bands Δ top 13/0, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) 100%, rgba(0, 0, 0, 0) 100%) |
| prm | light mid | **red** | ends start end; ramps 0px/0px; Δ start band 187, end band 200, middle 0; track's trim bands Δ top 14/10, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |
| prm | dark mid | **red** | ends start end; ramps 0px/0px; Δ start band 140, end band 219, middle 0; track's trim bands Δ top 13/12, bottom not read/not read; track mask linear-gradient(to right, rgba(0, 0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgb(0, 0, 0) calc(100% - 16px), rgba(0, 0, 0, 0) 100%) |

### cure-r2 on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 3 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 317 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 319 ms after the pointer arrived |
| delay | dark | green | first hint open 316 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 317 ms after the pointer arrived |
| fade | light | green | in 118 ms (15 frames between), out 102 ms |
| fade | dark | green | in 116 ms (14 frames between), out 105 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 179, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 178, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 217, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 12 frames, start ramp falling over 12 |
| tween | light-reduced | green | end ramp rising over 12 frames, start ramp falling over 12 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 12 frames, start ramp falling over 12 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### cure-r2 on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 315 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 312 ms after the pointer arrived |
| delay | dark | green | first hint open 320 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| fade | light | green | in 124 ms (12 frames between), out 102 ms |
| fade | dark | green | in 126 ms (12 frames between), out 105 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 165, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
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

### gate-r2 on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 3 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 317 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 317 ms after the pointer arrived |
| delay | dark | green | first hint open 315 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 310 ms after the pointer arrived |
| fade | light | green | in 116 ms (14 frames between), out 97 ms |
| fade | dark | green | in 115 ms (15 frames between), out 102 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 224, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 15 frames, start ramp falling over 15 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### gate-r2b on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 316 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 314 ms after the pointer arrived |
| delay | dark | green | first hint open 314 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 312 ms after the pointer arrived |
| fade | light | green | in 119 ms (15 frames between), out 102 ms |
| fade | dark | green | in 118 ms (15 frames between), out 101 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 224, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 15 frames, start ramp falling over 15 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 15 frames, start ramp falling over 15 |
| tween | dark-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### gate-r2b on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 312 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 314 ms after the pointer arrived |
| delay | dark | green | first hint open 313 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 316 ms after the pointer arrived |
| fade | light | green | in 126 ms (12 frames between), out 103 ms |
| fade | dark | green | in 127 ms (12 frames between), out 103 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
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

### plant-nocover-r2 on chromium: 4 green, 6 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |

### plant-nocover-r2 on webkit: 4 green, 6 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |

### cure-r3 on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 23 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 316 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 314 ms after the pointer arrived |
| delay | dark | green | first hint open 314 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 314 ms after the pointer arrived |
| fade | light | green | in 123 ms (16 frames between), out 100 ms |
| fade | dark | green | in 114 ms (15 frames between), out 102 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 179, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 170, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 178, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 217, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 180, end band 164, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 203, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 15 frames, start ramp falling over 15 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### cure-r3 on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 0 ms after arrival; first closed: true |
| neighbour | dark | green | next open 0 ms after arrival; first closed: true |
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
| delay | light@1280 pager | green | pager dot's hint open 311 ms after the pointer arrived |
| delay | dark | green | first hint open 313 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 311 ms after the pointer arrived |
| fade | light | green | in 125 ms (12 frames between), out 103 ms |
| fade | dark | green | in 127 ms (12 frames between), out 104 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 165, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 170, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 206, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 211, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 173, end band 168, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 144, end band 207, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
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

### gate-r3 on chromium: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 1 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 313 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 316 ms after the pointer arrived |
| delay | dark | green | first hint open 317 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| fade | light | green | in 126 ms (16 frames between), out 100 ms |
| fade | dark | green | in 117 ms (15 frames between), out 98 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| gap | dark | green | top 7.8, right 7.91, bottom 8, left 7.88 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| paint | light-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-fine end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 178, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | light-coarse end | green | ends start ; ramps 16px/0px; Δ start band 181, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-fine end | green | ends start ; ramps 16px/0px; Δ start band 224, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse start | green | ends end; ramps 0px/16px; Δ start band 0, end band 218, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| paint | dark-coarse end | green | ends start ; ramps 16px/0px; Δ start band 223, end band 0, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | light mid | green | ends start end; ramps 16px/16px; Δ start band 181, end band 167, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| prm | dark mid | green | ends start end; ramps 16px/16px; Δ start band 150, end band 204, middle 0; track's trim bands Δ top 0/0, bottom 0/0; track mask none |
| tween | light-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | light-reduced | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-motion | green | end ramp rising over 14 frames, start ramp falling over 14 |
| tween | dark-reduced | green | end ramp rising over 15 frames, start ramp falling over 15 |
| follow | light-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | light-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-fine | green | scrolled 60; indicator off its tab 0 then 0 |
| follow | dark-coarse | green | scrolled 60; indicator off its tab 0 then 0 |
| drag | light 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | light 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| drag | dark 260 | green | box 260, overflow true: dragged to t0, wanted t0 |
| drag | dark 900 | green | box 900, overflow false: dragged to t0, wanted t0 |
| rail | light | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |
| rail | dark | green | at rest: start false, end true, buttons later (tabindex -1); first pan to 384 (card 4 at 388); after 3 presses: start true, end false; flips start 1, end 1; keys reached 12/12; scroller listeners keydown |

### gate-r3 on webkit: 96 green, 0 red

| cell | case | | reading |
|---|---|---|---|
| pass | light | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| pass | dark | green | pointer-events none/none; press lands under: true; kept on the hint: true; closed away: true |
| neighbour | light | green | next open 1 ms after arrival; first closed: true |
| neighbour | dark | green | next open 0 ms after arrival; first closed: true |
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
| delay | light | green | first hint open 311 ms after the pointer arrived |
| delay | light@1280 pager | green | pager dot's hint open 313 ms after the pointer arrived |
| delay | dark | green | first hint open 314 ms after the pointer arrived |
| delay | dark@1280 pager | green | pager dot's hint open 309 ms after the pointer arrived |
| fade | light | green | in 119 ms (11 frames between), out 104 ms |
| fade | dark | green | in 122 ms (12 frames between), out 102 ms |
| type | light@1024 | green | 14 px |
| type | light@1280 | green | 14.048 px |
| type | light@1440 | green | 14.384 px |
| type | dark@1024 | green | 14 px |
| type | dark@1280 | green | 14.048 px |
| type | dark@1440 | green | 14.384 px |
| gap | light | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| gap | dark | green | top 7.81, right 7.91, bottom 8, left 7.84 |
| offsets | light-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | light-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-fine vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@900 | green | overflow false; scrollWidth 873; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@700 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@560 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@420 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@320 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse flip@240 | green | overflow true; scrollWidth 727; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@900 | green | overflow false; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse underline@320 | green | overflow true; scrollWidth 855; indicator off its tab 0; role on .segmented-tabs with 8 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
| offsets | dark-coarse vertical@320 | green | overflow false; scrollWidth 116; indicator off its tab 0; role on .segmented-tabs with 5 tabs; track mask none; tab offsets equal to the base's, flag equal, scrollWidth equal |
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
| tween | light-motion | green | end ramp rising over 9 frames, start ramp falling over 9 |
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

### plant-nocover-r3 on chromium: 4 green, 6 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |

### plant-nocover-r3 on webkit: 4 green, 6 red

| cell | case | | reading |
|---|---|---|---|
| toolbar | light | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| toolbar | dark | **red** | covers u1 u2 u3 u4; data-hoverable false (0 writes); kept on the hint: false; other opened: u2 |
| column | light | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| column | dark | **red** | covers r2; data-hoverable false (0 writes); kept on the hint: false; other opened: r2 |
| moving | light | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| moving | dark | **red** | at rest covers none (hoverable false); moved covers u3 u4 (hoverable false); back covers none (hoverable false) |
| capped | light | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | light@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |
| capped | dark@390 | green | capped true; data-hoverable true; kept on the hint: true; wheel scrolled to 240; open after: true |

