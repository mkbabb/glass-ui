from ed import *
sub("src/components/configurator/Configurator.vue","scrim). `shadow-cartoon` adds the static technicolor cel cast (a direct\n                                // box-shadow utility — the cast is static on a\n                                // chip,","scrim). `shadow-cartoon` adds the static\n                                // technicolor cel cast (a direct box-shadow\n                                // utility: the cast is static on a chip,")
sub("src/styles/glass/material.css","state machine below). On release it settles by the opacity transition below. */","state machine below), and it settles on release by\n           the opacity transition. */")
sub("src/components/toggle-group/ToggleGroupItem.vue","`.focus-ring`. It does not scale on press. It declares\n * ZERO of those values itself:","`.focus-ring`. It does not\n * scale on press. It declares ZERO of those values itself:")
sub("src/styles/glass/glass-capsule.css","         or a glass Button — and their selected fill shrank to a\n         rectangle the width","         or a glass Button — and their selected fill shrank to a rectangle the width")
A="docs/design/affordance-map.md"
sub(A,"keyed off `--focus-ring-shadow`","keyed off `--focus-ring-color`")
sub(A,"(`.focus-ring`'s `--focus-ring-shadow`, OR","(`.focus-ring`'s outline, OR")
sub(A,"✓ `useSpringPress`+`tap-squish` `--glass-btn-press-t`","✓ `useSpringPress`+`tap-squish`")
