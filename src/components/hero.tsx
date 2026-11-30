
import Image from "next/image";
import { siteData } from "@/data";
import { DownloadIcon, PlayIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  buttonOutlineClass,
  buttonPrimaryClass,
  eyebrowClass,
  siteContainer
} from "@/lib/styles";

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-page pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
      id="top"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-80 size-162.5 rounded-full bg-[radial-gradient(circle,rgba(44,158,146,0.14),transparent_68%)]"
      />

      <div className={`${siteContainer} grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 xl:gap-20`}>
        <div className="relative z-10">
          <Reveal>
            <div className={eyebrowClass}>
              <span className="h-px w-8 bg-mint" />
              {siteData.hero.eyebrow}
            </div>

            <h1 className="mt-6 max-w-192.5 font-editorial text-[clamp(3.5rem,7.2vw,6.4rem)] font-medium leading-[1.1] tracking-[-0.065em] text-copy">
              {siteData.hero.headline}
              <em className="font-normal ml-5 text-mint">
                {siteData.hero.accent}
              </em>
            </h1>

            <p className="mt-6 max-w-170 text-[clamp(15px,1.35vw,18px)] leading-[1.85] text-muted">
              I&apos;m <span className="text-mint">{siteData.person.name}</span>{" "}
              {siteData.hero.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {siteData.focusAreas.map((area, index) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#c1d2cc]"
                >
                  <i className="font-mono text-[8px] not-italic text-mint">
                    {String(index + 1).padStart(2, "0")}
                  </i>
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a className={buttonPrimaryClass} href="#introduction">
                <PlayIcon size={14} />
                {siteData.hero.primaryCta}
              </a>

              {siteData.cvOptions.map((cv) => (
                <a
                  className={buttonOutlineClass}
                  href={cv.href}
                  download={cv.filename}
                  key={cv.href}
                >
                  <DownloadIcon size={16} />
                  {cv.label}
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[10px] text-muted">
              <span className="size-1.5 rounded-full bg-mint shadow-[0_0_0_4px_rgba(104,211,196,0.10)]" />
              <span>{siteData.person.location}</span>
              <span className="size-0.75 rounded-full bg-subtle" />
              <span>{siteData.person.availability}</span>
            </div>
          </Reveal>
        </div>

        <Reveal
          className="relative mx-auto flex min-h-105 w-full max-w-155 items-center justify-center sm:min-h-125"
          delay={0.12}
        >
          <div className="absolute aspect-square w-[min(490px,88%)] rounded-full border border-mint/15 bg-[radial-gradient(circle,rgba(38,126,118,0.24),rgba(16,59,59,0.08)_62%,transparent_63%)]" />

          <div className="absolute aspect-square w-[min(585px,100%)] rounded-full border border-dashed border-mint/10" />

          {/* Portrait and education credential */}
          <div className="relative z-10 w-[min(370px,68%)]">
            <div className="rotate-2 rounded-[20px] border border-copy/25 bg-surface-soft p-3 shadow-[0_24px_80px_rgba(0,0,0,0.36)]">
              <div className="flex items-center justify-between gap-2 px-1.5 pb-3 pt-1 text-[7px] font-extrabold tracking-[0.14em] text-[#8ea5a6] sm:text-[8px]">
                <span>{siteData.ui.portraitProcessLabel}</span>
                <span>{siteData.ui.portraitCounter}</span>
              </div>

              <div className="relative aspect-[0.91] overflow-hidden rounded-xl bg-[#ffad00]">
                <Image
                  src={siteData.person.photo}
                  alt={`${siteData.person.name} portrait`}
                  fill
                  priority
                  sizes="(max-width: 800px) 80vw, 42vw"
                  className="object-cover object-[center_27%]"
                />
              </div>

              <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                <div className="grid gap-px">
                  <strong className="font-editorial text-[17px] font-medium text-copy sm:text-[18px]">
                    {siteData.person.name}
                  </strong>
                  <span className="text-[8px] uppercase tracking-widest text-muted sm:text-[9px]">
                    {siteData.person.secondaryRole}
                  </span>
                </div>

                <span className="font-editorial text-[22px] text-mint">
                  {siteData.person.initials}
                </span>
              </div>
            </div>

            {/* Education credential */}
            <div className="relative rotate-2 z-30 mt-5 rounded-xl border border-line-strong bg-surface-soft/95 p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:p-4">
              <div className="flex items-stretch gap-3.5">
                <div className="flex shrink-0 items-center justify-center self-stretch rounded-lg bg-mint/10 px-3 font-editorial text-[15px] font-medium text-mint sm:px-3.5">
                  B.Tech
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-mint sm:text-[9px]">
                      Bachelor&apos;s degree
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-wider text-mint sm:text-[9px]">
                      <span className="size-1.5 rounded-full bg-mint" />
                      Completed
                    </span>
                  </div>

                  <h3 className="mt-1 font-editorial text-[16px] leading-tight text-copy sm:text-lg">
                    Food Technology
                  </h3>

                  <p className="mt-1 text-[10px] leading-relaxed text-muted sm:text-[11px]">
                    Guru Nanak Institute of Technology
                  </p>

                  <p className="text-[9px] text-muted sm:text-[10px]">
                    MAKAUT · JULY 2014 – JULY 2018
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Curiosity floating note */}
          <div className="absolute right-[1%] top-[10%] z-20 flex rotate-[-5deg] items-center gap-2.5 rounded-[13px] border border-line-strong bg-[#0c252b]/95 px-3.5 py-3 text-[10px] leading-snug text-[#d9e6e2] shadow-[0_18px_40px_rgba(0,0,0,0.2)] sm:right-0 sm:px-4">
            <span className="text-[22px] text-coral">✳</span>
            <span>
              {siteData.ui.curiosityNote}
              <br />
              <strong className="font-editorial text-[16px] font-medium text-copy">
                {siteData.ui.curiosityNoteAccent}
              </strong>
            </span>
          </div>

          {/* Clarity floating note */}
          <div className="absolute right-[-2%] top-[55%] z-20 flex rotate-[4deg] items-center gap-2.5 rounded-[13px] border border-line-strong bg-[#0c252b]/95 px-3.5 py-3 text-[10px] leading-snug text-[#d9e6e2] shadow-[0_18px_40px_rgba(0,0,0,0.2)] sm:right-[-1%]">
            <span className="font-editorial text-[27px] text-mint">∑</span>
            <span>
              {siteData.ui.clarityNote}
              <br />
              <strong className="font-editorial text-[16px] font-medium text-copy">
                {siteData.ui.clarityNoteAccent}
              </strong>
            </span>
          </div>

          <span className="absolute bottom-[2%] right-0 hidden rotate-180 text-[9px] font-bold tracking-[0.2em] text-mint/60 [writing-mode:vertical-rl] lg:block">
            {siteData.person.role.toUpperCase()}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
