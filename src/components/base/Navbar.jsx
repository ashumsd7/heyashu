import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { HiMenuAlt3 } from "react-icons/hi";
import {
  HiArrowRight,
  HiChevronDown,
  HiCodeBracket,
  HiOutlineMoon,
  HiOutlineSun,
} from "react-icons/hi2";
import { getNavbarItems, MORE_NAV_ITEMS } from "@/data/navbar";
import { PHONE_CALL_THIRTY_MIN } from "@/utils/constant";

function Navbar() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const moreRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setIsOpen(false);
      setMoreOpen(false);
    };
    router.events.on("routeChangeStart", closeAll);
    return () => router.events.off("routeChangeStart", closeAll);
  }, [router.events]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navItems = getNavbarItems();
  const isDark = mounted && resolvedTheme === "dark";

  const isItemActive = (href) => {
    if (href === "/") return router.pathname === "/";
    if (href === "/tech") {
      return (
        router.pathname === "/tech" ||
        (router.pathname.startsWith("/tech/") &&
          !router.pathname.startsWith("/tech/projects"))
      );
    }
    if (href === "/digital-garden") {
      return (
        router.pathname === "/digital-garden" ||
        router.pathname.startsWith("/digital-garden/")
      );
    }
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  const isMoreActive = MORE_NAV_ITEMS.some(
    (m) => router.pathname === m.href || router.pathname.startsWith(`${m.href}/`)
  );

  const isShadiInvitePage =
    router.pathname?.includes("shadi-invite") ||
    router.asPath?.includes("shadi-invite");

  return (
    <>
    <nav
      className={`fixed inset-x-0 top-0 z-[90] transition-all duration-300 ${
        isScrolled
          ? "border-b border-emerald-950/10 bg-white/85 shadow-[0_8px_30px_rgba(13,110,63,0.06)] backdrop-blur-md dark:border-emerald-500/15 dark:bg-[#0b130f]/85"
          : "border-b border-transparent bg-white/60 backdrop-blur-sm dark:bg-[#09110d]/60"
      } ${isShadiInvitePage ? "pointer-events-none opacity-0" : ""}`}
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 no-underline"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e5f5ec] text-[#0d6e3f] ring-1 ring-emerald-700/10 transition-transform duration-200 group-hover:scale-105 dark:bg-emerald-950/80 dark:text-emerald-400 dark:ring-emerald-400/20">
              <HiCodeBracket className="h-[18px] w-[18px] stroke-[2.2]" />
            </span>
            <span className="font-fraunces text-[1.15rem] font-bold tracking-[-0.015em] text-slate-900 dark:text-white">
              HeyAshu
              <span className="text-[#0d6e3f] dark:text-emerald-400">.in</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.9rem] font-medium no-underline transition-colors ${
                    active
                      ? "bg-[#e5f4ec] font-semibold text-[#0d6e3f] dark:bg-emerald-950/80 dark:text-emerald-300"
                      : "text-slate-600 hover:bg-emerald-50/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-emerald-950/40 dark:hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-[#0d6e3f] px-2 py-0.5 text-[10px] font-semibold leading-none tracking-wide text-white dark:bg-emerald-500 dark:text-slate-950">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}

            {/* More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[0.9rem] font-medium transition-colors ${
                  isMoreActive || moreOpen
                    ? "bg-[#e5f4ec] font-semibold text-[#0d6e3f] dark:bg-emerald-950/80 dark:text-emerald-300"
                    : "text-slate-600 hover:bg-emerald-50/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-emerald-950/40 dark:hover:text-white"
                }`}
              >
                <span>More</span>
                <HiChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {moreOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute left-0 top-[calc(100%+8px)] w-72 overflow-hidden rounded-2xl border border-emerald-950/10 bg-white/95 p-1.5 shadow-[0_18px_40px_-12px_rgba(13,110,63,0.18)] backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#101c16]/95"
                  >
                    {MORE_NAV_ITEMS.map((sub) => {
                      const subActive =
                        router.pathname === sub.href ||
                        router.pathname.startsWith(`${sub.href}/`);
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-xl px-3.5 py-2.5 no-underline transition-colors ${
                            subActive
                              ? "bg-[#e8f6ee] text-[#0d6e3f] dark:bg-emerald-950/70 dark:text-emerald-300"
                              : "hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40"
                          }`}
                        >
                          <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                            {sub.label}
                          </div>
                          {sub.desc ? (
                            <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                              {sub.desc}
                            </div>
                          ) : null}
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle color theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-9 w-9 place-items-center rounded-full border border-emerald-950/10 bg-[#f4f8f5] text-slate-600 transition-colors hover:border-emerald-700/30 hover:text-[#0d6e3f] dark:border-emerald-500/15 dark:bg-emerald-950/50 dark:text-amber-300 dark:hover:border-emerald-400/40"
            >
              {isDark ? (
                <HiOutlineSun className="h-[18px] w-[18px]" />
              ) : (
                <HiOutlineMoon className="h-[18px] w-[18px]" />
              )}
            </button>

            {/* Primary CTA */}
            <a
              href={PHONE_CALL_THIRTY_MIN}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg bg-[#0d6e3f] px-4 py-2 text-[13px] font-semibold text-white no-underline shadow-sm transition hover:bg-[#095731] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 sm:inline-flex"
            >
              <span>Get in Touch</span>
              <HiArrowRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-950/10 bg-[#f4f8f5] text-slate-700 transition hover:bg-emerald-50 dark:border-emerald-500/15 dark:bg-emerald-950/50 dark:text-slate-200 lg:hidden"
            >
              {isOpen ? (
                <IoMdClose className="h-5 w-5" />
              ) : (
                <HiMenuAlt3 className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>

      {/* Mobile Navigation Drawer — rendered outside <nav> so backdrop-filter doesn't clip fixed height */}
      <AnimatePresence>
        {isOpen && !isShadiInvitePage ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-[100] overflow-y-auto border-t border-emerald-950/10 bg-white/[0.98] px-5 py-6 backdrop-blur-lg dark:border-emerald-500/15 dark:bg-[#09110d]/[0.98] lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-2">
              {navItems.map((item) => {
                const active = isItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium no-underline transition ${
                      active
                        ? "bg-[#e5f4ec] font-semibold text-[#0d6e3f] dark:bg-emerald-950/80 dark:text-emerald-300"
                        : "text-slate-700 hover:bg-emerald-50/70 dark:text-slate-200 dark:hover:bg-emerald-950/40"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge ? (
                      <span className="rounded-full bg-[#0d6e3f] px-2.5 py-0.5 text-[11px] font-semibold text-white dark:bg-emerald-500 dark:text-slate-950">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}

              <div className="my-2 border-t border-emerald-950/10 pt-3 dark:border-emerald-500/15">
                <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  More
                </p>
                {MORE_NAV_ITEMS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-[15px] font-medium text-slate-600 no-underline transition hover:bg-emerald-50/70 hover:text-[#0d6e3f] dark:text-slate-300 dark:hover:bg-emerald-950/40"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>

              <a
                href={PHONE_CALL_THIRTY_MIN}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d6e3f] px-5 py-3.5 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-[#095731] dark:bg-emerald-500 dark:text-slate-950"
              >
                <span>Get in Touch</span>
                <HiArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
