| cell | mode | variants | Chromium | WebKit 2311 | WebKit 2370 | edge at t = 0.5 where both draw |
|---|---|---|---|---|---|---|
| none | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c mix (control) | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e+c light-dark() of plain colours | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c relative colours of currentcolor | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e relative of currentcolor, c mix | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e+c light-dark() holding mixes | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e mix, c light-dark() of plain colours | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c system colours | live | 4 | draws 4 | draws 4 | draws 4 | differ |
| root fg light-dark() of mixes, no knob | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| d red, f blue | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue | static | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, c green | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, e yellow | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, e yellow | static | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |

| cell (knobs, mode, scheme) | Chromium (149.0.7827.55) | WebKit 2311 (26.5) | WebKit 2370 (27.2) |
|---|---|---|---|
| rule: none, live, light | 1440 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.065)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.065)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.065)` |
| rule: none, live, light | 390 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.065)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.065)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.065)` |
| rule: none, live, dark | 1440 | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` |
| rule: none, live, dark | 390 | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` | draws, t.5 `color(srgb 0.913726 0.901961 0.886275 / 0.065)` |
| rule: e+c mix (control), live, light | 1440 | draws, t.5 `color(srgb -0.0674812 0.272707 0.364675 / 0.625588)` | **crashes** | draws, t.5 `color(srgb -0.067289 0.272326 0.364752 / 0.625)` |
| rule: e+c mix (control), live, light | 390 | draws, t.5 `color(srgb -0.0674812 0.272707 0.364675 / 0.625588)` | **crashes** | draws, t.5 `color(srgb -0.067289 0.272326 0.364752 / 0.625)` |
| rule: e+c mix (control), live, dark | 1440 | draws, t.5 `color(srgb 0.285912 0.6261 0.71462 / 0.625588)` | **crashes** | draws, t.5 `color(srgb 0.286437 0.626051 0.715026 / 0.625)` |
| rule: e+c mix (control), live, dark | 390 | draws, t.5 `color(srgb 0.285912 0.6261 0.71462 / 0.625588)` | **crashes** | draws, t.5 `color(srgb 0.286437 0.626051 0.715026 / 0.625)` |
| rule: e+c light-dark() of plain colours, live, light | 1440 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.201961)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` |
| rule: e+c light-dark() of plain colours, live, light | 390 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.201961)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` |
| rule: e+c light-dark() of plain colours, live, dark | 1440 | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.201961)` | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.2)` | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.2)` |
| rule: e+c light-dark() of plain colours, live, dark | 390 | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.201961)` | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.2)` | draws, t.5 `color(srgb 0.941176 0.901961 0.862745 / 0.2)` |
| rule: e+c relative colours of currentcolor, live, light | 1440 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.2)` | **crashes** | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` |
| rule: e+c relative colours of currentcolor, live, light | 390 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.2)` | **crashes** | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.2)` |
| rule: e+c relative colours of currentcolor, live, dark | 1440 | draws, t.5 `color(srgb 0.913725 0.901961 0.886275 / 0.2)` | **crashes** | draws, t.5 `color(srgb 0.913725 0.901961 0.886275 / 0.2)` |
| rule: e+c relative colours of currentcolor, live, dark | 390 | draws, t.5 `color(srgb 0.913725 0.901961 0.886275 / 0.2)` | **crashes** | draws, t.5 `color(srgb 0.913725 0.901961 0.886275 / 0.2)` |
| rule: e relative of currentcolor, c mix, live, light | 1440 | draws, t.5 `color(srgb -0.11175 0.316322 0.433214 / 0.500588)` | **crashes** | draws, t.5 `color(srgb -0.111562 0.315898 0.433391 / 0.5)` |
| rule: e relative of currentcolor, c mix, live, light | 390 | draws, t.5 `color(srgb -0.11175 0.316322 0.433214 / 0.500588)` | **crashes** | draws, t.5 `color(srgb -0.111562 0.315898 0.433391 / 0.5)` |
| rule: e relative of currentcolor, c mix, live, dark | 1440 | draws, t.5 `color(srgb 0.129143 0.557215 0.671757 / 0.500588)` | **crashes** | draws, t.5 `color(srgb 0.129615 0.557074 0.672214 / 0.5)` |
| rule: e relative of currentcolor, c mix, live, dark | 390 | draws, t.5 `color(srgb 0.129143 0.557215 0.671757 / 0.500588)` | **crashes** | draws, t.5 `color(srgb 0.129615 0.557074 0.672214 / 0.5)` |
| rule: e+c light-dark() holding mixes, live, light | 1440 | draws, t.5 `color(srgb -0.0674812 0.272707 0.364675 / 0.625588)` | **crashes** | draws, t.5 `color(srgb -0.067289 0.272326 0.364752 / 0.625)` |
| rule: e+c light-dark() holding mixes, live, light | 390 | draws, t.5 `color(srgb -0.0674812 0.272707 0.364675 / 0.625588)` | **crashes** | draws, t.5 `color(srgb -0.067289 0.272326 0.364752 / 0.625)` |
| rule: e+c light-dark() holding mixes, live, dark | 1440 | draws, t.5 `color(srgb 0.285912 0.6261 0.71462 / 0.625588)` | **crashes** | draws, t.5 `color(srgb 0.286437 0.626051 0.715026 / 0.625)` |
| rule: e+c light-dark() holding mixes, live, dark | 390 | draws, t.5 `color(srgb 0.285912 0.6261 0.71462 / 0.625588)` | **crashes** | draws, t.5 `color(srgb 0.286437 0.626051 0.715026 / 0.625)` |
| rule: e mix, c light-dark() of plain colours, live, light | 1440 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.32598)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.325)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.325)` |
| rule: e mix, c light-dark() of plain colours, live, light | 390 | draws, t.5 `color(srgb 0.109804 0.0980392 0.0901961 / 0.32598)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.325)` | draws, t.5 `color(srgb 0.109804 0.098039 0.090196 / 0.325)` |
| rule: e mix, c light-dark() of plain colours, live, dark | 1440 | draws, t.5 `color(srgb 0.918019 0.901961 0.882595 / 0.32598)` | draws, t.5 `color(srgb 0.917949 0.901961 0.882655 / 0.325)` | draws, t.5 `color(srgb 0.917949 0.901961 0.882655 / 0.325)` |
| rule: e mix, c light-dark() of plain colours, live, dark | 390 | draws, t.5 `color(srgb 0.918019 0.901961 0.882595 / 0.32598)` | draws, t.5 `color(srgb 0.917949 0.901961 0.882655 / 0.325)` | draws, t.5 `color(srgb 0.917949 0.901961 0.882655 / 0.325)` |
| rule: e+c system colours, live, light | 1440 | draws, t.5 `color(srgb 0.25098 0.25098 0.25098)` | draws, t.5 `color(srgb 0 0 0 / 0.623529)` | draws, t.5 `color(srgb 0 0 0 / 0.623529)` |
| rule: e+c system colours, live, light | 390 | draws, t.5 `color(srgb 0.25098 0.25098 0.25098)` | draws, t.5 `color(srgb 0 0 0 / 0.623529)` | draws, t.5 `color(srgb 0 0 0 / 0.623529)` |
| rule: e+c system colours, live, dark | 1440 | draws, t.5 `color(srgb 0.75098 0.75098 0.75098)` | draws, t.5 `color(srgb 1 1 1 / 0.623529)` | draws, t.5 `color(srgb 1 1 1 / 0.623529)` |
| rule: e+c system colours, live, dark | 390 | draws, t.5 `color(srgb 0.75098 0.75098 0.75098)` | draws, t.5 `color(srgb 1 1 1 / 0.623529)` | draws, t.5 `color(srgb 1 1 1 / 0.623529)` |
| rule: root fg light-dark() of mixes, no knob, live, light | 1440 | draws, t.5 `color(srgb 0.135433 0.119151 0.106647 / 0.065)` | **crashes** | draws, t.5 `color(srgb 0.135433 0.119151 0.106647 / 0.065)` |
| rule: root fg light-dark() of mixes, no knob, live, light | 390 | draws, t.5 `color(srgb 0.135433 0.119151 0.106647 / 0.065)` | **crashes** | draws, t.5 `color(srgb 0.135433 0.119151 0.106647 / 0.065)` |
| rule: root fg light-dark() of mixes, no knob, live, dark | 1440 | draws, t.5 `color(srgb 0.901644 0.858661 0.815845 / 0.065)` | **crashes** | draws, t.5 `color(srgb 0.901645 0.85866 0.815845 / 0.065)` |
| rule: root fg light-dark() of mixes, no knob, live, dark | 390 | draws, t.5 `color(srgb 0.901644 0.858661 0.815845 / 0.065)` | **crashes** | draws, t.5 `color(srgb 0.901645 0.85866 0.815845 / 0.065)` |
| state: d red, f blue, live, light | 1440 | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` |
| state: d red, f blue, live, light | 390 | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` |
| state: d red, f blue, live, dark | 1440 | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` |
| state: d red, f blue, live, dark | 390 | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` | draws, t.5 `color(srgb 0.392157 0 0.392157)` |
| state: d red, f blue, static, light | 1440 | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` |
| state: d red, f blue, static, light | 390 | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` |
| state: d red, f blue, static, dark | 1440 | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` |
| state: d red, f blue, static, dark | 390 | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` | draws, t.5 `rgb(200, 0, 0)` |
| state: d red, f blue, c green, live, light | 1440 | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` |
| state: d red, f blue, c green, live, light | 390 | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` |
| state: d red, f blue, c green, live, dark | 1440 | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` |
| state: d red, f blue, c green, live, dark | 390 | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` | draws, t.5 `color(srgb 0.392157 0.313726 0)` |
| state: d red, f blue, e yellow, live, light | 1440 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, live, light | 390 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, live, dark | 1440 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, live, dark | 390 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, static, light | 1440 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, static, light | 390 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, static, dark | 1440 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
| state: d red, f blue, e yellow, static, dark | 390 | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` | draws, t.5 `color(srgb 0.392157 0.392157 0.392157)` |
