import { STORYBLOK_VERSION } from "./storyblok-version";

/**
 * How long a page and its Storyblok content are cached before being refreshed.
 *
 * Live sites (published content): pages are served from cache and refreshed in the
 * background at most every 60 seconds, so a change published in Storyblok is
 * visible within about a minute. Preview deployments (draft content) are never
 * cached, so editors see their changes immediately.
 */
export const REVALIDATE_SECONDS = 60;

export const storyblokFetchCache: RequestInit & { next?: { revalidate: number } } =
  STORYBLOK_VERSION === "draft"
    ? { cache: "no-store" }
    : { next: { revalidate: REVALIDATE_SECONDS } };
