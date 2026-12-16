#!/usr/bin/env python3
"""tone-test.py <release worktree>: Button.test.ts's toned-arm check counts each
`.button[data-tone="destructive"]` rule by its braces, at any indent, so the two held-down
inks under Reduce Motion (nested in the media block) count as rules of their own and are
held to the same no-background, no-shadow line."""
import pathlib
import sys

p = pathlib.Path(sys.argv[1]) / "tests/components/button/Button.test.ts"
s = p.read_text()
old = """        const blocks =
            live(STYLES).match(
                /\\.button\\[data-tone="destructive"\\][^{]*\\{([\\s\\S]*?)\\n    \\}/g,
            ) ?? [];
        // The tone's block, and its light arm for the words' ink.
        expect(blocks.length).toBe(2);
"""
new = """        const blocks =
            live(STYLES).match(/\\.button\\[data-tone="destructive"\\][^{]*\\{[^}]*\\}/g) ?? [];
        // The tone's block, its light arm for the words' ink, and under Reduce Motion the
        // words' ink held down on the glass arms, dark and light.
        expect(blocks.length).toBe(4);
"""
assert s.count(old) == 1, "anchor"
p.write_text(s.replace(old, new))
print("Button.test.ts: the toned-arm check counts four rules")
