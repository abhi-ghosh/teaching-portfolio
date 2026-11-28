
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteData } from "@/data";
import { ArrowUpRight, BrandMark, MenuIcon } from "@/components/icons";
import { siteContainer } from "@/lib/styles";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const previousOverflow = useRef<{
    body: string;
    html: string;
  } | null>(null);

  // Restore the original scroll settings.
  const unlockScroll = () => {
    const previous = previousOverflow.current;

    if (!previous) return;

    document.body.style.overflow = previous.body;
    document.documentElement.style.overflow = previous.html;

    previousOverflow.current = null;
  };

  // Close the menu and immediately unlock scrolling.
  const closeMenu = useCallback(() => {
    unlockScroll();
    setMenuOpen(false);
  }, []);

  // Lock background scrolling while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    previousOverflow.current = {
      body: document.body.style.overflow,
      html: document.documentElement.style.overflow,
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      unlockScroll();
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      {/* Fixed header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/90 backdrop-blur-xl">
        <div
          className={`${siteContainer} flex min-h-19 items-center justify-between gap-5 sm:min-h-21.5`}
        >
          {/* Brand */}
          <a
            className="inline-flex min-w-0 items-center gap-3"
            href="#top"
            aria-label={`${siteData.person.name}, home`}
            onClick={closeMenu}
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

          {/* Desktop navigation */}
          <nav
            className="ml-auto hidden items-center gap-5 xl:flex xl:gap-8"
            aria-label="Main navigation"
          >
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

          {/* Desktop contact link */}
          <a
            className="hidden shrink-0 items-center gap-2 border-b border-copy pb-1 text-[12px] font-bold text-copy transition hover:border-mint hover:text-mint xl:inline-flex"
            href="#contact"
          >
            <span>{siteData.ui.connectLabel}</span>
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile menu toggle */}
          <button
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-copy transition hover:border-mint hover:text-mint xl:hidden"
            type="button"
            aria-label={
              menuOpen
                ? siteData.ui.closeMenuLabel
                : siteData.ui.openMenuLabel
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              if (menuOpen) {
                closeMenu();
              } else {
                setMenuOpen(true);
              }
            }}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      {/* Reserve the header's original space */}
      <div
        aria-hidden="true"
        className="h-19.25 sm:h-21.75"
      />

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Outside-click backdrop */}
            <motion.button
              key="mobile-backdrop"
              type="button"
              aria-label={siteData.ui.closeMenuLabel}
              className="fixed inset-0 z-40 cursor-default bg-black/45 backdrop-blur-[2px] xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
            />

            {/* Menu panel */}
            <motion.nav
              key="mobile-navigation"
              id="mobile-navigation"
              className="fixed inset-x-0 top-19.25 z-60 max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain border-b border-line bg-page/95 px-6 pb-4 pt-2 backdrop-blur-xl sm:top-21.75 sm:max-h-[calc(100dvh-87px)] xl:hidden"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {siteData.navigation.map((item, index) => (
                <motion.a
                  className="flex items-center justify-between border-b border-line py-3.5 text-[13px] text-[#d5e0db] transition hover:text-mint"
                  href={item.href}
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                  onClick={closeMenu}
                >
                  {item.label}
                  <ArrowUpRight size={15} />
                </motion.a>
              ))}

              {/* Mobile contact link */}
              <a
                className="flex items-center justify-between py-3.5 text-[13px] font-bold text-mint"
                href="#contact"
                onClick={closeMenu}
              >
                {siteData.ui.connectLabel}
                <ArrowUpRight size={15} />
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
