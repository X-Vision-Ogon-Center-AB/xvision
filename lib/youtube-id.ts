/**
 * Extracts the 11-character YouTube video id from any common link format:
 * youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, /embed/ID or a bare ID.
 *
 * Lives outside the "use client" player file so server components can call it.
 */
export function getYouTubeId(input?: string): string | null {
  if (!input) return null;
  const value = input.trim();
  if (/^[\w-]{11}$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1, 12) || null;
    }
    const v = url.searchParams.get("v");
    if (v) return v.slice(0, 11);
    const match = url.pathname.match(/\/(shorts|embed|live)\/([\w-]{11})/);
    return match ? match[2] : null;
  } catch {
    return null;
  }
}
