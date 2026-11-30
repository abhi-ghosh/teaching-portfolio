import { siteData } from "@/data";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { eyebrowClass, sectionSpacing, siteContainer } from "@/lib/styles";

export function LessonPlans() {
  return (
    <section className={`${sectionSpacing} border-b border-line bg-page-deep`} id="lesson-plans">
      <div className={`${siteContainer} grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14 xl:gap-20`}>
        <Reveal className="lg:pt-1 lg:sticky lg:top-24 lg:self-start">
          <div className={eyebrowClass}>
            <span className="h-px w-8 bg-mint" />
            {siteData.sections.plans.eyebrow}
          </div>
          <h2 className="mt-5 font-editorial text-[clamp(2.7rem,5.3vw,4.25rem)] font-medium leading-[1.01] tracking-tighter text-copy">
            {siteData.sections.plans.title}
            <br />
            <em className="font-normal text-mint">{siteData.sections.plans.accent}</em>
          </h2>
          <p className="mt-4 max-w-110 text-[13px] leading-[1.8] text-muted sm:text-[14px]">
            {siteData.sections.plans.description}
          </p>
          <div className="mt-7 flex items-center gap-3 text-[10px] text-subtle">
            <span className="h-px w-9 bg-mint" />
            {siteData.sections.plans.note}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {siteData.lessonPlans.map((plan, index) => (
            <Reveal key={`${plan.subject}-${plan.title}`} delay={index * 0.04}>
              <article className="flex h-full min-h-51.25 flex-col rounded-[14px] border border-line-strong bg-surface-soft p-5 transition duration-200 hover:-translate-y-1 hover:border-mint/45 hover:bg-surface-raised sm:min-h-55">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="grid size-7.5 place-items-center rounded-full bg-mint/15 font-mono text-[10px] text-mint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={`inline-flex items-center gap-2 whitespace-nowrap text-[8px] font-bold ${plan.progress === "done" ? "text-mint" : "text-gold"}`}>
                    <i className={`size-1.5 rounded-full ${plan.progress === "done" ? "bg-mint" : "bg-gold"}`} />
                    {plan.progress === "done" ? siteData.ui.readyToDownload : siteData.ui.inDevelopment}
                  </span>
                </div>
                <span className="text-[9px] font-extrabold tracking-[0.16em] text-mint">{plan.subject}</span>
                <h3 className="mt-2 font-editorial text-[clamp(18px,1.55vw,22px)] font-medium leading-[1.2] text-copy">
                  {plan.title}
                </h3>
                <p className="mt-2 text-[10px] leading-[1.65] text-muted">{plan.detail}</p>
                <div className="mt-auto pt-5">
                  {plan.progress === "done" && plan.viewUrl ? (
                    <a
                      className="inline-flex items-center gap-2 text-[10px] font-bold text-mint transition hover:text-copy"
                      href={plan.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {siteData.ui.downloadLessonPlan}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="text-[9px] font-semibold text-subtle">{siteData.ui.resourceBeingPrepared}</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
