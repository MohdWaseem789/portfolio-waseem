import { LOCALE_STORAGE_KEY } from "./config";

/** Inline script: set lang/dir before first paint to avoid RTL flash */
export const localeBootstrapScript = `(function(){try{var k=${JSON.stringify(LOCALE_STORAGE_KEY)};var v=localStorage.getItem(k);if(v==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}else if(v==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;