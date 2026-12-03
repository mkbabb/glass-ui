cd /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad && cp verify8-draft.md verify8-draft.bak && python3 -I - <<'EOF'
p='verify8-draft.md'
s=open(p).read()
def r(old,new):
    global s
    assert s.count(old)==1,(old[:60],s.count(old))
    s=s.replace(old,new)
r("""- **The page holds by touch.** By a finger in Chromium, upright (390x844) and sideways
  (844x390), every non-modal surface holds the page on the cure and on 11.1.2 with it: the
  Select, the dock's Select, the menus, the popovers and both drawers. On 11.1.1 a swipe on or
  beside each of them moves the page by 41 to 310 px. Their lists still scroll. In WebKit, opened by a tap, every non-modal
  surface takes the root lock, and the Select, the dock's Select, the menus and the popovers
  lay their layer; under WebKit's own scrolling (the wheel lane) the page holds beside and on
  each of them, where 11.1.1 moves it by 65 to 220 px, and their long lists still scroll. On
  11.1.1 a tap beside a popover leaves it open in WebKit; on the cure it closes.""",
"""- **The page holds by touch.** By a finger in Chromium, upright (390x844) and sideways
  (844x390), every non-modal surface holds the page on the cure and on 11.1.2 with it: the
  Select, the dock's Select, the menus, the popovers and both drawers. On 11.1.1 a swipe on or
  beside each of them moves the page by 41 to 310 px. Their lists still scroll. In WebKit,
  opened by a tap, every non-modal surface takes the root lock, and the Select, the dock's
  Select, the menus and the popovers lay their layer; under WebKit's own scrolling (the wheel
  lane) the page holds beside and on each of them, where 11.1.1 moves it by 40 to 220 px, and
  their long lists still scroll. On 11.1.1 a tap beside a popover leaves it open in WebKit; on
  the cure it closes.""")
r("""- **The exits.** On 11.1.1 and on 11.1.2's head with the cure, every Sheet's last frame shows
  0.00 % of it and the open's first frame none, against 1.15 to 8.90 % and 42 px or 20 px on
  11.1.1, in both engines. No detented scrim is cut.""",
"""- **The exits.** On the cure and on 11.1.2's head with it, every Sheet's last frame shows
  0.00 % of it and the open's first frame none, in both engines, where 11.1.1 shows up to
  8.90 % and 42 px or 20 px. No detented scrim is cut.""")
r("""  frame with the box and goes on, and rests at the law; my own lane, which lowers the ladder twice, lowers and raises it, and closes or reopens
  while the floor travels, reads no cut and no rise after a close.""",
"""  frame with the box and goes on, and rests at the law. My own lane, which lowers the ladder
  twice, lowers and raises it, and closes or reopens while the floor travels, reads no cut and
  no rise after a close.""")
r("""Before the pause I checked that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file, and did so again today.""",
"""I checked today that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file.""")
r("""None is deleted. The permission check refused the removals I asked for, `rm -rf` of four
read trees in one command and then of `trees/c8-merge` alone, and I did not try another way. Each should be deleted, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`;
every reading here is taken from them, and together they come to about 190 MB:""",
"""None is deleted. The permission check refused the removals I asked for, `rm -rf` of four
read trees in one command and then of `trees/c8-merge` alone, and I did not try another way.
Every reading here is taken from them, so each can go now, with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. Together they come to about 190 MB:""")
r("""5. **ROOT.md's merge notes** say the frost sampler and the scrim need not be found from the
   plate's siblings in `cure.patch`. On the merged tree the sampler sits inside repin-leave's
   `display: contents` root beside the plate, so the anchor still resolves. I read that by
   the typecheck and the units only, not in a browser.""",
"""5. **ROOT.md's merge notes** say nothing in `cure.patch` reads the plate's siblings, and none
   of its added source lines does. On the merged tree the frost sampler sits inside
   repin-leave's `display: contents` root after the plate, so its anchor, which looks back in
   tree order, still finds the plate. I read that in the source, the typecheck and the units,
   not in a browser.""")
open(p,'w').write(s)
EOF
grep -n -E "40 to 220|65 to 220|1.15 to" verify8-draft.md; awk 'length>96{print FILENAME": "FNR": "length}' verify8-draft.md | head