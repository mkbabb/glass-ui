import { type HTMLAttributes } from "vue";
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarShape = "circle" | "square";
export type AvatarIdentityProps = {
    label: string;
    labelledBy?: never;
    decorative?: false;
} | {
    label?: never;
    labelledBy: string;
    decorative?: false;
} | {
    label?: never;
    labelledBy?: never;
    decorative: true;
};
export type AvatarProps = AvatarIdentityProps & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
};
declare var __VLS_8: {}, __VLS_10: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_8) => any;
} & {
    status?: (props: typeof __VLS_10) => any;
};
declare const __VLS_base: import("vue").DefineComponent<({
    label: string;
    labelledBy?: never;
    decorative?: false;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
}) | ({
    label?: never;
    labelledBy: string;
    decorative?: false;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
}) | ({
    label?: never;
    labelledBy?: never;
    decorative: true;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
}), {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<({
    label: string;
    labelledBy?: never;
    decorative?: false;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
}) | ({
    label?: never;
    labelledBy: string;
    decorative?: false;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
}) | ({
    label?: never;
    labelledBy?: never;
    decorative: true;
} & {
    size?: AvatarSize;
    shape?: AvatarShape;
    class?: HTMLAttributes["class"];
})> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
