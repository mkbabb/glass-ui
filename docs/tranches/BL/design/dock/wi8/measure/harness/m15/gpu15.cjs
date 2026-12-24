// gpu.cjs: MEASURE-14 part H.1 (RU-381 as amended M13-10; ORCH-LINES-13 item 3). Preloaded into every browser run of
// the fourteenth (NODE_OPTIONS --require), in place of m13m/nogpu.cjs, which is retired. Every chromium.launch of the
// headless shell gets the flags part H used (`--use-angle=metal --enable-gpu-rasterization`) unless its own arguments
// already name an ANGLE backend (the cost cell's GPU lane, `--use-angle=metal --enable-gpu --ignore-gpu-blocklist`,
// keeps its own). Right after the launch the renderer string is read once in a throwaway context (WebGL's unmasked
// renderer), printed on stderr, appended to $GPU14_LOG (default logs/m14/renderer.log) with the launch's arguments, and
// kept on the browser as `browser.__renderer14`, so a reader can write it into its own log. A run that must read
// without the flags (the calibration's control) sets GPU14_OFF=1, and its renderer is logged the same way. WebKit and
// every other launch are left as they are.
const fs = require("node:fs");
const path = require("node:path");
const pw = require(require("node:path").join(process.cwd(), "node_modules/playwright"));
const LOG = process.env.GPU14_LOG || path.join(__dirname, "..", "..", "logs", "m14", "renderer.log");
const FLAGS = ["--use-angle=metal", "--enable-gpu-rasterization"];
const orig = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async (o = {}) => {
    let args = o.args || [];
    if (process.env.GPU14_OFF === "1") args = args.filter((x) => !/^--(use-angle=|enable-gpu|enable-gpu-rasterization|ignore-gpu-blocklist)/.test(x));
    else if (!args.some((x) => x.startsWith("--use-angle="))) args = [...args, ...FLAGS];
    const b = await orig({ ...o, args });
    let r = "unread";
    try {
        const c = await b.newContext();
        try {
            const p = await c.newPage();
            r = await p.evaluate(() => {
                const g = document.createElement("canvas").getContext("webgl");
                if (!g) return "no webgl";
                const e = g.getExtension("WEBGL_debug_renderer_info");
                return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER);
            });
        } finally { await c.close(); }
    } catch (e) { r = "unread: " + String(e).slice(0, 80); }
    b.__renderer14 = r;
    process.env.GPU14_RENDERER = r;
    const line = `${new Date().toISOString()} pid ${process.pid} ${path.basename(process.argv[1] || "?")} args [${args.join(" ")}] renderer "${r}"${/Metal/.test(r) ? "" : " NOT METAL"}\n`;
    try { fs.mkdirSync(path.dirname(LOG), { recursive: true }); fs.appendFileSync(LOG, line); } catch {}
    process.stderr.write(`[gpu14] chromium renderer: ${r}\n`);
    return b;
};
