import { buildAlternates, languagesFrom } from "@/lib/seo";

import Hero from "@/app/components/ArkivPage/Hero";
import ImageBlock from "@/app/components/Blocks/ImageBlock/ImageBlock";
import { GetBlog } from "@/app/lib/apireq";
const lang = `${process.env.STORYBLOCK_LANG}`;
import { Metadata } from "next";

// Served from cache, refreshed at most every 60 s (see lib/cache.ts).
export const revalidate = 60;
// No pages are built in advance: each one is built on its first visit and then
// served from cache (refreshed at most every 60 s). Without this, Next.js renders
// pages with a [slug] in the path on every single request.
export async function generateStaticParams() {
  return [];
}



export const generateMetadata = async ({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> => {
  const pathname = params.slug;
  const res = await GetBlog(pathname);

  return {
    title: res?.story?.content?.SEO_Title || "XVISION",
    description: res?.story?.content?.SEO_Meta || "Default description",
    alternates: buildAlternates(`/blog/${pathname}`, languagesFrom(res?.story?.content?.show_in_languages)),
  };
};

const page = async ({ params }: { params: { slug: string } }) => {
  const pathname = params.slug;
  const data = await GetBlog(pathname);
  const slugData = data.story.content;
  console.log("Blog data:", slugData);

  return (
    <div>
      <Hero title={slugData.title_hero} content={slugData.content_text} />

      {data.story.content.content_image.map((el: any) => {
        return <ImageBlock props={el} lang={lang} isimg={true} />;
      })}
    </div>
  );
};

export default page;
