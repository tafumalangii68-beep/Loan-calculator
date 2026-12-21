/** localStorage key for the visitor's light/dark choice. */
export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the page paints, so a dark-mode visitor never sees a
 * flash of the light theme: saved choice first, then the system setting.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;
