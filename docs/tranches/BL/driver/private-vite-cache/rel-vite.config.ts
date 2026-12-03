import { mergeConfig } from "vite";
import base from "./vite.config";
export default mergeConfig(base, { cacheDir: process.env.GLASS_REL_VITE_CACHE!, optimizeDeps: { entries: ["index.html"] } });
