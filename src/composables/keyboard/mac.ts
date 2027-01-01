/** Whether the page runs on a Mac, an iPhone or an iPad, whose keyboards say Command. */
export const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/.test(navigator.platform);
