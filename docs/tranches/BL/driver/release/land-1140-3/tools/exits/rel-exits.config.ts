import cfg from "./release-11-1-1.config";
const ws = cfg.webServer as Record<string, unknown>;
export default { ...cfg, webServer: { ...ws, command: "npx vite --config .rel-vite.config.ts --host localhost --port " + process.env.GLASS_UI_DEMO_PORT } };
