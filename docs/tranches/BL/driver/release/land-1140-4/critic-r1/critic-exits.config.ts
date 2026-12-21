import cfg from "./release-11-1-1.config";
const ws = cfg.webServer as Record<string, unknown>;
const projects = (cfg.projects as Array<Record<string, unknown>>).map((p) => ({ ...p, testMatch: [...(p.testMatch as string[]), "critic-r1.spec.ts"] }));
export default { ...cfg, projects, outputDir: process.env.CRITIC_OUT!, reporter: [["list"], ["json", { outputFile: process.env.CRITIC_JSON! }]], webServer: { ...ws, command: "npx vite --config .critic-vite.config.ts --host localhost --port " + process.env.GLASS_UI_DEMO_PORT } };
