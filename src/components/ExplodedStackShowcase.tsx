"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Box, CircuitBoard, Cpu, Factory } from "lucide-react";

const STAGES = [
  {
    index: "01",
    title: "Industrial CAD & Thermal Shell",
    detail: "CNC aluminum & injection-molded enclosures engineered for IP67 sealing and passive heat dissipation.",
    spec: "STEP / DFM / ±0.05 mm",
    icon: Box,
    color: "from-[#06F2FF] to-[#00AFFF]",
    border: "border-cyan-200",
  },
  {
    index: "02",
    title: "Multi-Layer PCB & RF Layout",
    detail: "Controlled-impedance HDI boards, power integrity simulation, antenna tuning, and EMC-first routing.",
    spec: "2–16L · IPC-A-610 Class 2/3",
    icon: CircuitBoard,
    color: "from-[#00AFFF] to-[#0264E2]",
    border: "border-sky-200",
  },
  {
    index: "03",
    title: "Embedded Firmware & Edge Connectivity",
    detail: "Bare-metal C/C++, Zephyr & FreeRTOS drivers, ultra-low-power sleep states, OTA security, and cloud APIs.",
    spec: "STM32 · ESP32 · nRF · Linux",
    icon: Cpu,
    color: "from-[#0264E2] to-[#662CF9]",
    border: "border-indigo-200",
  },
  {
    index: "04",
    title: "Compliance & Volume Production",
    detail: "FCC / CE / RoHS pre-compliance, BOM lifecycle resilience, test jigs, and turnkey CM handoff.",
    spec: "EVT → DVT → PVT → MP",
    icon: Factory,
    color: "from-[#662CF9] to-[#7905C2]",
    border: "border-purple-200",
  },
];

export function ExplodedStackShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setEnableParallax(finePointer && !reduced && window.innerWidth >= 1024);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked subtle vertical separation (desktop fine-pointer only)
  const y0 = useTransform(scrollYProgress, [0.1, 0.7], [16, -24]);
  const y1 = useTransform(scrollYProgress, [0.1, 0.7], [6, -8]);
  const y2 = useTransform(scrollYProgress, [0.1, 0.7], [-4, 10]);
  const y3 = useTransform(scrollYProgress, [0.1, 0.7], [-14, 28]);
  const yTransforms = [y0, y1, y2, y3];

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
      {/* Left: Scroll-linked exploded architectural planes */}
      <div className="relative flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-[#e2eaf5] bg-[radial-gradient(circle_at_50%_50%,#ffffff_0%,#f4f8ff_100%)] p-6 sm:min-h-[380px] sm:p-8 lg:col-span-5">
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-pcb-grid opacity-50" />
        <div className="relative z-10 w-full max-w-[320px] space-y-3 py-4 sm:py-6">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.index}
              style={enableParallax ? { y: yTransforms[idx] } : undefined}
              className={`relative flex items-center justify-between rounded-2xl border ${stage.border} bg-white px-4 py-3.5 shadow-[0_12px_26px_-18px_rgba(3,20,48,0.22)] ${enableParallax ? "will-change-transform" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${stage.color} text-white`}
                >
                  <stage.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                    Layer {stage.index}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#031430]">
                    {stage.title.split(" & ")[0]}
                  </p>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#06F2FF] to-[#7905C2]" />
            </motion.div>
          ))}
        </div>
        <p className="relative z-10 mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748b]">
          <span className="lg:hidden">Integrated full-stack architecture</span>
          <span className="hidden lg:inline">Scroll to inspect full-stack separation</span>
        </p>
      </div>

      {/* Right: Engineering milestones */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        {STAGES.map((stage) => (
          <div
            key={stage.index}
            className="group rounded-2xl border border-[#e3ebf7] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFFF]/40 hover:shadow-card-hover"
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stage.color} text-white shadow-sm`}
              >
                <stage.icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs font-semibold text-[#94a3b8]">
                {stage.index}
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-[#031430]">
              {stage.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#516178]">
              {stage.detail}
            </p>
            <div className="mt-4 inline-flex rounded-full border border-[#e6eef9] bg-[#f7faff] px-3 py-1 font-mono text-[11px] font-medium text-[#0264E2]">
              {stage.spec}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
