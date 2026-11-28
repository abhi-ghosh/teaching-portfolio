import { siteData } from "@/data";
import { ArrowUpRight, PlayCircleIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { sectionSpacing, siteContainer } from "@/lib/styles";

export function IntroVideo() {
  return (
    <section className={`${sectionSpacing} border-t border-line bg-page`} id="introduction">
      <div className={`${siteContainer} grid grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-12 xl:gap-18`}>
        <Reveal>
          <SectionHeading
            eyebrow={siteData.sections.introduction.eyebrow}
            title={siteData.sections.introduction.title}
            accent={siteData.sections.introduction.accent}
            description={siteData.sections.introduction.description}
            index="01"
            aside={<span className="grid size-13.5 place-items-center rounded-full border border-line-strong bg-mint/5 text-mint"><PlayCircleIcon size={23} /></span>}
          />
          <a
            className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold text-mint transition hover:text-copy"
            href={siteData.person.introVideoUrl}
            target="_blank"
            rel="noreferrer"
          >
            {siteData.ui.watchOnYouTube}
            <ArrowUpRight size={15} />
          </a>
        </Reveal>

        <Reveal className="min-w-0 overflow-hidden rounded-[18px] border border-line-strong bg-[#0a2026] shadow-[0_24px_70px_rgba(0,0,0,0.2)]" delay={0.1}>
          <div className="flex min-h-12 items-center justify-between gap-3 border-b border-line px-3.5 text-[7px] font-bold tracking-[0.12em] text-subtle sm:px-5 sm:text-[9px]">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              <i className="size-1.75 rounded-full bg-coral" />
              <i className="size-1.75 rounded-full bg-gold" />
              <i className="size-1.75 rounded-full bg-mint" />
            </div>
            <span className="text-center">{siteData.sections.introduction.playerLabel}</span>
            <a
              className="shrink-0 text-[8px] tracking-normal text-mint transition hover:text-copy sm:text-[10px]"
              href={siteData.person.introVideoUrl}
              target="_blank"
              rel="noreferrer"
            >
              {siteData.ui.openExternal} ↗
            </a>
          </div>
          <div className="aspect-video bg-[#02090b]">
            <iframe
              className="block h-full w-full border-0"
              src={`https://www.youtube-nocookie.com/embed/${siteData.person.introVideoId}?rel=0&modestbranding=1`}
              title={`${siteData.person.name} - introduction video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
