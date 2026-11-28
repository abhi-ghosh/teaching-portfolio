import { siteData } from "@/data";
import { Reveal } from "@/components/reveal";
import { CareIcon, CuriosityIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { sectionSpacing, siteContainer } from "@/lib/styles";

export function TeachingApproach() {
  return (
    <section className={`${sectionSpacing} border-b border-line bg-page-deep`} id="approach">
      <div className={siteContainer}>
        <Reveal>
          <SectionHeading
            eyebrow={siteData.sections.philosophy.eyebrow}
            title={siteData.sections.philosophy.title}
            accent={siteData.sections.philosophy.accent}
            index="05"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {siteData.philosophy.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 0.06}>
              <article className="h-full rounded-[15px] border border-line-strong bg-[linear-gradient(145deg,rgba(19,58,60,0.42),rgba(16,39,45,0.96))] p-6 sm:p-6.25">
                <span className="grid size-8.75 place-items-center rounded-full bg-mint/20 font-mono text-[10px] text-mint">
                  {index === 0 ? (
                    <CuriosityIcon className="text-mint" />
                  ) : index === 1 ? (
                    <CareIcon className="text-mint" />
                  ) : (
                    principle.number
                  )}
                </span>
                <h3 className="mt-5 font-editorial text-[clamp(23px,2.2vw,30px)] font-medium text-copy">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.8] text-muted">{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 border-t border-line-strong pt-5">
          <p className="max-w-250 font-editorial text-[clamp(17px,1.6vw,21px)] italic leading-[1.55] text-[#c5d4ce]">
            &quot;{siteData.sections.philosophy.softwareStatement}&quot; <span className="font-bold text-mint"> - Abhijit Ghosh</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
