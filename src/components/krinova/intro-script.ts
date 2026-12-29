export const askedKey = "sound-asked";

/** Runs before the first paint, so that whoever has answered before never sees the question flash by. */
export const introScript = `try{if(localStorage.getItem("${askedKey}"))document.documentElement.dataset.asked=""}catch{}`;
