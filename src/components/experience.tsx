import { siteData } from "@/data";
import { Reveal } from "@/components/reveal";
import { eyebrowClass } from "@/lib/styles";

export function Experience() {
  return (
    <div>
      <div className="mb-5">
        <span className={eyebrowClass}>{siteData.sections.experience.eyebrow}</span>
        <h3 className="mt-2 font-editorial text-[clamp(28px,3.3vw,40px)] font-medium text-copy">
          {siteData.sections.experience.title}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-0 md:grid-cols-3 md:gap-6">
        {siteData.experience.map((item, index) => (
          <Reveal key={item.role} delay={index * 0.06}>
            <article className="grid grid-cols-[36px_minmax(0,1fr)] gap-3 border-t border-line py-4 sm:py-5">
              <div className="flex flex-col items-center gap-2 font-mono text-[9px] text-mint">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i className="min-h-12.5 w-px flex-1 bg-line-strong" />
              </div>
              <div>
                <div className="flex flex-col gap-0.5 text-[10px] text-subtle">
                  <span>{item.organization}</span>
                  <span>{item.period}</span>
                </div>
                <h4 className="mt-2 font-editorial text-[20px] font-medium leading-tight text-copy sm:text-[22px]">
                  {item.role}
                </h4>
                <p className="mt-1.5 text-[11px] leading-[1.75] text-muted">{item.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
