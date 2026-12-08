import type { ScrollToOptions } from "./types.js";
export declare function useScrollTo(options: ScrollToOptions): {
    scrollTo: (id: string) => void;
    cancel: () => void;
};
