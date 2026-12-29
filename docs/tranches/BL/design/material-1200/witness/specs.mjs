// specs.mjs <demo label> <spec...>: the demo's own visual specs over one built demo, by Playwright's runner in the tree
import path from "node:path"; import { spawn } from "node:child_process"; import { HERE, serve } from "./lib.mjs";
const [label, ...specs] = process.argv.slice(2), s = await serve(path.join(HERE, "demo", label)), T = path.join(HERE, "../trees/t");
const p = spawn("npx", ["playwright", "test", "-c", "tests-visual/playwright.config.ts", "--project=chromium-headless-new", "--workers=1", "--reporter=line", ...specs], { cwd: T, stdio: "inherit", env: { ...process.env, GLASS_UI_DEMO_URL: s.base.replace("127.0.0.1", "localhost"), GLASS_UI_DEMO_PORT: new URL(s.base).port } });
p.on("exit", (c) => { s.close(); process.exit(c ?? 1); });
