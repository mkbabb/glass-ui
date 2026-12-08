import { type Ref } from "vue";
/** Read the current OS preference without subscribing (SSR-safe). */
export declare function readReducedMotion(): boolean;
/** Share one reactive OS preference and one MediaQueryList listener. */
export declare function useReducedMotion(): Readonly<Ref<boolean>>;
