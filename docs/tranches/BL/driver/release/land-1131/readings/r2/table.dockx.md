### The critic's eleven cells (critic-r1/dockx.mjs), live, fine 1440

Engines as they name themselves: Chromium 149.0.7827.55, WebKit 2311 26.5, WebKit 2370 27.2.

| cell | scheme | Chromium | WebKit 2311 | WebKit 2370 |
|---|---|---|---|---|
| none | light | draws | draws | draws |
| none | dark | draws | draws | draws |
| e+c light-dark(mix, plain), the mix not drawn | dark | draws | draws | draws |
| e+c light-dark(plain, mix), the mix not drawn | light | draws | draws | draws |
| root fg light-dark(mix, plain), no knob, the mix not drawn | dark | draws | draws | draws |
| root fg light-dark(plain, mix), no knob, the mix not drawn | light | draws | draws | draws |
| e+c mix (control) | light | draws | **crashes at load** | draws |
| e+c light-dark(mix, plain), the mix drawn | light | draws | **crashes at load** | draws |
| e+c light-dark(plain, mix), the mix drawn | dark | draws | **crashes at load** | draws |
| root fg light-dark(mix, plain), no knob, the mix drawn | light | draws | **crashes at load** | draws |
| root fg light-dark(plain, mix), no knob, the mix drawn | dark | draws | **crashes at load** | draws |

### This round's eleven cells (tools/dockx-r2.mjs), live, fine 1440

Engines as they name themselves: Chromium 149.0.7827.55, WebKit 2311 26.5, WebKit 2370 27.2.

| cell | scheme | Chromium | WebKit 2311 | WebKit 2370 |
|---|---|---|---|---|
| e+c light-dark(relative of currentcolor, plain), the relative colour not drawn | dark | draws | draws | draws |
| e+c light-dark(relative of currentcolor, plain), the relative colour drawn | light | draws | **crashes at load** | draws |
| e light-dark(mix, plain), c light-dark(plain, mix): one end holds a mix | light | draws | draws | draws |
| e light-dark(mix, plain), c light-dark(plain, mix): one end holds a mix | dark | draws | draws | draws |
| none, turned | light → dark | draws | draws | draws |
| none, turned | dark → light | draws | draws | draws |
| e light-dark(mix, plain), c light-dark(plain, mix), turned | light → dark | draws | draws | draws |
| e+c light-dark(mix, plain), turned to the mix | dark → light | draws | **crashes at the turn** | draws |
| e+c light-dark(plain, mix), turned to the mix | light → dark | draws | **crashes at the turn** | draws |
| root fg light-dark(mix, plain), no knob, turned to the mix | dark → light | draws | **crashes at the turn** | draws |
| root fg light-dark(plain, mix), no knob, turned to the mix | light → dark | draws | **crashes at the turn** | draws |
