import { resolve } from "node:path";
import { mergeConfig } from "vite";
import demo from "./demo/vite.demo-dist.config";

export default mergeConfig(demo, {
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                sci: resolve(__dirname, "sci.html"),
                sci4: resolve(__dirname, "sci4.html"),
                sci9: resolve(__dirname, "sci9.html"),
                crit5: resolve(__dirname, "crit5.html"),
                crit6: resolve(__dirname, "crit6.html"),
                v11: resolve(__dirname, "v11.html"),
                crit7: resolve(__dirname, "crit7.html"),
                crit8: resolve(__dirname, "crit8.html"),
            },
        },
    },
});
