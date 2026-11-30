import { buildAlternates, isPageVisibleHere, pageLanguages } from "@/lib/seo";
import { localHref } from "@/lib/routes";
import { Metadata } from "next";
import {
  GetGenerlSettings,
  GetLinsOperationer,
  GetOgonOperationer,
} from "../lib/apireq";
import { notFound, permanentRedirect } from "next/navigation";
import StoryblokStory from "@storyblok/react/story";
import { getData } from "@/lib/get-data";
import { Popup } from "../components/popup";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const generateMetadata = async ({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> => {
  const pathname = params.slug;

  const slugName = pathname === undefined ? `home` : pathname;
  const res = await getData(slugName);

  const content = res.data.data.story?.content;

  return {
    title: content?.SEO_Title || "XVISION",
    description: content?.SEO_Meta || "Default description",
    // hreflang only links the sites this page is marked for.
    alternates: buildAlternates(
      pathname === undefined ? "/" : `/${pathname}`,
      pageLanguages(content)
    ),
    // Belt and braces: the page itself redirects (below), but if it is ever
    // rendered on a site it is not marked for, keep it out of the index.
    ...(content && !isPageVisibleHere(content)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
};

const Page = async ({ params }: { params: { slug: string } }) => {
  const lang = process.env.STORYBLOCK_LANG;
  const ogonOperation = await GetOgonOperationer();
  const linsOperation = await GetLinsOperationer();
  const generalSetting = await GetGenerlSettings();

  const pathname = params.slug;
  // /home is the start page under another address, and /generalsettings holds
  // site settings, not a page. Neither should be reachable on its own.
  if (pathname === "home") permanentRedirect("/");
  if (pathname === "generalsettings") notFound();
  const slugName = pathname === undefined ? `home` : pathname;

  const story = await getData(slugName);

  if (!story || !story.data.data.story || !story.data.data.story.content) {
    return notFound();
  }

  // A page marked for other sites only (e.g. a Swedish campaign) is sent to
  // this site's offers page instead of showing foreign-language content.
  // The home and offers pages are never hidden (no redirect loops).
  if (slugName !== "home" && slugName !== "erbjudande" && !isPageVisibleHere(story.data.data.story.content)) {
    permanentRedirect(localHref("/erbjudande"));
  }

  return (
    <main>
      {story.data.data.story.content?.popup && (
        <Popup props={generalSetting.story.content} />
      )}
      <StoryblokStory
        lang={lang}
        story={story.data.data.story}
        ogonOperationer={ogonOperation}
        linsOperation={linsOperation}
        generalSetting={generalSetting}
      />
    </main>
  );
};

export default Page;
