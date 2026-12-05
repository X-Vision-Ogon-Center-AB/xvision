/**
 * How the site fetches content from Storyblok.
 *
 * Pages are cached (Next.js ISR) and rebuilt in the background at most once per
 * PAGE_REVALIDATE_SECONDS. Visitors and Google always get a ready page instead
 * of waiting for several Storyblok calls, and Storyblok is not hammered when
 * many pages are requested at once.
 *
 * Freshness: each rebuild asks Storyblok for the newest content. Storyblok's
 * `cv` parameter is a cache key, and the client library otherwise reuses the
 * last one it saw, which can keep serving old content in a warm server. We set
 * it to the current time window, so anything you publish shows up on the site
 * within about a minute.
 */
export const PAGE_REVALIDATE_SECONDS = 60;

/** A cache key that changes every PAGE_REVALIDATE_SECONDS. */
export function contentVersion(): string {
  return String(Math.floor(Date.now() / (PAGE_REVALIDATE_SECONDS * 1000)));
}

/** fetch() used by the Storyblok client: fresh content, cacheable by Next.js. */
export function storyblokFetch(input: any, init?: any): Promise<Response> {
  let url = typeof input === "string" ? input : input?.url ?? String(input);
  try {
    const u = new URL(url);
    if (u.hostname.endsWith("storyblok.com") && u.searchParams.get("version") !== "draft") {
      u.searchParams.set("cv", contentVersion());
      url = u.toString();
    }
  } catch {
    // not an absolute URL; leave it alone
  }
  const { cache: _ignored, ...rest } = init || {};
  return fetch(url, { ...rest, next: { revalidate: PAGE_REVALIDATE_SECONDS } });
}
