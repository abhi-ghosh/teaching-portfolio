import { siteData } from "@/data";
import { ArrowUpRight, MailIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { buttonOutlineClass, buttonPrimaryClass, eyebrowClass, sectionSpacing, siteContainer } from "@/lib/styles";

export function Contact() {
  return (
    <section className={`${sectionSpacing} bg-[#0a2025]`} id="contact">
      <div className={siteContainer}>
        <Reveal className="grid grid-cols-1 items-center gap-8 rounded-[20px] border border-line-strong bg-[linear-gradient(130deg,rgba(19,58,60,0.7),rgba(12,36,42,0.75)_55%,rgba(10,27,33,0.98))] p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:p-12 xl:gap-20 xl:p-16">
          <div className="flex flex-col justify-center">
            <div className={eyebrowClass}>
              <span className="h-px w-8 bg-mint" />
              {siteData.contact.eyebrow}
            </div>
            <h2 className="mt-5 font-editorial text-[clamp(2.7rem,5.5vw,4.45rem)] font-medium leading-[1.02] tracking-tighter text-copy">
              {siteData.contact.headline}
              <br />
              <em className="font-normal text-mint">{siteData.contact.accent}</em>
            </h2>
          </div>

          <div className="min-w-0">
            <p className="mb-6 max-w-112.5 text-[12px] leading-[1.85] text-muted sm:text-[13px]">
              {siteData.contact.body}
            </p>
            <span className="mb-2 block text-[9px] font-extrabold tracking-[0.16em] text-mint">
              {siteData.contact.emailLabel}
            </span>
            <a
              className="flex max-w-115 items-center justify-between gap-4 border-b border-line-strong pb-3 font-editorial text-[clamp(1.3rem,2.2vw,1.8rem)] text-copy transition hover:text-mint"
              href={`mailto:${siteData.person.email}`}
            >
              <span className="break-all">{siteData.person.email}</span>
              <ArrowUpRight size={20} />
            </a>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                className={buttonPrimaryClass}
                href={siteData.person.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {siteData.contact.linkedinLabel}
                <ArrowUpRight size={16} />
              </a>
              <a className={buttonOutlineClass} href={`mailto:${siteData.person.email}`}>
                <MailIcon size={17} />
                {siteData.contact.sendEmailLabel}
              </a>
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <span className="text-[9px] font-extrabold tracking-[0.16em] text-mint">
                {siteData.contact.professionalProfilesLabel}
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {siteData.contact.professionalProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/2.5 px-4 py-2.5 text-[10px] font-bold text-[#dce8e2] transition hover:border-mint hover:text-mint"
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {profile.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
