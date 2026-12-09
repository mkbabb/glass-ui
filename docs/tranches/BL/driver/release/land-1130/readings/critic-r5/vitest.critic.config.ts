// Critic round 5: the unit config with `@glass` pointed at GLASS_SRC (a state's src).
import { defineConfig } from "vitest/config";
import base from "./vitest.config";

export default defineConfig({
    ...base,
    resolve: { ...base.resolve, alias: { "@glass": process.env.GLASS_SRC ?? "" } },
});
