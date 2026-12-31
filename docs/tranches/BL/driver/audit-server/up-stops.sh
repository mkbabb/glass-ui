#!/usr/bin/env bash
# The slider with stops and the three-state chip, on 5624. Run through guarded --light.
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
exec node "$B/design/dock/owner-1229/trees/serve.mjs" "$B/driver/audit-server/trees/stops" 5624
