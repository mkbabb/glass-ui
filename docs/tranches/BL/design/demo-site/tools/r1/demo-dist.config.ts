// The demo's dist build with a private Vite cache: copied into a lane tree as
// .demo-dist.config.ts, untracked, and passed to `vite build --config`.
import { mergeConfig } from "vite";
import base from "./demo/vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.GLASS_REL_VITE_CACHE! });
