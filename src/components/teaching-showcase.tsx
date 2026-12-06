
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

const categoryOrder = [
  "Computing & programming",
  "Language",
  "Science & mathematics",
];

export function TeachingShowcase() {
  const groups = categoryOrder
    .map((category) => ({
      category,
      lessons: siteData.lessons.filter(
        (lesson) => lesson.category === category
      ),
    }))
    .filter((group) => group.lessons.length > 0);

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

        {/* Category layout */}
        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 lg:grid-cols-12">
          {groups.map(({ category, lessons }, groupIndex) => {
            const isScience =
              category === "Science & mathematics";

            const isComputing =
              category === "Computing & programming";

            return (
              <div
                className={
                  isScience
                    ? "lg:col-span-12"
                    : isComputing
                      ? "lg:col-span-8"
                      : "lg:col-span-4"
                }
                key={category}
              >
                {/* Category heading */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-[10px] text-mint">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-[12px] font-bold text-[#dfeae5] sm:text-[13px]">
                    {category}
                  </h3>

                  <span className="h-px flex-1 bg-line" />

                  <span className="text-[8px] tracking-[0.12em] text-subtle">
                    {String(lessons.length).padStart(2, "0")}{" "}
                    {lessons.length === 1
                      ? "TOPIC"
                      : siteData.ui.topicCountSuffix}
                  </span>
                </div>

                {/* Lesson cards */}
                <div
                  className={`grid grid-cols-1 gap-3.5 ${
                    isComputing
                      ? "sm:grid-cols-2"
                      : isScience
                        ? "sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1"
                  }`}
                >
                  {lessons.map((lesson, index) => {
                    const hasVideo = Boolean(lesson.youtubeId);

                    return (
                      <Reveal
                        key={lesson.number}
                        delay={index * 0.045}
                        className="h-full"
                      >
                        <article
                          className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[17px] border border-line-strong bg-[#132b31] text-copy transition duration-300 ${
                            hasVideo
                              ? "hover:-translate-y-1 hover:border-mint/55 hover:shadow-[0_20px_55px_rgba(0,0,0,0.2)]"
                              : ""
                          } focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-mint`}
                        >
                          {/* Artwork / YouTube video */}
                          <div
                            className={`relative flex h-44 shrink-0 items-center justify-center overflow-hidden px-4 sm:h-48 ${artBackgrounds[lesson.art]}`}
                          >
                            {hasVideo ? (
                              <iframe
                                className="absolute inset-0 size-full border-0"
                                src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0`}
                                title={`${lesson.title} - Abhijit Ghosh`}
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center px-4">
                                <LessonArtwork art={lesson.art} />
                              </div>
                            )}

                            {/* Status */}
                            {lesson.status === "coming-soon" && (
                              <div className="pointer-events-none absolute right-4 top-4 z-10">
                                <span className="inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.07em] text-white/70">
                                  <i className="size-1.5 rounded-full bg-gold" />
                                  {lesson.statusLabel}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Lesson information */}
                          <div className="flex min-h-52.5 flex-1 flex-col p-5 sm:min-h-54.5">
                            {/* Lesson number and subject */}
                            <div className="flex items-center gap-2.5">
                              <span className="grid size-6 shrink-0 place-items-center rounded-full border border-mint/30 bg-mint/6 font-mono text-[9px] font-semibold text-mint">
                                {lesson.number}
                              </span>

                              <span className="text-[9px] font-extrabold tracking-[0.16em] text-mint">
                                {lesson.subject}
                              </span>
                            </div>

                            <h4 className="mt-2 font-editorial text-[clamp(19px,1.65vw,24px)] font-medium leading-[1.17] tracking-tight">
                              {lesson.title}
                            </h4>

                            <p className="mt-2 text-[11px] leading-[1.7] text-muted">
                              {lesson.description}
                            </p>

                            {/* Video link / preparation status */}
                            <div className="mt-auto flex items-center justify-between pt-5 text-[10px] font-bold">
                              {hasVideo ? (
                                <a
                                  className="inline-flex items-center gap-2 text-mint transition-colors duration-200 hover:text-copy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
                                  href={`https://www.youtube.com/watch?v=${lesson.youtubeId}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {siteData.ui.watchOnYouTube}

                                  <span className="inline-flex transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                                    <ArrowUpRight size={17} />
                                  </span>
                                </a>
                              ) : (
                                <span className="text-[9px] font-semibold text-subtle">
                                  {siteData.ui.inDevelopment}
                                </span>
                              )}
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
