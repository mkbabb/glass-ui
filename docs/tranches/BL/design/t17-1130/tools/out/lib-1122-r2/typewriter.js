import "./typewriter.css";
import { n as e } from "./useReducedMotion-vCXA_vyM.js";
import { t } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { Fragment as n, computed as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, defineComponent as c, normalizeClass as l, onMounted as u, onScopeDispose as d, onUnmounted as f, openBlock as p, ref as m, renderList as h, toDisplayString as g, unref as _, watch as v } from "vue";
//#region src/components/typewriter/types.ts
var y = {
	ngramSize: {
		min: 1,
		max: 3
	},
	baseSpeed: 150,
	variance: .4,
	errorRate: .015,
	firstAnimationSpeedFactor: .6,
	maxCharsBeforeNotice: 4,
	continueAfterTypoProbability: .6,
	sequentialTypoDecay: .3,
	correctionSpeedMultiplier: .5,
	correctionBaseDelay: 40,
	backspaceBaseDelay: 30,
	backspaceAcceleration: .08,
	preBackspacePause: 200,
	postBackspacePause: 150,
	cursorVisible: !0,
	cursorBlink: !0,
	cursorChar: "|",
	pauseAfterType: 3e3,
	pauseAfterDelete: 800,
	deletingSpeed: 70,
	respectReducedMotion: !0,
	loop: !1
}, b = {
	1: {
		row: 0,
		col: 1,
		finger: "pinky",
		hand: "left"
	},
	2: {
		row: 0,
		col: 2,
		finger: "ring",
		hand: "left"
	},
	3: {
		row: 0,
		col: 3,
		finger: "middle",
		hand: "left"
	},
	4: {
		row: 0,
		col: 4,
		finger: "index",
		hand: "left"
	},
	5: {
		row: 0,
		col: 5,
		finger: "index",
		hand: "left"
	},
	6: {
		row: 0,
		col: 6,
		finger: "index",
		hand: "right"
	},
	7: {
		row: 0,
		col: 7,
		finger: "index",
		hand: "right"
	},
	8: {
		row: 0,
		col: 8,
		finger: "middle",
		hand: "right"
	},
	9: {
		row: 0,
		col: 9,
		finger: "ring",
		hand: "right"
	},
	0: {
		row: 0,
		col: 10,
		finger: "pinky",
		hand: "right"
	},
	q: {
		row: 1,
		col: 1,
		finger: "pinky",
		hand: "left"
	},
	w: {
		row: 1,
		col: 2,
		finger: "ring",
		hand: "left"
	},
	e: {
		row: 1,
		col: 3,
		finger: "middle",
		hand: "left"
	},
	r: {
		row: 1,
		col: 4,
		finger: "index",
		hand: "left"
	},
	t: {
		row: 1,
		col: 5,
		finger: "index",
		hand: "left"
	},
	y: {
		row: 1,
		col: 6,
		finger: "index",
		hand: "right"
	},
	u: {
		row: 1,
		col: 7,
		finger: "index",
		hand: "right"
	},
	i: {
		row: 1,
		col: 8,
		finger: "middle",
		hand: "right"
	},
	o: {
		row: 1,
		col: 9,
		finger: "ring",
		hand: "right"
	},
	p: {
		row: 1,
		col: 10,
		finger: "pinky",
		hand: "right"
	},
	a: {
		row: 2,
		col: 1,
		finger: "pinky",
		hand: "left"
	},
	s: {
		row: 2,
		col: 2,
		finger: "ring",
		hand: "left"
	},
	d: {
		row: 2,
		col: 3,
		finger: "middle",
		hand: "left"
	},
	f: {
		row: 2,
		col: 4,
		finger: "index",
		hand: "left"
	},
	g: {
		row: 2,
		col: 5,
		finger: "index",
		hand: "left"
	},
	h: {
		row: 2,
		col: 6,
		finger: "index",
		hand: "right"
	},
	j: {
		row: 2,
		col: 7,
		finger: "index",
		hand: "right"
	},
	k: {
		row: 2,
		col: 8,
		finger: "middle",
		hand: "right"
	},
	l: {
		row: 2,
		col: 9,
		finger: "ring",
		hand: "right"
	},
	";": {
		row: 2,
		col: 10,
		finger: "pinky",
		hand: "right"
	},
	z: {
		row: 3,
		col: 1,
		finger: "pinky",
		hand: "left"
	},
	x: {
		row: 3,
		col: 2,
		finger: "ring",
		hand: "left"
	},
	c: {
		row: 3,
		col: 3,
		finger: "middle",
		hand: "left"
	},
	v: {
		row: 3,
		col: 4,
		finger: "index",
		hand: "left"
	},
	b: {
		row: 3,
		col: 5,
		finger: "index",
		hand: "left"
	},
	n: {
		row: 3,
		col: 6,
		finger: "index",
		hand: "right"
	},
	m: {
		row: 3,
		col: 7,
		finger: "index",
		hand: "right"
	},
	",": {
		row: 3,
		col: 8,
		finger: "middle",
		hand: "right"
	},
	".": {
		row: 3,
		col: 9,
		finger: "ring",
		hand: "right"
	},
	"/": {
		row: 3,
		col: 10,
		finger: "pinky",
		hand: "right"
	},
	" ": {
		row: 4,
		col: 5,
		finger: "thumb",
		hand: "right"
	},
	"'": {
		row: 2,
		col: 11,
		finger: "pinky",
		hand: "right"
	},
	"\"": {
		row: 2,
		col: 11,
		finger: "pinky",
		hand: "right"
	},
	"?": {
		row: 3,
		col: 10,
		finger: "pinky",
		hand: "right"
	},
	"!": {
		row: 0,
		col: 1,
		finger: "pinky",
		hand: "left"
	},
	"-": {
		row: 0,
		col: 11,
		finger: "pinky",
		hand: "right"
	},
	"=": {
		row: 0,
		col: 12,
		finger: "pinky",
		hand: "right"
	}
}, x = (e, t) => {
	let n = b[e.toLowerCase()], r = b[t.toLowerCase()];
	if (!n || !r) return 250;
	if (n.hand !== r.hand) return 150 + Math.random() * 50;
	if (n.row === r.row && n.col === r.col) return 350 + Math.random() * 100;
	let i = Math.abs(n.col - r.col);
	return i === 1 && n.row === r.row ? 180 + Math.random() * 40 : n.row === 2 && r.row === 2 ? 200 + Math.random() * 50 : n.row === 2 && r.row !== 2 || n.row !== 2 && r.row === 2 ? 280 + Math.random() * 70 : (n.row === 3 || r.row === 3) && (["pinky", "ring"].includes(n.finger) || ["pinky", "ring"].includes(r.finger)) ? 320 + Math.random() * 80 : Math.abs(n.row - r.row) > 1 || i > 2 ? 300 + Math.random() * 100 : 250 + Math.random() * 50;
}, S = {
	0: 0,
	1: .25,
	2: .5,
	3: .75,
	4: 0
}, C = 1.2, w = 1;
function T(e, t) {
	let n = S[e.row] ?? 0, r = S[t.row] ?? 0, i = e.col + n - (t.col + r), a = e.row - t.row;
	return Math.sqrt(i * i + a * a);
}
var E = {}, D = Object.entries(b).filter(([e]) => /^[a-z]$/.test(e));
for (let [e, t] of D) {
	let n = [];
	for (let [r, i] of D) e !== r && (Math.abs(t.row - i.row) > w || T(t, i) <= C && n.push(r));
	E[e] = n;
}
function O(e) {
	return E[e.toLowerCase()] ?? [];
}
function k(e) {
	let t = e.toLowerCase(), n = e !== t, r = b[t], i = E[t];
	if (!r || !i || i.length === 0) {
		let e = "asdfghjkl"[Math.floor(Math.random() * 9)];
		return n ? e.toUpperCase() : e;
	}
	let a = [];
	for (let e of i) {
		let t = b[e];
		if (!t) continue;
		let n = 1;
		t.finger === r.finger ? n = 2 : t.hand === r.hand && (n = 1.5), a.push({
			char: e,
			weight: n
		});
	}
	let o = a.reduce((e, t) => e + t.weight, 0), s = Math.random() * o;
	for (let e of a) if (s -= e.weight, s <= 0) return n ? e.char.toUpperCase() : e.char;
	throw Error("[typewriter:weighted-pool] pool exhausted without selection — invariant violation; ADJACENCY_MAP integrity check needed.");
}
//#endregion
//#region src/components/typewriter/utils/graphemes.ts
function A(e) {
	let t = Intl.Segmenter;
	return typeof t == "function" ? [...new t(void 0, { granularity: "grapheme" }).segment(e)].map(({ segment: e }) => e) : [...e];
}
//#endregion
//#region src/components/typewriter/utils/pausePatterns.ts
var j = {
	sentenceEnd: {
		min: 400,
		max: 800
	},
	commaBreak: {
		min: 200,
		max: 400
	},
	wordBoundary: {
		min: 50,
		max: 150
	},
	thinkingPause: {
		min: 800,
		max: 2e3
	},
	colonPause: {
		min: 300,
		max: 500
	},
	dashPause: {
		min: 250,
		max: 450
	}
}, M = (e, t) => Math.floor(Math.random() * (t - e + 1)) + e, N = (e, t, n) => [
	".",
	"!",
	"?"
].includes(e) && t === " " ? M(n.sentenceEnd.min, n.sentenceEnd.max) : e === "," && t === " " ? M(n.commaBreak.min, n.commaBreak.max) : [":", ";"].includes(e) && t === " " ? M(n.colonPause.min, n.colonPause.max) : e === "-" && t === " " ? M(n.dashPause.min, n.dashPause.max) : e === " " && Math.random() < .3 ? M(n.wordBoundary.min, n.wordBoundary.max) : Math.random() < .05 ? M(n.thinkingPause.min, n.thinkingPause.max) : 0;
//#endregion
//#region src/components/typewriter/utils/timing.ts
function P() {
	let e = /* @__PURE__ */ new Set(), t = !1;
	return {
		get cancelled() {
			return t;
		},
		cancel() {
			if (!t) {
				t = !0;
				for (let t of e) t();
				e.clear();
			}
		},
		onCancel(n) {
			t ? n() : e.add(n);
		},
		offCancel(t) {
			e.delete(t);
		}
	};
}
function F(e, t) {
	return t.cancelled ? Promise.resolve(!1) : e <= 0 ? Promise.resolve(!0) : new Promise((n) => {
		let r = setTimeout(() => {
			t.offCancel(i), n(!0);
		}, e);
		function i() {
			clearTimeout(r), n(!1);
		}
		t.onCancel(i);
	});
}
function I(e, t, n = 30, r = 600) {
	let i = (Math.random() * 2 - 1) * t;
	return Math.max(n, Math.min(r, e * (1 + i)));
}
function L(e, t, n, r) {
	return I(e * Math.max(.3, 1 - r * n), t, 20, 200);
}
function R(e) {
	if (typeof e == "number") return e;
	let { min: t, max: n } = e;
	if (t === n) return t;
	let r = Math.random();
	for (let e = t; e < n; e++) {
		if (r < .5) return e;
		r = (r - .5) * 2;
	}
	return n;
}
function z(e, t) {
	return Math.floor(Math.random() * (t - e + 1)) + e;
}
//#endregion
//#region src/components/typewriter/utils/typoStateMachine.ts
var B = {
	maxCharsBeforeNotice: 4,
	continueAfterTypoProbability: .6,
	sequentialTypoDecay: .3,
	noticePauseMin: 200,
	noticePauseMax: 500,
	resumePauseMin: 100,
	resumePauseMax: 300
};
function V() {
	return {
		state: "normal",
		charsPastTypo: 0,
		charsToDelete: 0,
		sequentialTypoCount: 0
	};
}
function H(e, t, n, r) {
	switch (e.state) {
		case "normal": return U(e, t, r);
		case "typo_injected": return W(e, t, n);
		case "typing_past": return G(e, t, n);
		case "noticed": return K(e, n);
		case "correcting": return q(e);
		case "resuming": return J(e, n);
	}
}
function U(e, t, n) {
	let r = n * .7 ** e.sequentialTypoCount;
	return Math.random() < r && /[a-zA-Z]/.test(t) ? {
		action: {
			type: "type_wrong",
			char: k(t),
			intended: t
		},
		ctx: {
			...e,
			state: "typo_injected",
			charsPastTypo: 0,
			charsToDelete: 1,
			sequentialTypoCount: e.sequentialTypoCount + 1
		}
	} : {
		action: {
			type: "type_correct",
			char: t
		},
		ctx: {
			...e,
			sequentialTypoCount: 0
		}
	};
}
function W(e, t, n) {
	return Math.random() < n.continueAfterTypoProbability ? {
		action: {
			type: "type_past_correct",
			char: t
		},
		ctx: {
			...e,
			state: "typing_past",
			charsPastTypo: 1,
			charsToDelete: e.charsToDelete + 1
		}
	} : {
		action: {
			type: "notice",
			pauseMs: z(n.noticePauseMin, n.noticePauseMax)
		},
		ctx: {
			...e,
			state: "noticed"
		}
	};
}
function G(e, t, n) {
	return e.charsPastTypo >= n.maxCharsBeforeNotice ? {
		action: {
			type: "notice",
			pauseMs: z(n.noticePauseMin, n.noticePauseMax)
		},
		ctx: {
			...e,
			state: "noticed"
		}
	} : Math.random() < n.continueAfterTypoProbability ? {
		action: {
			type: "type_past_correct",
			char: t
		},
		ctx: {
			...e,
			charsPastTypo: e.charsPastTypo + 1,
			charsToDelete: e.charsToDelete + 1
		}
	} : {
		action: {
			type: "notice",
			pauseMs: z(n.noticePauseMin, n.noticePauseMax)
		},
		ctx: {
			...e,
			state: "noticed"
		}
	};
}
function K(e, t) {
	return {
		action: {
			type: "backspace",
			count: e.charsToDelete,
			frantic: !0
		},
		ctx: {
			...e,
			state: "correcting"
		}
	};
}
function q(e) {
	return {
		action: {
			type: "resume",
			pauseMs: z(100, 300)
		},
		ctx: {
			...e,
			state: "resuming"
		}
	};
}
function J(e, t) {
	return {
		action: {
			type: "type_correct",
			char: ""
		},
		ctx: {
			...e,
			state: "normal",
			charsPastTypo: 0,
			charsToDelete: 0
		}
	};
}
//#endregion
//#region src/components/typewriter/composables/useTypewriter.ts
function Y(t) {
	let n = {
		...y,
		...t
	}, i = n.respectReducedMotion ? e() : m(!1), a = n.words != null && n.words.length > 0, o = m(""), s = m(!1), c = m(!0), l = m(!1), u = m(0), f = m(a ? n.words[0] : { text: n.text ?? "" }), p = a ? n.words[0].text : n.text ?? "", h = A(p), g = null;
	function _() {
		return {
			...B,
			maxCharsBeforeNotice: n.maxCharsBeforeNotice,
			continueAfterTypoProbability: n.continueAfterTypoProbability,
			sequentialTypoDecay: n.sequentialTypoDecay
		};
	}
	async function b(e) {
		let t = h, r = V(), i = _(), a = c.value ? n.firstAnimationSpeedFactor : 1, s = c.value;
		for (; A(o.value).length < t.length;) {
			if (e.cancelled) return;
			let l = A(o.value).length, u = t[l], d = l > 0 ? t[l - 1] : "";
			if (r.state !== "normal") {
				let t = H(r, u, i, n.errorRate);
				if (r = t.ctx, !await S(t.action, e, d, a)) return;
				continue;
			}
			if (!s && l > 3 && l < t.length - 3) {
				let t = H(r, u, i, n.errorRate);
				if (r = t.ctx, t.action.type === "type_wrong") {
					if (!await S(t.action, e, d, a)) return;
					continue;
				}
			}
			let f = Math.min(R(n.ngramSize), t.length - l);
			for (let r = 0; r < f; r++) {
				if (e.cancelled) return;
				let i = l + r, s = t[i], u = i > 0 ? t[i - 1] : "";
				if (o.value += s, r === f - 1) {
					let r = t[i + 1] ?? "", o = I(x(u, s) * a, n.variance), l = 0;
					if (c.value || (l = N(s, r, j)), !await F(o + l, e)) return;
				}
			}
		}
	}
	async function S(e, t, r, i) {
		switch (e.type) {
			case "type_correct": return e.char === "" ? !0 : (o.value += e.char, F(I(x(r, e.char) * i, n.variance), t));
			case "type_wrong": return o.value += e.char, F(I(x(r, e.char) * i, n.variance), t);
			case "type_past_correct": return o.value += e.char, F(I(x(r, e.char) * i * n.correctionSpeedMultiplier, n.variance), t);
			case "notice": return F(e.pauseMs, t);
			case "backspace": return C(e.count, t, e.frantic);
			case "resume": return F(e.pauseMs, t);
		}
	}
	async function C(e, t, r) {
		let i = r ? n.correctionBaseDelay : n.backspaceBaseDelay, a = r ? n.backspaceAcceleration * 2 : n.backspaceAcceleration;
		for (let r = 0; r < e; r++) if (t.cancelled || (o.value = A(o.value).slice(0, -1).join(""), !await F(L(i, n.variance * .5, r, a), t))) return !1;
		return !0;
	}
	async function w(e) {
		l.value = !0;
		let t = n.deletingSpeed;
		for (; o.value.length > 0;) if (e.cancelled || (o.value = A(o.value).slice(0, -1).join(""), !await F(t + Math.random() * 20, e))) return l.value = !1, !1;
		return l.value = !1, !0;
	}
	async function T(e) {
		let t = n.words, r = u.value;
		for (; !e.cancelled;) {
			if (f.value = t[r], u.value = r, p = t[r].text, h = A(p), await b(e), e.cancelled || (c.value = !1, n.onWordComplete?.(r), !await F(n.pauseAfterType, e)) || !await w(e) || !await F(n.pauseAfterDelete, e)) return;
			r = (r + 1) % t.length;
		}
	}
	async function E() {
		g?.cancel();
		let e = P();
		if (g = e, s.value = !0, i.value) {
			O();
			return;
		}
		if (a) await T(e), e.cancelled || (s.value = !1);
		else {
			if (!c.value && o.value.length > 0 && (!await F(n.preBackspacePause, e) || !await C(A(o.value).length, e, !1) || !await F(n.postBackspacePause, e))) return;
			await b(e), e.cancelled || (c.value = !1, s.value = !1, n.onComplete?.(), n.loop && (await F(2e3, e), e.cancelled || E()));
		}
	}
	function D() {
		g?.cancel(), g = null, s.value = !1, l.value = !1;
	}
	function O() {
		let e = s.value;
		if (D(), a) {
			let e = n.words[0];
			u.value = 0, f.value = e, p = e.text, h = A(p);
		}
		o.value = p, c.value = !1, e && n.onComplete?.();
	}
	function k() {
		D(), o.value = "", c.value = !0, a && (u.value = 0, f.value = n.words[0], p = n.words[0].text, h = A(p));
	}
	function M(e) {
		p = e, h = A(e), a || (n.text = e), o.value.length > 0 && (c.value = !1);
	}
	function z() {
		D();
	}
	function U() {
		s.value || E();
	}
	function W(e) {
		let t = h.length, n = Math.max(0, Math.min(e, t));
		o.value = h.slice(0, n).join("");
	}
	function G(e, t) {
		if (!a) return;
		D();
		let r = n.words, i = e % r.length;
		u.value = i, f.value = r[i], p = r[i].text, h = A(p), W(t);
	}
	let K = v(i, (e) => {
		e && s.value && O();
	}, { flush: "sync" });
	return d(() => {
		K(), D();
	}), {
		displayText: o,
		isTyping: s,
		isFirstAnimation: c,
		isDeleting: l,
		currentWordIndex: r(() => u.value),
		currentWord: r(() => f.value),
		reducedMotion: i,
		startTyping: E,
		stopTyping: D,
		reset: k,
		updateText: M,
		pause: z,
		resume: U,
		setCharPosition: W,
		forceWord: G
	};
}
//#endregion
//#region src/components/typewriter/TypewriterText.vue?vue&type=script&setup=true&lang.ts
var X = { class: "tw-root" }, Z = { class: "sr-only tw-accessible" }, Q = {
	class: "tw-visual",
	"aria-hidden": "true"
}, $ = {
	key: 0,
	class: "tw-tail"
}, ee = /*#__PURE__*/ t(/* @__PURE__ */ c({
	__name: "TypewriterText",
	props: {
		text: { default: void 0 },
		words: { default: void 0 },
		baseSpeed: { default: 150 },
		cursorVisible: {
			type: Boolean,
			default: !0
		},
		cursorBlink: {
			type: Boolean,
			default: !0
		},
		loop: {
			type: Boolean,
			default: !1
		},
		pauseAfterType: { default: 3e3 },
		pauseAfterDelete: { default: 800 },
		humanize: {
			type: Boolean,
			default: !0
		}
	},
	emits: [
		"complete",
		"start",
		"wordComplete"
	],
	setup(e, { expose: t, emit: c }) {
		let d = e, m = c, y = Y({
			text: d.text,
			words: d.words,
			baseSpeed: d.baseSpeed,
			loop: d.loop,
			pauseAfterType: d.pauseAfterType,
			pauseAfterDelete: d.pauseAfterDelete,
			...d.humanize ? {} : {
				variance: 0,
				errorRate: 0,
				ngramSize: 1
			},
			onComplete: () => m("complete"),
			onWordComplete: (e) => m("wordComplete", e)
		}), { displayText: b, startTyping: x, stopTyping: S, reset: C } = y, w = r(() => d.words && d.words.length > 0 ? y.currentWord.value.text : d.text ?? ""), T = r(() => d.words && d.words.length > 0 ? d.words.map((e) => e.text) : [d.text ?? ""]), E = r(() => A(b.value)), D = r(() => E.value.slice(0, -1).join("")), O = r(() => E.value.length > 0 ? E.value[E.value.length - 1] : null), k = /* @__PURE__ */ new Set();
		function j(e, t) {
			let n = setTimeout(() => {
				k.delete(n), e();
			}, t);
			return k.add(n), n;
		}
		function M() {
			k.forEach((e) => clearTimeout(e)), k.clear();
		}
		function N() {
			if (M(), y.reducedMotion.value) {
				m("start"), x();
				return;
			}
			j(() => {
				m("start"), x();
			}, 0);
		}
		return v(y.reducedMotion, (e) => {
			e && k.size > 0 && N();
		}, { flush: "sync" }), v(() => d.text, (e, t) => {
			e !== t && e && (S(), y.updateText(e), N());
		}), u(() => {
			(d.text || d.words && d.words.length > 0) && N();
		}), f(() => {
			M(), S();
		}), t({
			startTyping: x,
			stopTyping: S,
			reset: C,
			isTyping: y.isTyping,
			isDeleting: y.isDeleting,
			currentWord: y.currentWord,
			currentWordIndex: y.currentWordIndex,
			pause: y.pause,
			resume: y.resume,
			setCharPosition: y.setCharPosition,
			forceWord: y.forceWord
		}), (t, r) => (p(), a("span", X, [
			o("span", Z, g(w.value), 1),
			(p(!0), a(n, null, h(T.value, (e, t) => (p(), a("span", {
				key: `${t}:${e}`,
				class: "tw-reserve",
				"aria-hidden": "true"
			}, g(e), 1))), 128)),
			o("span", Q, [o("span", null, g(D.value), 1), O.value === null ? e.cursorVisible ? (p(), a("span", {
				key: 1,
				class: l(["tw-cursor", { "tw-cursor--blink": e.cursorBlink && !_(y).isTyping.value }])
			}, " | ", 2)) : i("", !0) : (p(), a("span", $, [s(g(O.value) + " ", 1), e.cursorVisible ? (p(), a("span", {
				key: 0,
				class: l(["tw-cursor", { "tw-cursor--blink": e.cursorBlink && !_(y).isTyping.value }])
			}, " | ", 2)) : i("", !0)]))])
		]));
	}
}), [["__scopeId", "data-v-e8359620"]]);
//#endregion
export { y as DEFAULTS, B as DEFAULT_TYPO_CONFIG, j as PAUSE_PATTERNS, b as QWERTY_MAP, ee as TypewriterText, L as backspaceDelay, x as calculateKeyDelay, P as createCancellationToken, V as createTypoContext, O as getAdjacentKeys, N as getPauseDelay, H as nextTypoAction, R as pickNgramSize, k as pickTypoChar, z as randomInRange, F as sleep, I as stochasticDelay, Y as useTypewriter };
