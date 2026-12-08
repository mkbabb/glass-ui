import { _ as e, g as t, h as n } from "./color-HkUaTAJj.js";
//#region src/components/aurora/composables/auroraImageSource.ts
function r(e) {
	let n = null, r = null, i;
	return {
		getDecodedImage: () => n,
		setImageUploader(e) {
			r = e, e && n && e(n);
		},
		ensureDecoded(a) {
			a.source !== "image" || a.src == null || a.src !== i && (i = a.src, t(a.src).then((t) => {
				n = t, r?.(t), e.wake();
			}).catch((t) => {
				e.onError?.(t instanceof Error ? t : Error(String(t)));
			}));
		}
	};
}
function i(t, r, i) {
	let a = null;
	t.activeTexture(t.TEXTURE0);
	let o = (n) => {
		t.useProgram(r), t.activeTexture(t.TEXTURE0), a && t.deleteTexture(a), a = e(t, n);
	};
	return o(i.getDecodedImage() ?? n()), i.setImageUploader(o), () => {
		a && t.deleteTexture(a), i.setImageUploader(null);
	};
}
//#endregion
export { r as n, i as t };
