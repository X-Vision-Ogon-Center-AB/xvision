import Link from "next/link";
import { render } from "@/lib/rich-text";
import { localHref, siteLang } from "@/lib/routes";

const READ_MORE = { sv: "Läs mer", da: "Læs mere", en: "Read more" } as const;

/** First usable link from the block's buttons (a Storyblok multilink or a button with one). */
function firstLink(link: any): { href: string; label?: string } | null {
  const items = Array.isArray(link) ? link : link ? [link] : [];
  for (const item of items) {
    const target = item?.link ?? item;
    const raw = target?.cached_url || target?.url;
    if (raw) return { href: localHref(target.linktype === "email" ? `mailto:${raw}` : raw), label: item?.title || item?.text || item?.label };
  }
  return null;
}

interface InfoBox {
  title?: string;
  content?: any;
  link?: any;
  slug_name?: string;
}

const InfoBox = ({ title, content, link, slug_name }: InfoBox) => {
  const more = firstLink(link);
  return (
    <div className="py-20 lg:py-32 flex flex-col lg:flex-row items-center relative">
      <div className="flex flex-wrap px-5 lg:px-20">
        <div className="w-full lg:w-1/2">
          <span className="absolute top-5 lg:top-16 uppercase text-[16px] font-semibold">
            {slug_name}
          </span>
          <h2 className="text-[44px] lg:max-w-[60%] pb-10 lg:pb-0 font-medium">
            {title}
          </h2>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-10 lg:pr-20 ">
          <span className="text-[18px] flex flex-col gap-5">
            {render(content, {
              markResolvers: {
                link: (children, props) => (
                  <a
                    href={localHref((props as any).linktype === "email" ? `mailto:${props.href}` : props.href)}
                    target={(props as any).target || undefined}
                    className="underline font-bold"
                  >
                    {children}
                  </a>
                ),
              },
            })}
          </span>

          {more && (
            <Link href={more.href} className="underline underline-offset-8">
              {more.label || READ_MORE[siteLang()]}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoBox;
