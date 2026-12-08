#!/usr/bin/env python3
"""commit-rows.py: the landing's four row commits on release/11.2.2, split from the worktree's
uncommitted changes without a checkout or a stash. Each commit's files are staged with
`git hash-object -w` and `git update-index --cacheinfo` (a file whose commit holds only part of
the worktree's change is staged as that part), then committed from the index alone; the
worktree's files are never written. Messages are in tools/messages/<n>.txt.

  1  row 1   useDockRun.ts without the deep reader, the run-press test, the README's run line
  2  row 2   the deep reader shared (focus.ts), GlassDock.vue, DockCrossfade.vue, useDockRun.ts,
             useDockState.ts with the reader's import only
  3  row 4   useDockState.ts whole, the README's leave lines
  4  tests   dock-host.browser.test.ts and its fixture
"""
import os
import subprocess
import sys
from pathlib import Path

DRY = os.environ.get("DRY") == "1"

W = "/Users/mkbabb/Programming/.glass-release-1122"
M = Path(__file__).resolve().parent / "messages"
RUN = "src/components/dock/composables/useDockRun.ts"
STATE = "src/components/dock/composables/useDockState.ts"
README = "src/components/dock/README.md"


def git(*args, stdin=None):
    return subprocess.run(["git", "-C", W, *args], input=stdin, capture_output=True, text=True, check=True).stdout


def head(path):
    return git("show", f"HEAD:{path}")


def work(path):
    return (Path(W) / path).read_text()


def swap(text, old, new):
    assert text.count(old) == 1, old[:70]
    return text.replace(old, new)


def stage_text(path, text):
    if DRY:
        return print("would stage", path, len(text))
    blob = git("hash-object", "-w", "--stdin", "--path", path, stdin=text).strip()
    git("update-index", "--add", "--cacheinfo", f"100644,{blob},{path}")


def stage(path):
    stage_text(path, work(path))


def commit(n):
    if DRY:
        return print("would commit", n, (M / f"{n}.txt").exists())
    assert git("diff", "--cached", "--name-only").strip(), f"nothing staged for {n}"
    git("-c", "user.name=Mike Babb", "-c", "user.email=mike7400@gmail.com", "commit", "-q", "-F", str(M / f"{n}.txt"))
    print(git("log", "-1", "--format=%h %s").strip())


assert git("rev-parse", "--abbrev-ref", "HEAD").strip() == "release/11.2.2"
assert not git("diff", "--cached", "--name-only").strip(), "the index holds staged changes"

# 1. Row 1: the run's press hold.
run1 = swap(work(RUN), 'import { FOCUSABLE_SELECTOR, deepActive } from "../../_shared/focus";', 'import { FOCUSABLE_SELECTOR } from "../../_shared/focus";')
run1 = swap(
    run1,
    "        const focused = deepActive();\n        const focusedIdx = seats.findIndex((seat) => seat.contains(focused));\n",
    "        const focusedIdx = seats.findIndex((seat) => seat.contains(document.activeElement));\n",
)
stage_text(RUN, run1)
stage("tests/components/custom/dock/run-press.browser.test.ts")
RUN_LINE_OLD = "own. The run glides on the dock spring and waits while a finger is on it. A run whose\nseats all fit is unchanged."
RUN_LINE_NEW = (
    "own. The run glides on the dock spring. A finger on it, or a mouse or pen button held\n"
    "down in it, stops a glide where it is, and the run waits for the lift, so a press chooses\n"
    "the seat it was made on. A run whose seats all fit is unchanged."
)
assert RUN_LINE_NEW in work(README)
stage_text(README, swap(head(README), RUN_LINE_OLD, RUN_LINE_NEW))
commit(1)

# 2. Row 2: every read of the focused element in the dock goes through the deep reader.
for path in ("src/components/_shared/focus.ts", "src/components/dock/GlassDock.vue", "src/components/dock/DockCrossfade.vue", RUN):
    stage(path)
state2 = swap(
    head(STATE),
    'import type { ComputedRef, Ref } from "vue";\n',
    'import type { ComputedRef, Ref } from "vue";\nimport { deepActive } from "../../_shared/focus";\n',
)
state2 = swap(
    state2,
    "/** The focused element, through open shadow roots. */\nfunction deepActive(): Element | null {\n"
    "    let at = globalThis.document?.activeElement ?? null;\n"
    "    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;\n    return at;\n}\n\n",
    "",
)
stage_text(STATE, state2)
commit(2)

# 3. Row 4: a leave the pointer did not make.
stage(STATE)
stage(README)
commit(3)

# 4. The browser witness for rows 2 and 4 and the shadow root's fade.
for name in ("dock-host.browser.test.ts", "dock-host.fixture.ts", "dock-host.fixture.css"):
    stage(f"tests/components/custom/dock/{name}")
commit(4)

if DRY:
    sys.exit(0)
left = git("status", "--porcelain", "--", "src", "tests").strip()
print("src and tests left:", left or "none")
sys.exit(1 if left else 0)
