import sys
p = sys.argv[1]
s = open(p).read()
pairs = [
("| `trees/dist` | n/a | Demo builds with the lane page: `cure` (b20 `de65f08`), `c12` (bare12 `6a00f3d`), `base12` (`07e9585`) and `base20` (b20 `ceef97d`, the 11.2.0 head without ports). |",
 "| `trees/dist` | n/a | Demo builds with the lane page: `cure` (b20 `de65f08`), `c12` (bare12 `6a00f3d`), `base12` (`07e9585`) and `base20` (b20 `ceef97d`, the 11.2.0 head without ports). `c219` and `cm15` are earlier builds of the 219 and M-15 rows, read in `w-c219.json` and `c-cm15.json`. |"),
("- A move of 10 px across first declines the press, and the page pans.",
 "- A move of 10 px across first leaves the press to the page, which pans."),
("| axis at 390, vertical | min-block 24 px | min-block auto, min-inline 24 px |",
 "| axis at 390, vertical | min-block 24 px | min-block auto, min-inline 24 px (44 px on 11.2.0, with M-15) |"),
("| axis at 390, horizontal | min-inline 24 px, width 92 | min-inline 160 px (the site's), width 160, min-block 24 px |",
 "| axis at 390, horizontal | min-inline 24 px, width 92 | min-inline 160 px (the site's), width 160, min-block 24 px (44 px with M-15) |"),
("In Chromium that is 81 to 83 frames per run, in WebKit 46 to 50.",
 "In Chromium that is 80 to 82 frames per run, in WebKit 46 to 50."),
("- 3:1 needs about 48 %.", "- 3:1 needs about 47 %."),
("- At 390, ranges at 20/80, 10/90 and 0/100: every end's target is 44 × 44 with a transparent background.\n- Points 14 px along and 20 px across from each thumb's centre hit that thumb. At 20 px along toward the box's near end the point falls outside, by the lead.",
 "- At 390, ranges at 20/70, 10/90 and 0/100: every end's target is 44 × 44 with a transparent background.\n- From each thumb's centre, points 20 px across and 14 and 20 px toward the box's middle hit that thumb. Toward the box's own end the target is shorter by its lead, p × 24 px, and ends at the box's end."),
("Together they come to about 110 MB.", "Together they come to 133 MB."),
]
for a, b in pairs:
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, "w").write(s)
