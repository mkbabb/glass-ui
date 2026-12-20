// nogpu.cjs: MEASURE-13 part M, preloaded into every browser run of the queue but the cost cell's (NODE_OPTIONS
// --require). The machine's rule for this pass: Chromium is Playwright's headless shell, and only the frame-cost cell
// runs on the GPU lane. Some earlier tools launch Chromium with `--use-angle=metal --enable-gpu-rasterization`; this
// drops those flags (and the GPU lane's own) from any chromium.launch, and leaves every other argument and engine as is.
const pw = require("/Users/mkbabb/Programming/glass-ui/node_modules/playwright");
const GPU = /^--(use-angle=metal|enable-gpu|enable-gpu-rasterization|ignore-gpu-blocklist)$/;
const orig = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = (o = {}) => orig({ ...o, args: (o.args || []).filter((a) => !GPU.test(a)) });
