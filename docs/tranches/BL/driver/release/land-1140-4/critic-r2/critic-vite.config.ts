import { mergeConfig } from "vite";
import base from "./vite.config";
export default mergeConfig(base, { cacheDir: process.env.CRITIC_VITE_CACHE!, optimizeDeps: { entries: ["index.html"] } });
