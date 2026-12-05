import "./globals.scss";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Script from "next/script";
import LeadTracking from "./components/LeadTracking";
import { apiPlugin, storyblokInit } from "@storyblok/react";
import { StoryblokProvider } from "@/components/StoryblokProvider";
import { Metadata } from "next";
import { getData } from "@/lib/get-data";
import { currentLang } from "@/lib/seo";
import { businessJsonLd } from "@/lib/business-jsonld";
import { storyblokFetchCache } from "@/lib/cache";

export const generateMetadata = async ({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> => {
  const pathname = params.slug;
  const slugName = pathname === undefined ? `home` : pathname;
  const res = await getData(slugName);

  return {
    title: res?.data?.data?.story?.content?.SEO_Title || "XVISION",
    description:
      res?.data?.data?.story?.content?.SEO_Meta || "Default description",
  };
};


// Storyblok requests are cached by Next.js and refreshed at most every 60 seconds
// (see lib/cache.ts). The client's own "cv" cache-buster is removed so the same
// page always hits the same cache entry; Storyblok returns the latest published
// content for requests without cv.
const cachedFetch = (input: any, init?: any): Promise<Response> => {
  const url = new URL(typeof input === "string" ? input : input.url);
  url.searchParams.delete("cv");
  const { cache: _ignored, ...rest } = init || {};
  return fetch(url.toString(), { ...rest, ...storyblokFetchCache });
};


storyblokInit({
  accessToken: process.env.STORYBLOK_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    fetch: cachedFetch,
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoryblokProvider>
      <html lang={currentLang()}>
        <head>
          {/* hreflang + canonical are set per page via generateMetadata (lib/seo.ts) */}
          {/*
            Google Tag Manager (which also loads the Meta pixel).
            It is NOT started when the page is opened inside the Storyblok editor
            (app.storyblok.com shows the site in an iframe and adds ?_storyblok=…),
            so editors working on pages are never counted as visitors or sent to
            Meta/Google as website traffic. Real visitors are unaffected.
          */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
             (function(w,d,s,l,i){var inEditor=false;try{inEditor=w.self!==w.top||/[?&]_storyblok/.test(w.location.search);}catch(e){inEditor=true;}if(inEditor)return;w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NJHGNW4H');`,
            }}
          />
          <link rel="stylesheet" href="https://use.typekit.net/qnl0pvt.css" />
          <script
            id="Cookiebot"
            src="https://consent.cookiebot.com/uc.js"
            data-cbid="d966ab86-14d2-42ab-9df9-ebbffc2988a1"
            data-culture={currentLang()}
            type="text/javascript"
            async
          ></script>
        </head>
        <body>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }}
          />
          <Script src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_SITE_CAPTCHA}`} />
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NJHGNW4H"
height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
            }}
          />
          <Header lang={process.env.STORYBLOCK_LANG} />
          {children}
          <Footer lang={process.env.STORYBLOCK_LANG} />
          <LeadTracking />
        </body>
      </html>
    </StoryblokProvider>
  );
}
