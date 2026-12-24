// spec.mjs <dist> <spec...>: the tree's own visual specs against a built demo served from this process. Run under the guard.
import { spawn } from "node:child_process";
import { serve } from "./serve.mjs";
const [dist, ...specs] = process.argv.slice(2);
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200/trees/t";
const s = await serve(dist);
const p = spawn(process.execPath, [`${T}/node_modules/@playwright/test/cli.js`, "test", "-c", "tests-visual/playwright.config.ts", "--workers=1", "--project=chromium-headless-new", ...specs], { cwd: T, stdio: "inherit", env: { ...process.env, GLASS_UI_DEMO_URL: `http://127.0.0.1:${s.address().port}` } });
p.on("exit", (c) => { s.close(); s.closeAllConnections(); process.exitCode = c ?? 1; });
