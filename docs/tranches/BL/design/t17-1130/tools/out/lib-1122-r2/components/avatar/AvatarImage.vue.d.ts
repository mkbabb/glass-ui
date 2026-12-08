import { type ImgHTMLAttributes } from "vue";
interface AvatarImageProps {
    src: string;
    referrerPolicy?: ImgHTMLAttributes["referrerpolicy"];
    crossOrigin?: ImgHTMLAttributes["crossorigin"];
}
declare const __VLS_export: import("vue").DefineComponent<AvatarImageProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<AvatarImageProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
