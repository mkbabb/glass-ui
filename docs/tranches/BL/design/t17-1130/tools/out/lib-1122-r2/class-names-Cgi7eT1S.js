//#region src/components/_shared/class-names.ts
function e(...e) {
	let i = r(...e), a = n.get(i);
	return a === void 0 && (a = u(i), n.size >= t && n.clear(), n.set(i, a)), a;
}
var t = 1024, n = /* @__PURE__ */ new Map();
function r(...e) {
	let t = [], n = (e) => {
		if (e) if (typeof e == "string" || typeof e == "number") t.push(String(e));
		else if (Array.isArray(e)) e.forEach(n);
		else for (let [n, r] of Object.entries(e)) r && t.push(n);
	};
	return e.forEach(n), t.join(" ");
}
var i = [
	"2xs",
	"xs",
	"sm",
	"md",
	"lg",
	"xl",
	"2xl",
	"none",
	"inner",
	"cartoon",
	"cartoon-hover",
	"elevated",
	"modal",
	"soft",
	"focus-ring",
	"glass-floating",
	"glass-overlay",
	"glass-quiet",
	"glass-resting",
	"glass-wash"
], a = [
	"2xs",
	"xs",
	"sm",
	"md",
	"lg",
	"none",
	"depth",
	"engraved"
];
function o(e, t, n = !1) {
	let r = String.raw`(?:color:|#|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\()`, i = String.raw`(?:${t.join("|")}|\[(?!${r}).+\]|\((?!${r}).+\))`;
	return new RegExp(String.raw`^${e}(?:-${i})${n ? "?" : ""}(?:/.+)?$`);
}
var s = [
	["font-size", /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/],
	["font-size", /^text-[[(](?:length|percentage|absolute-size|relative-size):/],
	["font-size", /^text-(micro|small|caption|body|prose|heading|subheading|title|display|display-hero|display-mega|display-audacious|display-1|display-2|display-3|display-4|display-5|dropdown|dropdown-secondary|proportional-headline|proportional-kicker|hero|math|math-body|mono-caption|mono-small|mono-prose|mono-micro)$/],
	["font-weight", /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/],
	["font-family", /^font-(sans|serif|mono)$/],
	["font-style", /^(italic|not-italic)$/],
	["text-align", /^text-(left|center|right|justify|start|end)$/],
	["text-transform", /^(uppercase|lowercase|capitalize|normal-case)$/],
	["text-decoration", /^(underline|overline|line-through|no-underline)$/],
	["text-shadow", o("text-shadow", a)],
	["text-shadow-color", /^text-shadow-/],
	["text-color", /^text-/],
	["padding-x", /^px-/],
	["padding-y", /^py-/],
	["padding-t", /^pt-/],
	["padding-r", /^pr-/],
	["padding-b", /^pb-/],
	["padding-l", /^pl-/],
	["padding-s", /^ps-/],
	["padding-e", /^pe-/],
	["padding", /^p-/],
	["margin-x", /^-?mx-/],
	["margin-y", /^-?my-/],
	["margin-t", /^-?mt-/],
	["margin-r", /^-?mr-/],
	["margin-b", /^-?mb-/],
	["margin-l", /^-?ml-/],
	["margin-s", /^-?ms-/],
	["margin-e", /^-?me-/],
	["margin", /^-?m-/],
	["gap-x", /^gap-x-/],
	["gap-y", /^gap-y-/],
	["gap", /^gap-/],
	["width", /^w-/],
	["height", /^h-/],
	["min-width", /^min-w-/],
	["min-height", /^min-h-/],
	["max-width", /^max-w-/],
	["max-height", /^max-h-/],
	["size", /^size-/],
	["bg-image", /^bg-[[(](?:image:|url\()/],
	["bg-size", /^bg-[[(](?:length|size|bg-size):/],
	["bg-position", /^bg-[[(](?:position|percentage):/],
	["bg-color", /^bg-/],
	["border-color", /^border-(?:[a-z]+-\d+|black|white|transparent|current|inherit)/],
	["border-width", /^border(?:-x|-y|-t|-r|-b|-l|-s|-e)?(?:-\d+|-0|)$/],
	["ring-color", /^ring-(?:[a-z]+-\d+|black|white|transparent)/],
	["ring-width", /^ring(?:-\d+|-0|)$/],
	["rounded-ss", /^rounded-ss(?:-.+)?$/],
	["rounded-se", /^rounded-se(?:-.+)?$/],
	["rounded-ee", /^rounded-ee(?:-.+)?$/],
	["rounded-es", /^rounded-es(?:-.+)?$/],
	["rounded-tl", /^rounded-tl(?:-.+)?$/],
	["rounded-tr", /^rounded-tr(?:-.+)?$/],
	["rounded-br", /^rounded-br(?:-.+)?$/],
	["rounded-bl", /^rounded-bl(?:-.+)?$/],
	["rounded-s", /^rounded-s(?:-.+)?$/],
	["rounded-e", /^rounded-e(?:-.+)?$/],
	["rounded-t", /^rounded-t(?:-.+)?$/],
	["rounded-r", /^rounded-r(?:-.+)?$/],
	["rounded-b", /^rounded-b(?:-.+)?$/],
	["rounded-l", /^rounded-l(?:-.+)?$/],
	["rounded", /^rounded(?:-.+)?$/],
	["display", /^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|table|hidden|contents|flow-root)$/],
	["position", /^(static|fixed|absolute|relative|sticky)$/],
	["overflow", /^overflow-(auto|hidden|clip|visible|scroll)$/],
	["overflow-x", /^overflow-x-/],
	["overflow-y", /^overflow-y-/],
	["flex", /^flex-(1|auto|none|initial)$/],
	["flex-direction", /^flex-(row|row-reverse|col|col-reverse)$/],
	["flex-wrap", /^flex-(wrap|wrap-reverse|nowrap)$/],
	["items", /^items-/],
	["justify", /^justify-/],
	["self", /^self-/],
	["place-items", /^place-items-/],
	["place-content", /^place-content-/],
	["opacity", /^opacity-/],
	["z-index", /^-?z-/],
	["cursor", /^cursor-/],
	["pointer-events", /^pointer-events-/],
	["select", /^select-/],
	["shadow", o("shadow", i, !0)],
	["shadow-color", /^shadow-/]
];
function c(e) {
	let t = -1, n = 0;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		i === "[" || i === "(" ? n += 1 : i === "]" || i === ")" ? --n : i === ":" && n === 0 && (t = r);
	}
	let r = t === -1 ? "" : e.slice(0, t + 1), i = t === -1 ? e : e.slice(t + 1);
	return i.startsWith("!") && (i = i.slice(1)), {
		scope: r,
		core: i
	};
}
function l(e) {
	for (let [t, n] of s) if (n.test(e)) return t;
	return null;
}
function u(e) {
	if (!e) return "";
	let t = e.split(/\s+/).filter(Boolean);
	if (t.length === 0) return "";
	let n = /* @__PURE__ */ new Map(), r = Array(t.length).fill(!0);
	for (let e = 0; e < t.length; e += 1) {
		let i = t[e], { scope: a, core: o } = c(i), s = l(o);
		if (s === null) continue;
		let u = `${a}|${s}`, d = n.get(u);
		d !== void 0 && (r[d] = !1), n.set(u, e);
	}
	let i = [];
	for (let e = 0; e < t.length; e += 1) r[e] && i.push(t[e]);
	return i.join(" ");
}
//#endregion
export { r as n, e as t };
