import { LiteYouTube } from "@/components/youtube-video";
import { getYouTubeId } from "@/lib/youtube-id";
import { siteLang } from "@/lib/routes";

const TEXT = {
  sv: { eyebrow: "Se filmen", watch: "Se filmen på YouTube" },
  da: { eyebrow: "Se filmen", watch: "Se filmen på YouTube" },
  en: { eyebrow: "Watch the film", watch: "Watch on YouTube" },
} as const;

type VideoFeatureProps = {
  url?: string;
  title?: string;
  caption?: string;
};

/**
 * Premium video section for treatment pages: eyebrow, heading, caption and a
 * framed click-to-play YouTube player, with a link to watch on YouTube.
 * Fed by the treatment page's youtube_url / youtube_title / youtube_caption
 * fields (all translatable, so each site can point to its own channel).
 */
export function VideoFeature({ url, title, caption }: VideoFeatureProps) {
  const id = getYouTubeId(url);
  if (!id) return null;
  const t = TEXT[siteLang()];

  return (
    <section className="px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-3 text-[14px] font-semibold uppercase tracking-[0.2em] text-[#1D383F]/70">
            <span className="h-px w-8 bg-[#1D383F]/40" aria-hidden="true" />
            {t.eyebrow}
            <span className="h-px w-8 bg-[#1D383F]/40" aria-hidden="true" />
          </span>
          {title && (
            <h2 className="text-[32px] font-medium leading-tight lg:text-[44px]">{title}</h2>
          )}
          {caption && (
            <p className="mt-5 text-[18px] leading-relaxed opacity-80">{caption}</p>
          )}
        </div>

        <div className="rounded-[28px] bg-[#F6EEDC] p-2 shadow-[0_30px_60px_-25px_rgba(29,56,63,0.45)] lg:p-3">
          <LiteYouTube url={url} title={title} />
        </div>

        <div className="mt-6 text-center">
          <a
            href={`https://www.youtube.com/watch?v=${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[16px] underline underline-offset-8"
          >
            {t.watch}
          </a>
        </div>
      </div>
    </section>
  );
}
