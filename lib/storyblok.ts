import { apiPlugin, getStoryblokApi, storyblokInit } from "@storyblok/react";
import { storyblokFetchCache } from "./cache";

/**
 * The one place the Storyblok client is set up.
 *
 * Every module that fetches content imports `storyblokApi()` from here, so the
 * client is always initialised first, whichever page Next.js happens to build
 * or render first (it used to be initialised in app/layout.tsx only, which is
 * not guaranteed to run before a page module during the build).
 *
 * Requests are cached by Next.js and refreshed at most every 60 seconds
 * (see lib/cache.ts). The client's own "cv" cache-buster is removed so the same
 * page always hits the same cache entry; Storyblok returns the latest published
 * content for requests without cv.
 */
const cachedFetch = (input: any, init?: any): Promise<Response> => {
  const url = new URL(typeof input === "string" ? input : input.url);
  url.searchParams.delete("cv");
  const { cache: _ignored, ...rest } = init || {};
  return fetch(url.toString(), { ...rest, ...storyblokFetchCache });
};

let initialised = false;

export function storyblokApi() {
  if (!initialised) {
    storyblokInit({
      accessToken: process.env.STORYBLOK_TOKEN,
      use: [apiPlugin],
      apiOptions: { fetch: cachedFetch },
    });
    initialised = true;
  }
  const api: any = getStoryblokApi();
  if (!api.__wrapped) {
    const get = api.get.bind(api);
    api.get = (slug: string, params?: any, fetchOptions?: any) =>
      get(slug, params, fetchOptions).catch((e: any) => {
        throw toError(e, slug);
      });
    api.__wrapped = true;
  }
  return api as ReturnType<typeof getStoryblokApi>;
}

/**
 * The Storyblok client rejects with plain objects ({ message, status, response }),
 * not Error instances, and also wrap Next.js's own control-flow errors that way.
 * Next.js then fails the build ("u.includes is not a function") instead of
 * handling them. Unwrap those, and turn real API errors into Error objects,
 * keeping status/response so callers can still detect a 404.
 */
function toError(e: any, slug: string): Error {
  if (e instanceof Error) return e;
  // Next.js signals "render this page dynamically" (draft previews), "not found"
  // and redirects by throwing special errors from fetch(). The client wraps them
  // in its own object; hand the original back so Next.js can handle it.
  if (e?.message && typeof e.message === "object" && "digest" in e.message) {
    return e.message;
  }
  const status = e?.status ?? e?.response?.status;
  const detail = typeof e?.message === "string" ? e.message : JSON.stringify(e?.message ?? e);
  const err: any = new Error(`Storyblok ${status ?? "error"} for ${slug}: ${detail}`);
  err.status = status;
  err.response = e?.response;
  return err;
}
