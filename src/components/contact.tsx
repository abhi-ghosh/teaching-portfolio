"use client";
import { siteData } from "@/data";
import { CopyIcon, CheckIcon, MailIcon, ArrowUpRight } from "@/components/icons";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import { buttonOutlineClass, buttonPrimaryClass, eyebrowClass, sectionSpacing, siteContainer } from "@/lib/styles";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

export function Contact() {

const [emailCopied, setEmailCopied] = useState(false);
const copyTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

const handleCopyEmail = async () => {
  try {
    await navigator.clipboard.writeText(siteData.person.email);

    setEmailCopied(true);

    if (copyTimeout.current) {
      clearTimeout(copyTimeout.current);
    }

    copyTimeout.current = setTimeout(() => {
      setEmailCopied(false);
      copyTimeout.current = null;
    }, 2000);
  } catch (error) {
    console.error("Unable to copy email:", error);
  }
};

useEffect(() => {
  return () => {
    if (copyTimeout.current) {
      clearTimeout(copyTimeout.current);
    }
  };
}, []);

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
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={emailCopied ? "Email copied" : "Copy email address"}
              className="group flex w-full max-w-115 items-center justify-between gap-4 border-0 border-b border-line-strong bg-transparent
                p-0 pb-3 text-left font-editorial text-[clamp(1.3rem,2.2vw,1.8rem)] font-normal text-copy
                transition-colors duration-200 ease-out hover:text-mint cursor-pointer"
            >
              <span className="break-all font-editorial text-xl md:text-2xl lg:text-3xl">
                {siteData.person.email}
              </span>

              <span className="relative inline-flex shrink-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={emailCopied ? "check" : "copy"}
                    initial={{
                      opacity: 0,
                      scale: 0.6,
                      rotate: emailCopied ? -35 : 20,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.6,
                    }}
                    transition={{
                      duration: 0.18,
                      ease: "easeOut",
                    }}
                    className={`transition-colors duration-200 ${
                      emailCopied
                        ? "text-mint"
                        : "text-copy group-hover:text-mint"
                    }`}
                  >
                    {emailCopied ? (
                      <CheckIcon size={20} />
                    ) : (
                      <CopyIcon size={20} />
                    )}
                  </motion.span>
                </AnimatePresence>

                <AnimatePresence>
                  {emailCopied && (
                    <motion.span
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{
                        duration: 0.2,
                        ease: "easeOut",
                      }}
                      className="absolute bottom-full right-0 z-20 mb-2 origin-bottom-right whitespace-nowrap rounded-md border border-line bg-surface px-2.5 py-1.5 font-sans text-[10px] font-medium tracking-normal text-mint shadow-lg"
                    >
                      Copied to clipboard
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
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
              <a className={buttonOutlineClass} href={siteData.person.lineId}
                target="_blank" rel="noreferrer">
                <Image
                  src="/images/LINE_logo.webp"
                  width={20}
                  height={20}
                  alt="LINE"
                  className="mr-1.25 inline-block h-5 w-5 align-middle border-0"
                />
                {siteData.contact.lineLabel}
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
