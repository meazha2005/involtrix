"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href) ?? false;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#e4ecf7] bg-white/92 backdrop-blur-xl shadow-[0_8px_30px_-20px_rgba(3,20,48,0.18)]"
          : "border-b border-transparent bg-white/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-8">
        <BrandMark size="md" />

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-[#e5edf7] bg-[#f8fbff]/90 p-1.5 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#031430]"
                    : "text-[#516178] hover:text-[#031430]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="involtrix-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-3px_rgba(2,100,226,0.22)] ring-1 ring-[#dce8f8]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e2eaf5] bg-white px-3.5 py-2 text-xs font-semibold text-[#3a4a63] transition hover:border-[#00AFFF]/50 hover:text-[#0264E2]"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105 active:scale-[0.98]"
          >
            Start a Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2eaf5] bg-white text-[#031430] transition hover:border-[#00AFFF] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#e4ecf7] bg-white/98 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1.5 px-5 py-5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      active
                        ? "bg-gradient-to-r from-[#06F2FF]/10 via-[#0264E2]/10 to-[#662CF9]/10 text-[#0264E2]"
                        : "text-[#3a4a63] hover:bg-[#f6f9fc]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-brand-gradient" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#edf2f9] pt-4">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce6f4] bg-white px-4 py-2.5 text-sm font-semibold text-[#3a4a63]"
                >
                  <Lock className="h-4 w-4" />
                  Admin Login
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-4 py-3 text-sm font-semibold text-white shadow-brand-glow"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
