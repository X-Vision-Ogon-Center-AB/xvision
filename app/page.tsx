import page, { generateMetadata } from "./[slug]/page";

// Served from cache, refreshed at most every 60 s (see lib/cache.ts).
export const revalidate = 60;

// The home page reuses the [slug] page, including its metadata
// (title, description, canonical and hreflang).
export { generateMetadata };
export default page;
