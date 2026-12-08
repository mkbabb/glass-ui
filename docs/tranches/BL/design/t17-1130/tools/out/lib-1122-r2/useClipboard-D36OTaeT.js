import { computed as e, onScopeDispose as t, ref as n } from "vue";
//#region src/composables/dom/useClipboard.ts
async function r(e) {
	if (typeof navigator > "u" || !navigator.clipboard?.writeText) return {
		ok: !1,
		reason: "no-api"
	};
	try {
		return await navigator.clipboard.writeText(e), { ok: !0 };
	} catch (e) {
		return console.warn("[useClipboard] clipboard writeText rejected:", e), {
			ok: !1,
			reason: "clipboard-api"
		};
	}
}
function i(i = {}) {
	let a = n("idle"), o = e(() => a.value), s = !0, c = 0, l = null;
	function u() {
		l != null && (clearTimeout(l), l = null);
	}
	function d() {
		s && (c++, u(), a.value = "idle");
	}
	function f(e) {
		let t = r(e);
		return i.timeoutMs == null ? t : new Promise((e) => {
			l = setTimeout(() => {
				l = null, e({
					ok: !1,
					reason: "clipboard-api"
				});
			}, i.timeoutMs), t.then(e);
		});
	}
	async function p(e) {
		let t = ++c;
		u(), a.value = "pending";
		let n = await f(e);
		return !s || t !== c ? n : (u(), n.ok ? (a.value = "success", l = setTimeout(() => {
			s && t === c && (a.value = "idle"), l = null;
		}, i.resetMs ?? 1500), n) : (a.value = "failure", i.onCopyError?.(n.reason), n));
	}
	return t(() => {
		s = !1, c++, u();
	}), {
		status: o,
		copy: p,
		invalidate: d
	};
}
//#endregion
export { r as n, i as t };
