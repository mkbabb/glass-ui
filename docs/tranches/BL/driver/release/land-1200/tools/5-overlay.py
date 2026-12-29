"""5-overlay.py: overlay-1200 over corners-1200. Only the opening comment of the foundation's sheet meets; paths-1200 rewrote it."""
from settle import *
fix("src/styles/index.css", ours)
lane("MIGRATION", "overlay") if "\n### " in (D / "overlay-1200/MIGRATION-12.0.0.md").read_text() else section("MIGRATION.md", "### Overlays\n\n" + (D / "overlay-1200/MIGRATION-12.0.0.md").read_text())
section("CHANGELOG.md", (D / "overlay-1200/CHANGELOG-12.0.0.md").read_text())
left()
