import { computed as e, getCurrentScope as t, onScopeDispose as n, ref as r } from "vue";
import { createGlobalState as i, useEventListener as a } from "@vueuse/core";
//#region src/composables/keyboard/useKeyboardShortcuts.ts
var o = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform), s = {
	alt: "Alt",
	option: "Alt",
	ctrl: "Control",
	control: "Control",
	meta: "Meta",
	cmd: "Meta",
	command: "Meta",
	shift: "Shift"
};
function c(e) {
	let t = e.split("+").map((e) => e.trim()), n = {
		key: "",
		ctrl: !1,
		meta: !1,
		shift: !1,
		alt: !1,
		mod: !1
	};
	for (let [e, r] of t.entries()) {
		let i = r.toLowerCase(), a = t.length === 1 && e === 0;
		i === "mod" ? a ? n.key = o ? "Meta" : "Control" : n.mod = !0 : i === "ctrl" || i === "control" ? a ? n.key = "Control" : n.ctrl = !0 : i === "meta" || i === "cmd" || i === "command" ? a ? n.key = "Meta" : n.meta = !0 : i === "shift" ? a ? n.key = "Shift" : n.shift = !0 : i === "alt" || i === "option" ? a ? n.key = "Alt" : n.alt = !0 : n.key = r, a && s[i] && (n.key = s[i]);
	}
	return n;
}
var l = {
	space: [" "],
	delete: ["backspace", "delete"],
	enter: ["enter", "return"],
	escape: ["escape", "esc"]
};
function u(e, t) {
	return e.key.toLowerCase() === t.toLowerCase();
}
function d(e, t) {
	let n = t.ctrl || t.mod && !o, r = t.meta || t.mod && o;
	if (!u(t, "Control") && e.ctrlKey !== n || !u(t, "Meta") && e.metaKey !== r || !u(t, "Alt") && e.altKey !== t.alt) return !1;
	let i = e.key.length === 1 && e.shiftKey && !t.shift;
	if (!u(t, "Shift") && !i && e.shiftKey !== t.shift) return !1;
	let a = t.key.toLowerCase(), s = e.key.toLowerCase();
	if (s === a) return !0;
	let c = l[a];
	return !!(c && c.some((e) => e.toLowerCase() === s) || e.code.toLowerCase() === a);
}
function f(e) {
	if (!(e instanceof Element)) return !1;
	let t = e.tagName;
	return !!(t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.isContentEditable || e.closest(".monaco-editor"));
}
function p(e) {
	let t = e.trim().toLowerCase();
	return t === "mod" ? o ? "⌘" : "Ctrl" : t === "shift" ? o ? "⇧" : "Shift" : t === "alt" || t === "option" ? o ? "⌥" : "Alt" : t === "ctrl" || t === "control" ? o ? "⌃" : "Ctrl" : t === "meta" || t === "cmd" || t === "command" ? "⌘" : t === "space" ? o ? "␣" : "Space" : t === "arrowleft" ? "←" : t === "arrowright" ? "→" : t === "arrowup" ? "↑" : t === "arrowdown" ? "↓" : t === "delete" ? o ? "⌫" : "Del" : t === "escape" ? "Esc" : t === "enter" ? "↵" : t === "home" ? "Home" : t === "end" ? "End" : e.trim();
}
function m(e) {
	return e.split("+").map(p);
}
function h(e) {
	return m(e).join(o ? "" : "+");
}
var g = {
	mod: o ? "Command" : "Control",
	ctrl: "Control",
	control: "Control",
	meta: "Command",
	cmd: "Command",
	command: "Command",
	shift: "Shift",
	alt: o ? "Option" : "Alt",
	option: o ? "Option" : "Alt"
}, _ = {
	arrowleft: "Left Arrow",
	arrowright: "Right Arrow",
	arrowup: "Up Arrow",
	arrowdown: "Down Arrow"
};
function v(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function y(e) {
	let t = e.trim(), n = t.toLowerCase();
	if (g[n]) return g[n];
	if (_[n]) return _[n];
	let r = l[n];
	return r ? [n, ...r.filter((e) => {
		let t = e.trim().toLowerCase();
		return !n.startsWith(t);
	})].map(v).join(" or ") : v(t);
}
function b(e) {
	return e.split("+").map(y).join(" ");
}
function x(e) {
	let t = e.key.toLowerCase();
	return t === "escape" || t === "esc";
}
function S(e, t, n, r) {
	if (r.defaultPrevented) return;
	let i = !x(r) && t.length > 0 ? t[t.length - 1].seq : -1, a = x(r) ? [...e].reverse() : e;
	for (let e of a) if (!(e.seq <= i) && (e.options.event ?? "keydown") === n && d(r, e.combo) && !(!e.options.allowInInput && f(r.target))) {
		e.options.preventDefault && r.preventDefault(), e.handler(r);
		return;
	}
}
var C = i(() => {
	let t = /* @__PURE__ */ new Set(), n = [], i = { seq: 0 }, o = r(0);
	return a("keydown", (e) => {
		S(t, n, "keydown", e);
	}), a("keyup", (e) => {
		S(t, n, "keyup", e);
	}), {
		shortcuts: t,
		barriers: n,
		counter: i,
		version: o,
		labeled: e(() => (o.value, [...t].filter((e) => !!e.options.label)))
	};
});
function w(e, r, i = {}) {
	let { shortcuts: a, counter: o, version: s } = C(), l = {
		combo: c(e),
		raw: e,
		handler: r,
		options: i,
		seq: ++o.seq
	};
	a.add(l), s.value++;
	let u = () => {
		a.delete(l) && s.value++;
	};
	return t() && n(u), u;
}
function T() {
	let { barriers: e, counter: t } = C(), n = { seq: t.seq };
	return e.push(n), () => {
		let t = e.indexOf(n);
		t !== -1 && e.splice(t, 1);
	};
}
function E() {
	let { labeled: e } = C();
	return e;
}
//#endregion
export { h as formatCombo, b as formatComboLabel, m as formatComboParts, o as isMac, w as registerShortcut, T as suspendShortcuts, E as useRegisteredShortcuts };
