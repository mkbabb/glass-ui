import { mergeConfig } from "vite";
import base from "./vitest.config";
export default mergeConfig(base, { cacheDir: process.env.CRITIC_VITE_CACHE! });
