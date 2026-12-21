// The 11.4.0 landing, part 4, round 2 (untracked): the gate's projects, the turn cell alone,
// a JSON report and output inside the run's own cache, the server through the tree's
// private-cache Vite wrapper (LAND4_VITE names it).
import cfg from "./release-11-1-1.config";
const ws = cfg.webServer as Record<string, unknown>;
const projects = (cfg.projects as Array<Record<string, unknown>>).map((p) => ({ ...p, testMatch: ["land4-turn.spec.ts"] }));
export default {
    ...cfg,
    projects,
    outputDir: process.env.LAND4_OUT!,
    reporter: [["list"], ["json", { outputFile: process.env.LAND4_JSON! }]],
    webServer: { ...ws, command: `npx vite --config ${process.env.LAND4_VITE} --host localhost --port ${process.env.GLASS_UI_DEMO_PORT}` },
};
