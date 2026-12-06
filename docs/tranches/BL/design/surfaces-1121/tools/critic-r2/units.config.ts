// The tree's own vitest config with Vite's cache kept in the lane's cache folder.
import { mergeConfig } from "vitest/config";
import base from "./vitest.config";
export default mergeConfig(base, { cacheDir: process.env.CRITIC_CACHE });
