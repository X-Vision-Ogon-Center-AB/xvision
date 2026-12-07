import { currentLang } from "./seo";

/**
 * Metricool website tracking, one Metricool brand per site.
 *
 * Fill in the hash from Metricool's "JavaScript tag" step for each site
 * (the value inside beTracker.t({hash:"..."})). A site with an empty hash
 * gets no Metricool script at all.
 */
const METRICOOL_HASH: Record<"sv" | "da" | "en", string> = {
  sv: "c6d792ae8545e07fbc1dadb137a97f6d",
  da: "48cfc9b7e23956a46c8275ae736f203b",
  en: "f41bbd1d74c20bc4254a05242d41392a",
};

/**
 * Inline script for the Metricool tracker.
 *
 * It is rendered with type="text/plain" and data-cookieconsent="statistics",
 * so Cookiebot only runs it after the visitor has accepted statistics cookies.
 * Like GTM, it does not start inside the Storyblok editor, so editors are
 * never counted as visitors.
 */
export function metricoolScript(): string | null {
  const hash = METRICOOL_HASH[currentLang()];
  if (!hash) return null;
  return `(function(w,d){var inEditor=false;try{inEditor=w.self!==w.top||/[?&]_storyblok/.test(w.location.search);}catch(e){inEditor=true;}if(inEditor)return;var s=d.createElement("script");s.type="text/javascript";s.src="https://tracker.metricool.com/resources/be.js";s.async=true;s.onload=function(){w.beTracker&&w.beTracker.t({hash:${JSON.stringify(hash)}});};d.getElementsByTagName("head")[0].appendChild(s);})(window,document);`;
}
