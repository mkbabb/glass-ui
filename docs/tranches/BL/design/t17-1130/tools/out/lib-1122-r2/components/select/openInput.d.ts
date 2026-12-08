import { type Ref } from "vue";
export type SelectOpenInput = "pointer" | "keyboard";
export interface SelectOpenInputContext {
    readonly input: Readonly<Ref<SelectOpenInput>>;
    mark: (input: SelectOpenInput) => void;
}
export declare function provideSelectOpenInput(): SelectOpenInputContext;
export declare function injectSelectOpenInput(): SelectOpenInputContext | null;
