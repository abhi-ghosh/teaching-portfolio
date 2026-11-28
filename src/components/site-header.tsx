"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteData } from "@/data";
import { ArrowUpRight, BrandMark, MenuIcon } from "@/components/icons";
import { siteContainer } from "@/lib/styles";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-xl">
      <div className={`${siteContainer} flex min-h-19 items-center justify-between gap-5 sm:min-h-21.5`}>
        <a
          className="inline-flex min-w-0 items-center gap-3"
          href="#top"
          aria-label={`${siteData.person.name}, home`}
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="size-9.75 sm:size-10.5" />
          <span className="grid min-w-0 gap-px">
            <strong className="text-[13px] font-bold tracking-[-0.02em] text-copy sm:text-[14px]">
              {siteData.person.name}
            </strong>
            <small className="truncate text-[8px] font-bold uppercase tracking-[0.13em] text-muted sm:text-[9px]">
              {siteData.person.role}
            </small>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-5 xl:flex xl:gap-8" aria-label="Main navigation">
          {siteData.navigation.map((item) => (
            <a
              className="text-[12px] font-medium text-[#c4d2d0] transition hover:text-mint"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="hidden shrink-0 items-center gap-2 border-b border-copy pb-1 text-[12px] font-bold text-copy transition hover:border-mint hover:text-mint xl:inline-flex"
          href="#contact"
        >
          <span>{siteData.ui.connectLabel}</span>
          <ArrowUpRight size={16} />
        </a>

        <button
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-copy transition hover:border-mint hover:text-mint xl:hidden"
          type="button"
          aria-label={menuOpen ? siteData.ui.closeMenuLabel : siteData.ui.openMenuLabel}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="overflow-hidden border-t border-line bg-page/95 px-6 pb-4 pt-2 backdrop-blur-xl"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {siteData.navigation.map((item, index) => (
              <motion.a
                className="flex items-center justify-between border-b border-line py-3.5 text-[13px] text-[#d5e0db] transition hover:text-mint"
                href={item.href}
                key={item.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight size={15} />
              </motion.a>
            ))}
            <a
              className="flex items-center justify-between py-3.5 text-[13px] font-bold text-mint"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              {siteData.ui.connectLabel}
              <ArrowUpRight size={15} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
