//#region src/components/_shared/primitive.ts
var e = /* @__PURE__ */ new Set([
	"as",
	"asChild",
	"as-child"
]);
function t(t) {
	return Object.fromEntries(Object.entries(t).filter(([t]) => !e.has(t)));
}
//#endregion
export { t };
