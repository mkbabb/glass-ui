import sys; sys.path.insert(0, "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1200/tools")
from settle import *
D = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design")
sec = (D / "paths-1200/CHANGELOG-SECTION.md").read_text().split("\n### ", 1)[1]
sec = sec.replace("(`--text-base`, `--font-sans`, `--radius-button`)", "(`--font-sans`, `--font-weight-medium`, `--radius-button`)")
edit("CHANGELOG.md", ("# Changelog\n\n", """# Changelog

## 12.0.0 — the date is set at the tag

A major on 11.5.0. Every name it removes has a line in MIGRATION.md's 12.0.0 section with what to
write in its place, and there are no aliases.

### """ + sec.rstrip() + "\n\n"))
edit("MIGRATION.md", ("`--font-weight-medium`,\n  `--text-base`, `--spacing`", "`--font-weight-medium`,\n  `--spacing`"))
edit("tests/styles/utility-layer.test.ts", ('words("font-medium px-4 text-base")', 'words("font-medium px-4 [&_p]:leading-relaxed")'),
     ('"--radius-button", "--spacing", "--text-base"]', '"--leading-relaxed", "--radius-button", "--spacing"]'), ('expect(themeReads(names)).toContain("var(--text-base)")', 'expect(themeReads(names)).toContain("var(--leading-relaxed)")'))
