/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets client components (menu, footer) build links for the right site.
  env: {
    NEXT_PUBLIC_SITE_LANG: process.env.STORYBLOCK_LANG || "sv",
  },
  // Basic browser security headers. frame-ancestors lets Storyblok's visual editor
  // show the site in its preview iframe, and nobody else.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://app.storyblok.com" },
        ],
      },
    ];
  },
  // Redirects for unpublished pages (Swedish site only).
  async redirects() {
    const lang = process.env.STORYBLOCK_LANG || "sv";

    const redirectsByLang = {
      sv: [
        { source: "/foeretagserbjudande", destination: "/", permanent: true },
        { source: "/studentbal", destination: "/", permanent: true },
        { source: "/x-vision-porsche", destination: "/", permanent: true },
      ],
    };

    return redirectsByLang[lang] ?? [];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a.storyblok.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;
