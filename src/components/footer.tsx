import { siteData } from "@/data";
import { BrandMark, HeartIcon } from "@/components/icons";
import { siteContainer } from "@/lib/styles";

export function Footer() {
  return (
    <footer className="bg-[#06171b] py-6 sm:py-7">
      <div className={siteContainer}>
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line pb-5 sm:pb-6">
          <a className="inline-flex items-center gap-3" href="#top" aria-label={`${siteData.person.name}, back to top`}>
            <BrandMark className="size-10.5 text-[17px]" />
            <span className="grid gap-px">
              <strong className="text-[13px] font-bold text-copy">{siteData.person.name}</strong>
              <small className="text-[8px] font-bold uppercase tracking-[0.13em] text-muted">{siteData.person.role}</small>
            </span>
          </a>
          <p className="font-editorial text-[16px] italic text-[#aabbb5]">{siteData.footer.tagline}</p>
          <span className="text-[9px] text-muted">
            {siteData.ui.copyright} {new Date().getFullYear()} {siteData.person.name}
          </span>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-4 sm:flex-row">
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[12px] text-[#c4d0ca] sm:justify-start">
            {siteData.footer.creditLead}
            <span className="text-mint"><HeartIcon size={17} /></span>
            {siteData.footer.creditBridge}
            <a
              className="font-bold transition hover:text-mint"
              href={siteData.person.github}
              target="_blank"
              rel="noreferrer"
            >
              {siteData.footer.creditName}
            </a>
          </p>
          <a
            className="text-[8px] font-extrabold tracking-[0.14em] text-[#aabbb5] transition hover:text-mint"
            href="#top"
          >
            {siteData.ui.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
