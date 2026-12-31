# A dock where the blur is not drawn (2026-12-30 22:49, from the orchestrator)

/eddiediff's pictures show headless Chromium drawing the dock's blur at one pixel a point and not at two or three: `/Users/mkbabb/Programming/.u-formation-scratch/eddiediff-2026-12-30/shots/rev4b/sheets/blur-by-scale.png`. Whether a real screen drops it is being read (`driver/audit-server/blur/blur.mjs`).

The rule: a dock's words hold 4.5 to 1 with no blur drawn, and heavy text behind it must not be readable through it. Read the dock at 1, 2 and 3 pixels a point over a page of bold text, light and dark, in the GPU lane and in WebKit; count a picture where the blur is missing. If text reads through, raise the strength or say what tells the page the blur is absent. Critic: this is part of the brief.

Read at 22:53 (`node driver/audit-server/blur/blur.mjs`): on ANGLE Metal the blur is smooth at 1, 2 and 3 pixels a point (steepest step 3, 1, 1 of 255). In software it is smooth at 1 and leaves faint hard edges at 2 and 3 (2, 10, 10). The missing blur itself was not reproduced. So judge a dock's glass at 2x in the GPU lane only, and WebKit for itself. The rule on words stands.
