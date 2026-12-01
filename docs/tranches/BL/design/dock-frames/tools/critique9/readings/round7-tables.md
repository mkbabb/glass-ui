### chromium

| cell | tree | largest step in a frame | largest change in 16.7 ms | half at (ms) | 0.9 at (ms) | end (ms) | ghost: flight (ms) | ghost: leaves after its fade starts (ms) | ghost: strength when it leaves | ghost: transitions that end after its fade starts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ghost | v11.1.1 | 0.109 to 0.123 | 0.213 to 0.221 | 49 to 51 | 100 to 101 | none | 308 to 317 | 125 to 126 | 0.024 to 0.028 | opacity only |
| vt | v11.1.1 | 0.059 to 0.062 | 0.116 to 0.119 | 91 to 92 | 208 to 209 | 300 |  |  |  |  |
| turn | v11.1.1 | 0.051 to 0.057 | 0.095 to 0.101 | 108 | 241 to 242 | 450 |  |  |  |  |
| cascade | v11.1.1 |  |  | entry 0.0791 | entry 0.2307 | range 45% |  |  |  |  |
| ghost | this patch | 0.110 to 0.121 | 0.200 to 0.219 | 49 to 50 | 99 to 100 | 133 | 308 to 318 | 282 to 288 | 0.000 | opacity only |
| vt | this patch | 0.064 to 0.070 | 0.126 to 0.128 | 91 to 92 | 191 to 192 | 291 to 292 |  |  |  |  |
| turn | this patch | 0.042 to 0.043 | 0.078 to 0.081 | 145 to 150 | 313 to 317 | 721 to 725 |  |  |  |  |
| cascade | this patch |  |  | entry 0.0789 | entry 0.2306 | range 57% |  |  |  |  |
| ghost | the stack | 0.109 to 0.119 | 0.215 to 0.219 | 50 to 51 | 99 to 101 | 132 to 133 | 308 to 317 | 283 to 287 | 0.000 | opacity only |
| vt | the stack | 0.063 to 0.072 | 0.126 | 92 | 191 to 192 | 291 to 292 |  |  |  |  |
| turn | the stack | 0.040 to 0.041 | 0.080 | 133 to 150 | 300 to 317 | 708 to 724 |  |  |  |  |
| cascade | the stack |  |  | entry 0.0789 | entry 0.2306 | range 57% |  |  |  |  |

### webkit

| cell | tree | largest step in a frame | largest change in 16.7 ms | half at (ms) | 0.9 at (ms) | end (ms) | ghost: flight (ms) | ghost: leaves after its fade starts (ms) | ghost: strength when it leaves | ghost: transitions that end after its fade starts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ghost | v11.1.1 | 0.210 to 0.223 | 0.206 to 0.219 | 49 to 51 | 99 to 101 | none | 317 to 334 | 132 to 135 | 0.025 to 0.030 | opacity only |
| vt | v11.1.1 | 0.115 to 0.118 | 0.115 to 0.118 | 99 to 100 | 216 to 217 | 300 to 316 |  |  |  |  |
| turn | v11.1.1 | 0.102 | 0.102 | 112 to 114 | 245 to 248 | 462 to 464 |  |  |  |  |
| cascade | v11.1.1 |  |  | entry 0.0791 | entry 0.2307 | range 45% |  |  |  |  |
| ghost | this patch | 0.207 to 0.232 | 0.186 to 0.219 | 49 to 51 | 100 to 102 | 132 to 135 | 315 to 334 | 283 to 284 | 0.000 | opacity only |
| vt | this patch | 0.125 to 0.128 | 0.125 to 0.128 | 99 to 100 | 199 to 200 | 299 to 300 |  |  |  |  |
| turn | this patch | 0.081 | 0.081 | 137 to 145 | 303 to 312 | 703 to 712 |  |  |  |  |
| cascade | this patch |  |  | entry 0.0789 | entry 0.2306 | range 57% |  |  |  |  |
| ghost | the stack | 0.209 to 0.232 | 0.186 to 0.220 | 49 to 50 | 99 to 101 | 132 to 134 | 316 to 334 | 282 to 285 | 0.000 | opacity only |
| vt | the stack | 0.128 | 0.128 | 100 to 101 | 200 to 201 | 300 to 301 |  |  |  |  |
| turn | the stack | 0.081 | 0.081 | 129 to 146 | 309 to 313 | 710 to 712 |  |  |  |  |
| cascade | the stack |  |  | entry 0.0789 | entry 0.2306 | range 57% |  |  |  |  |

