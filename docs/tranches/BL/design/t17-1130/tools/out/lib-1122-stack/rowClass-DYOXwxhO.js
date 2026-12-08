//#region src/components/_shared/menu/rowClass.ts
var e = Object.freeze({
	none: "interactive-item glass-menu-row relative flex w-full cursor-default select-none items-center py-1 px-2 text-dropdown data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:opacity-disabled",
	start: "interactive-item glass-menu-row relative flex w-full cursor-default select-none items-center py-1 ps-7 pe-2 text-dropdown data-[disabled]:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:opacity-disabled"
});
function t(t = "none") {
	return e[t];
}
//#endregion
export { t };
