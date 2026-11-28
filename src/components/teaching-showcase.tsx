
import { siteData } from "@/data";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { LessonArtwork } from "@/components/lesson-artwork";
import { sectionSpacing, siteContainer } from "@/lib/styles";

const artBackgrounds: Record<string, string> = {
  circuit: "bg-[#174440]",
  chemistry: "bg-[#50302d]",
  quadratic: "bg-[#213b50]",
  adjectives: "bg-[#3d304b]",
  adverbs: "bg-[#344550]",
  scratch: "bg-[#3a422b]",
  python: "bg-[#29384b]",
  javascript: "bg-[#303a2d]",
  recursion: "bg-[#263d3d]",
};

export function TeachingShowcase() {
  const groups = Array.from(
    new Set(siteData.lessons.map((lesson) => lesson.category))
  );

  return (
    <section
      className={`${sectionSpacing} border-y border-line bg-[#0a2025]`}
      id="teaching"
    >
      <div className={siteContainer}>
        <Reveal>
          <SectionHeading
            eyebrow={siteData.sections.teaching.eyebrow}
            title={siteData.sections.teaching.title}
            accent={siteData.sections.teaching.accent}
            description={siteData.sections.teaching.description}
            index="02"
            aside={
              <span className="font-editorial text-[19px] italic">
                {siteData.sections.teaching.aside}
              </span>
            }
          />
        </Reveal>

        {groups.map((group, groupIndex) => {
          const lessons = siteData.lessons.filter(
            (lesson) => lesson.category === group
          );

          if (!lessons.length) return null;

          const gridColumns =
            lessons.length === 4
              ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3";

          return (
            <div className="mt-8 sm:mt-9" key={group}>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-[10px] text-mint">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>

                <h3 className="text-[12px] font-bold text-[#dfeae5] sm:text-[13px]">
                  {group}
                </h3>

                <span className="h-px flex-1 bg-line" />

                <span className="text-[8px] tracking-[0.12em] text-subtle">
                  {String(lessons.length).padStart(2, "0")}{" "}
                  {siteData.ui.topicCountSuffix}
                </span>
              </div>

              <div className={`grid ${gridColumns} gap-3.5`}>
                {lessons.map((lesson, index) => (
                  <Reveal key={lesson.number} delay={index * 0.045}>
                    <a
                      className={`group flex h-full min-w-0 flex-col overflow-hidden
                        rounded-[17px] border border-line-strong bg-[#132b31] text-copy
                        transition duration-300 hover:-translate-y-1 hover:border-mint/55
                        hover:shadow-[0_20px_55px_rgba(0,0,0,0.2)] focus-visible:outline-2
                        focus-visible:outline-offset-4 focus-visible:outline-mint
                        ${lesson.status === "coming-soon" ? "cursor-not-allowed" : ""}`}
                      href={lesson.status === "coming-soon" ? undefined : lesson.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${lesson.title}, coming soon. Open related YouTube videos.`}
                      aria-disabled={lesson.status === "coming-soon"}
                      tabIndex={lesson.status === "coming-soon" ? -1 : 0}
                    >
                      {/* Artwork */}
                      <div
                        className={`relative flex h-44 shrink-0 items-center justify-center overflow-hidden px-4 sm:h-48 ${artBackgrounds[lesson.art]}`}
                      >
                        {/* Number and status */}
                        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                          <span className="grid size-7.5 place-items-center rounded-full bg-copy/85 text-[9px] font-extrabold text-[#176e68]">
                            {lesson.number}
                          </span>

                          <span className="inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.07em] text-white/70">
                            <i className="size-1.5 rounded-full bg-gold" />
                            {lesson.statusLabel}
                          </span>
                        </div>

                        {/* Independently centred illustration */}
                        <div className="absolute inset-0 flex items-center justify-center px-4">
                          <LessonArtwork art={lesson.art} />
                        </div>
                      </div>

                      {/* Lesson information */}
                      <div className="flex min-h-52.5 flex-1 flex-col p-5 sm:min-h-54.5">
                        <span className="text-[9px] font-extrabold tracking-[0.16em] text-mint">
                          {lesson.subject}
                        </span>

                        <h4 className="mt-2 font-editorial text-[clamp(19px,1.65vw,24px)] font-medium leading-[1.17] tracking-tight">
                          {lesson.title}
                        </h4>

                        <p className="mt-2 text-[11px] leading-[1.7] text-muted">
                          {lesson.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-5 text-[10px] font-bold text-mint">
                          <span>{siteData.ui.watchOnYouTube}</span>

                          <span className="inline-flex transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                            <ArrowUpRight size={17} />
                          </span>
                        </div>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
