/**
 * Each site links to its own YouTube channel (footer icon and Google's sameAs).
 *
 * sv → X-Vision Ögonklinik (Swedish)
 * da → X-Vision Øjenklinik (Danish)
 * en → Dr Khash Memarzadeh (English; handle changed from @xvisionkliniken on 20 Dec 2026)
 *
 * A YouTube link set in Storyblok's GeneralSettings (YT field) still overrides the footer link.
 */
export type SiteLang = "sv" | "da" | "en";

export const YOUTUBE_CHANNEL: Record<SiteLang, string> = {
  sv: "https://www.youtube.com/@X-Vision%C3%96gonklinik",
  da: "https://www.youtube.com/@xvisionojenklinik",
  en: "https://www.youtube.com/@drkhash.eyesurgeon",
};

export function youtubeChannel(lang?: string): string {
  return YOUTUBE_CHANNEL[(lang === "da" || lang === "en" ? lang : "sv") as SiteLang];
}
