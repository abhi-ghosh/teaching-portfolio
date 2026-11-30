import { siteData } from "@/data";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { GraduationCard } from "@/components/graduation-card";
import { SectionHeading } from "@/components/section-heading";
import { eyebrowClass, sectionSpacing, siteContainer } from "@/lib/styles";

function credentialActionLabel(verifyUrl: string, label?: string) {
  if (label) return label;
  return verifyUrl.toLowerCase().split("?")[0].endsWith(".pdf")
    ? siteData.ui.viewCertificate
    : siteData.ui.verifyCredential;
}

export function Credentials() {
  const completed = siteData.credentials.filter(
    (item) => item.status === "completed" && item.kind === "certificate",
  );
  const inProgress = siteData.credentials.filter((item) => item.status === "in-progress");
  const simulations = siteData.credentials.filter((item) => item.kind === "simulation");

  return (
    <section className={`${sectionSpacing} border-b border-line bg-[#0a2025]`} id="credentials">
      <div className={siteContainer}>
        <Reveal>
          <SectionHeading
            eyebrow={siteData.sections.credentials.eyebrow}
            title={siteData.sections.credentials.title}
            accent={siteData.sections.credentials.accent}
            description={siteData.sections.credentials.description}
            index="04"
          />
        </Reveal>

        <Reveal>
          <GraduationCard />
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {completed.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.025}>
              <article className={`flex h-full min-h-61.25 flex-col rounded-[15px] border border-line-strong p-5 transition duration-200 hover:-translate-y-1 hover:border-mint/50 ${item.emphasis === "major" ? "bg-[linear-gradient(145deg,rgba(24,71,69,0.42),rgba(19,43,49,0.98)_58%)]" : "bg-[#132b31]"}`}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid size-6.75 place-items-center rounded-full bg-mint/15 text-mint">
                    <CheckIcon />
                  </span>
                  <span className="inline-flex items-center gap-2 text-[8px] font-extrabold tracking-[0.12em] text-[#88bdb0]">
                    <i className="size-1.25 rounded-full bg-mint" />
                    {siteData.ui.completedStatus}
                  </span>
                </div>

                <div className="text-[12px] font-black leading-[1.3] tracking-[0.075em] text-mint sm:text-[14px]">
                  {item.organization}
                </div>
                {item.organizationNote && (
                  <div className="mt-1 text-[9px] text-[#9bb3b1]">{item.organizationNote}</div>
                )}
                <h3 className="mt-3 font-editorial text-[20px] font-medium leading-[1.22] text-copy">
                  {item.title}
                </h3>
                <p className="mt-auto pt-4 text-[10px] text-muted">{item.detail}</p>

                {item.verifyUrl && (
                  <a
                    className="mt-3 inline-flex self-start items-center gap-2 border-t border-line pt-2.5 text-[10px] font-bold text-mint transition hover:text-copy"
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {credentialActionLabel(item.verifyUrl, item.verifyLabel)}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {simulations.map((item) => (
          <Reveal key={item.id}>
            <article className="mt-4 flex items-center justify-between gap-6 rounded-[14px] border border-gold/20 bg-gold/[0.035] p-5 sm:px-6">
              <div className="min-w-0">
                <span className="block text-[8px] font-extrabold tracking-[0.13em] text-gold">
                  {siteData.ui.jobSimulationDisclaimer}
                </span>
                <strong className="mt-2 block text-[12px] tracking-widest text-gold">{item.organization}</strong>
                <h3 className="mt-1 font-editorial text-[21px] font-medium text-copy">{item.title}</h3>
                <p className="text-[10px] text-muted">{item.detail}</p>
                {item.verifyUrl && (
                  <a
                    className="mt-3 inline-flex items-center gap-2 border-t border-gold/20 pt-2.5 text-[10px] font-bold text-gold transition hover:text-copy"
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.verifyLabel ?? siteData.ui.viewCertificate}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
              <span className="shrink-0 font-editorial text-[34px] text-gold sm:text-[38px]">{item.score}</span>
            </article>
          </Reveal>
        ))}

        <div className="mt-10 border-t border-line-strong pt-7 sm:mt-12">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className={eyebrowClass}>
                <span className="h-px w-8 bg-mint" />
                {siteData.sections.credentials.inProgressEyebrow}
              </span>
              <h3 className="mt-2 font-editorial text-[27px] font-medium text-copy sm:text-[29px]">
                {siteData.sections.credentials.inProgressTitle}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-gold/25 px-3 py-2 text-[8px] font-extrabold tracking-widest text-gold sm:self-auto">
              <i className="size-1.25 rounded-full bg-gold" />
              {siteData.ui.inProgressStatus}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {inProgress.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <article className="rounded-[13px] border border-line bg-white/[0.018] p-5 sm:p-5.25">
                  <span className="text-[11px] font-black tracking-[0.08em] text-mint">{item.organization}</span>
                  <h4 className="mt-2 font-editorial text-[21px] font-medium leading-tight text-copy">{item.title}</h4>
                  <p className="mt-1 text-[10px] text-muted">{item.detail}</p>
                  <div className="mt-4 flex items-center justify-between text-[9px] text-muted">
                    <span>{siteData.ui.progressLabel}</span>
                    <strong className="text-[11px] text-gold">{item.progress ?? 0}%</strong>
                  </div>
                  <div className="mt-2 h-0.75 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full bg-gold transition-[width] duration-500"
                      style={{ width: `${item.progress ?? 0}%` }}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
