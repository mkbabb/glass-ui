import { computed as e, ref as t, toValue as n } from "vue";
//#region src/composables/color/useAccentTone.ts
var r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a, o = (e, t) => `${e}|${t.surface ?? ""}|${t.inkContrast ?? ""}|${t.bandStrength ?? ""}`;
function s() {
	return a ??= import("./accent-tone-solve-5H6FY2QO.js").catch(() => null);
}
function c(e, t) {
	let n = i.get(e) ?? /* @__PURE__ */ new Set();
	n.add(t), i.set(e, n);
}
function l(e, t) {
	r.set(e, t);
	let n = i.get(e);
	i.delete(e);
	for (let e of n ?? []) e.value++;
}
function u(i, a = {}) {
	let u = t(0), d = e(() => {
		u.value;
		let e = n(i) || "var(--primary)";
		if (/var\(/.test(e)) return "";
		let t = o(e, a), d = r.get(t);
		return d?.state === "fulfilled" ? d.value : d?.state === "absent" ? "" : d?.state === "pending" ? (c(t, u), "") : (c(t, u), s().then((n) => {
			if (!n) {
				l(t, { state: "absent" });
				return;
			}
			try {
				l(t, {
					state: "fulfilled",
					value: n.solveAccentInk(e, a)
				});
			} catch (n) {
				console.warn(`useAccentTone: ink solve failed for ${e}; using the CSS fallback ink`, n), l(t, { state: "absent" });
			}
		}), r.set(t, { state: "pending" }), "");
	});
	return {
		toneStyle: e(() => {
			let e = { "--tone": n(i) || "var(--primary)" }, t = d.value;
			return t && (e["--accent-ink-resolved"] = t), e;
		}),
		ink: d
	};
}
//#endregion
export { u as t };
