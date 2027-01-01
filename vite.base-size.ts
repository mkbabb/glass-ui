import postcss, { type Plugin } from "postcss";

/**
 * vite.base-size — every `rem` glass writes is a multiple of `--ui-base-size`.
 *
 * A page that sets `--ui-base-size: 14px` draws glass as a 14px root would, whatever its
 * own root font size is. Unset, the base is `1rem`, so a page that sets nothing draws as
 * it always has and follows the reader's own text size.
 *
 * The sources keep writing `rem`, and the build turns each one into
 * `calc(<n> * var(--ui-base-size, 1rem))`: a new rule is covered the day it is written,
 * and no sheet can forget the base. The property is never declared, so a page's own
 * declaration wins from any layer and any import order. Set it where glass's tokens
 * resolve: `:root`, or `:host` in a shadow root that loads the sheet.
 *
 * Two places keep their `rem`, because CSS reads no custom property there: the condition of
 * an at-rule (`@media`, `@container`) and an `@property` initial value.
 */
const REM =
    /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)|var\(\s*--ui-base-size\s*,\s*1rem\s*\)|(?<![\w.#-])([+-]?(?:\d+\.?\d*|\.\d+))rem\b/g;

export function onBaseSize(value: string): string {
    return value.replace(REM, (match, count: string | undefined) => {
        if (count === undefined) return match;
        const times = Number(count);
        if (times === 0) return match;
        return times === 1 ? "var(--ui-base-size,1rem)" : `calc(${times}*var(--ui-base-size,1rem))`;
    });
}

/** The pass over one stylesheet. A second run changes nothing. */
export function baseSize(): Plugin {
    return {
        postcssPlugin: "glass-ui:base-size",
        OnceExit(root) {
            root.walkDecls((decl) => {
                if (!decl.value.includes("rem")) return;
                const parent = decl.parent;
                if (parent?.type === "atrule" && "name" in parent && parent.name === "property") return;
                decl.value = onBaseSize(decl.value);
            });
        },
    };
}
baseSize.postcss = true as const;

/** The same pass over text, for the sheets the build copies rather than compiles. */
export function baseSizeCss(css: string): string {
    return css.includes("rem") ? postcss([baseSize()]).process(css, { from: undefined }).css : css;
}
