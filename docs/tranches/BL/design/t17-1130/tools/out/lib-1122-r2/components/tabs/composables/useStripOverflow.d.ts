import { type Ref } from "vue";
export declare function useStripOverflow(strip: Ref<HTMLElement | null>, tabs: Ref<HTMLElement[]>, selected: () => number): Readonly<Ref<"" | undefined>>;
