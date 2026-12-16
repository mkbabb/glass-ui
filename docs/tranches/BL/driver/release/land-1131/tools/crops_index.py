#!/usr/bin/env python3
"""crops_index.py: crops/index.html (the before crops carry the label base), the owner's crops side by side, before (v11.3.0) and
after (the head), light and dark, at 1440 and 390, from the PNGs tools/look.mjs wrote."""
import html
import pathlib

C = pathlib.Path(__file__).resolve().parent.parent / "crops"
SHOTS = [
    ("pill", "The selected pill (Table) beside a focused one (Notes), focus moved by keyboard"),
    ("buttons-page-rest", "Destructive Buttons on the page (primary, secondary, quiet), at rest"),
    ("buttons-page-hover", "The same, the primary hovered (a mouse; none at 390)"),
    ("buttons-page-press", "The same, the primary held down under Reduce Motion"),
    ("buttons-card-rest", "Destructive Buttons in a glass Card, at rest"),
    ("buttons-card-hover", "The same, the primary hovered"),
    ("buttons-card-press", "The same, the primary held down under Reduce Motion"),
]
rows = []
for name, caption in SHOTS:
    for theme in ("light", "dark"):
        for w in ("1440", "390"):
            pair = [C / f"{name}.{theme}.{w}.{label}.png" for label in ("base", "after")]
            if not any(p.exists() for p in pair):
                continue
            cells = "".join(
                f'<td>{f"<img src={html.escape(p.name)!r} alt={html.escape(p.stem)!r}>" if p.exists() else "none"}</td>'
                for p in pair
            )
            rows.append(f"<tr><th>{html.escape(caption)}<br><small>{theme}, {w}</small></th>{cells}</tr>")
page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>glass-ui 11.3.1: the crops, before and after</title>
<style>
body {{ font: 14px/1.4 system-ui, sans-serif; margin: 24px; background: #f4f1ec; color: #1c1917; }}
table {{ border-collapse: collapse; }}
th, td {{ border: 1px solid #d6d0c8; padding: 8px; vertical-align: top; text-align: left; }}
th {{ font-weight: 500; max-width: 260px; }}
img {{ max-width: 560px; height: auto; display: block; }}
</style>
</head>
<body>
<h1>glass-ui 11.3.1: the crops</h1>
<p>Chromium, device scale 2, under Reduce Motion. Before is v11.3.0; after is release/11.3.1's head.</p>
<table>
<tr><th></th><th>before (v11.3.0)</th><th>after (11.3.1)</th></tr>
{chr(10).join(rows)}
</table>
</body>
</html>
"""
(C / "index.html").write_text(page)
print(f"crops/index.html: {len(rows)} rows")
