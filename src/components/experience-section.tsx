import { siteData } from "@/data";
import { Reveal } from "@/components/reveal";
import { Experience } from "@/components/experience";
import { eyebrowClass, sectionSpacing, siteContainer } from "@/lib/styles";

export function ExperienceSection() {
  return (
    <section className={`${sectionSpacing} border-y border-line bg-page-deep`} id="experience">
      <div className={siteContainer}>
        <Experience />

        <div className="mt-9 border-t border-line-strong pt-6 sm:mt-12 sm:pt-7">
          <span className={eyebrowClass}>{siteData.sections.experience.languageEyebrow}</span>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
            {siteData.languages.map((item, index) => (
              <Reveal key={item.language} delay={index * 0.05}>
                <article className="relative flex min-h-26.25 flex-col justify-center gap-1.5 rounded-[13px] border border-line bg-white/[0.018] px-5 py-5 transition-colors hover:border-mint/40 sm:min-h-32 sm:px-5.5">
                  <span className="absolute right-4 top-3.5 font-mono text-[9px] text-subtle">0{index + 1}</span>
                  <strong className="font-editorial text-[24px] font-medium text-copy sm:text-[25px]">{item.language}</strong>
                  <span className="text-[11px] leading-relaxed text-muted">{item.proficiency}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
