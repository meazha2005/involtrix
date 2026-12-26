"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig, motion, useScroll } from "framer-motion";

function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left bg-brand-gradient-h pointer-events-none will-change-transform"
      aria-hidden="true"
    />
  );
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin") ?? false;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointerDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const isSmallViewport = window.innerWidth < 1024;

    // Only enable JS smooth-wheel scrolling on fine-pointer desktop devices.
    // Mobile phones and tablets MUST use native hardware-accelerated touch momentum scrolling.
    if (prefersReduced || isAdminRoute || !isFinePointerDesktop || isSmallViewport) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {!isAdminRoute && <ScrollProgressRail />}
      {children}
    </MotionConfig>
  );
}
