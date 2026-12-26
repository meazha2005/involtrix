"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  CircuitBoard,
  Cpu,
  Factory,
  Gauge,
  Layers,
  Lock,
  Microscope,
  Radio,
  ShieldCheck,
  Sparkles,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";
import { ExplodedStackShowcase } from "./ExplodedStackShowcase";
import { HardwareHeroVisual } from "./HardwareHeroVisual";
import { AnimatedMetric, Reveal, SectionBadge } from "./Reveal";

const STANDARDS = [
  "Altium Designer & KiCad",
  "STM32 · ESP32 · nRF53",
  "Zephyr & FreeRTOS",
  "SolidWorks & STEP AP242",
  "FCC / CE Pre-Compliance",
  "IPC-A-610 Class 2 & 3",
];

const METRICS = [
  {
    value: 120,
    suffix: "+",
    label: "Hardware Builds Shipped",
    detail: "Multi-layer PCBs, gateways & enclosures",
    bar: "from-[#06F2FF] to-[#00AFFF]",
  },
  {
    value: 98,
    suffix: "%",
    label: "First-Pass Bring-Up",
    detail: "Validated via SI/PI & DFM simulation",
    bar: "from-[#00AFFF] to-[#0264E2]",
  },
  {
    value: 4,
    suffix: " wk",
    label: "Rapid EVT Prototypes",
    detail: "Concept schematic to bench hardware",
    bar: "from-[#0264E2] to-[#662CF9]",
  },
  {
    value: 100,
    suffix: "%",
    label: "Client IP Ownership",
    detail: "Complete source CAD, Gerbers & firmware",
    bar: "from-[#662CF9] to-[#7905C2]",
  },
];

const CAPABILITIES = [
  {
    title: "PCB Design & Layout",
    description:
      "Schematic capture, 2–16 layer HDI boards, controlled impedance, DDR/USB/Ethernet routing, and power-integrity optimization.",
    href: "/services#pcb-design",
    icon: CircuitBoard,
    accent: "from-[#06F2FF] to-[#00AFFF]",
    tag: "2–16 Layers",
  },
  {
    title: "Embedded Systems & Firmware",
    description:
      "Production-grade C/C++ and Rust firmware, RTOS architecture, low-power tuning, encrypted bootloaders, and OTA pipelines.",
    href: "/services#embedded-firmware",
    icon: Cpu,
    accent: "from-[#00AFFF] to-[#0264E2]",
    tag: "RTOS & Bare-Metal",
  },
  {
    title: "IoT Product Engineering",
    description:
      "Connected sensor nodes, BLE/Wi-Fi/LoRaWAN/LTE-M gateways, edge telemetry, and seamless device-to-cloud provisioning.",
    href: "/services#iot-systems",
    icon: Wifi,
    accent: "from-[#0264E2] to-[#4F46E5]",
    tag: "RF & Cloud",
  },
  {
    title: "Industrial Enclosure & CAD",
    description:
      "Mechanical design for CNC aluminum, sheet metal, and injection molding with thermal simulation and IP67 sealing.",
    href: "/services#enclosure-cad",
    icon: Box,
    accent: "from-[#3B5BDB] to-[#662CF9]",
    tag: "DFM Ready",
  },
  {
    title: "Prototyping & Lab Bring-Up",
    description:
      "Fast SMT turnarounds, bench power profiling, oscilloscope debug, automated test fixtures, and design validation reports.",
    href: "/services#prototyping",
    icon: Microscope,
    accent: "from-[#662CF9] to-[#7905C2]",
    tag: "EVT / DVT",
  },
  {
    title: "Compliance & Manufacturing",
    description:
      "BOM de-risking, alternate sourcing, FCC/CE/RoHS pre-compliance hardening, and direct contract-manufacturer transfer.",
    href: "/services#dfm-manufacturing",
    icon: Factory,
    accent: "from-[#7905C2] to-[#0264E2]",
    tag: "PVT → MP",
  },
];

const CASE_SNAPSHOTS = [
  {
    category: "Industrial IoT",
    title: "Sub-Zero Cold-Chain Telemetry Node",
    summary:
      "Ultra-low-power 6-layer sensor board with LoRaWAN, multi-year lithium battery envelope, and IP67 ultrasonic-sealed enclosure.",
    specs: ["5.2 µA sleep", "IP67 sealed", "14-month field pilot"],
    icon: Radio,
    accent: "from-[#06F2FF] to-[#0264E2]",
  },
  {
    category: "Edge Compute",
    title: "Edge-AI Optical Inspection Controller",
    summary:
      "12-layer carrier board hosting dual MIPI cameras, industrial PoE+, isolated GPIO, and passive CNC finned thermal chassis.",
    specs: ["12-Layer HDI", "PoE+ Class 4", "0–60 °C fanless"],
    icon: Zap,
    accent: "from-[#0264E2] to-[#662CF9]",
  },
  {
    category: "Connected MedTech",
    title: "Compact Wearable Biometric Pod",
    summary:
      "Rigid-flex PCB architecture integrating precision analog front-end, BLE 5.4 radio, wireless Qi charging, and biocompatible shell.",
    specs: ["Rigid-Flex 4L", "BLE 5.4", "FCC/CE ready"],
    icon: Gauge,
    accent: "from-[#662CF9] to-[#7905C2]",
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Architecture & Spec",
    desc: "System block diagrams, power budgets, component availability audit, and fixed milestone schedule under NDA.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Schematic, PCB & CAD",
    desc: "Parallel electrical layout, mechanical enclosure modeling, and firmware BSP bring-up with weekly design reviews.",
    icon: Wrench,
  },
  {
    step: "03",
    title: "Prototype & Validation",
    desc: "In-lab SMT assembly bring-up, signal integrity sweeps, thermal soak tests, and DVT issue resolution.",
    icon: Microscope,
  },
  {
    step: "04",
    title: "Compliance & Scale",
    desc: "Manufacturing test jigs, golden Gerber/STEP handoff, CM onboarding, and first-article production sign-off.",
    icon: ShieldCheck,
  },
];

export function HomeClient() {
  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden bg-spectrum-wash py-6 sm:min-h-[calc(100svh-72px)] sm:py-8 lg:py-6 xl:py-10">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-lines opacity-40 lg:opacity-65 lg:[mask-image:radial-gradient(ellipse_75%_68%_at_50%_40%,#000_45%,transparent_100%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            {/* Left column copy */}
            <div className="min-w-0 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionBadge label="Full-Stack Hardware Agency" icon={Sparkles} />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3.5 font-display text-[clamp(2rem,4.3vw+0.45rem,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#031430] sm:mt-5 lg:text-[clamp(2.35rem,min(4.2vw,6.8svh),3.8rem)]"
              >
                Engineering Hardware{" "}
                <span className="text-brand-gradient">Built to Ship.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#475871] sm:mt-4 sm:text-[15.5px] lg:mt-5 lg:text-[clamp(0.92rem,1.9svh,1.08rem)]"
              >
                Involtrix Technology partners with founders, OEMs, and R&amp;D
                teams to design custom multi-layer PCBs, embedded firmware, IoT
                systems, and CNC-grade enclosures—taking bold concepts reliably
                from whiteboard to volume manufacturing.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:mt-7"
              >
                <Link
                  href="/contact"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105 active:scale-[0.98] sm:w-auto sm:px-7 sm:py-3.5"
                >
                  Start a Hardware Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d8e3f2] bg-white px-6 py-3 text-sm font-semibold text-[#031430] shadow-xs transition hover:border-[#00AFFF]/60 hover:text-[#0264E2] sm:w-auto sm:py-3.5"
                >
                  Explore Services
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e5edf7] pt-4 text-[11px] font-medium text-[#516178] sm:mt-6 sm:pt-5 sm:text-xs lg:mt-7"
              >
                {[
                  { icon: CheckCircle2, label: "First-Pass DFM Discipline" },
                  { icon: Lock, label: "Strict Mutual NDA" },
                  { icon: ShieldCheck, label: "100% Source IP Handoff" },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <item.icon className="h-3.5 w-3.5 shrink-0 text-[#00AFFF] sm:h-4 sm:w-4" />
                    {item.label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right column interactive hardware stack */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="min-w-0 lg:col-span-6"
            >
              <HardwareHeroVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STANDARDS & TOOLCHAIN STRIP */}
      <section className="border-y border-[#e7eef8] bg-[#fafcff] py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-between">
            {STANDARDS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5c6d85]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. METRICS BAND */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((m, idx) => (
              <Reveal key={m.label} delay={idx * 0.06}>
                <div className="relative overflow-hidden rounded-2xl border border-[#e3ebf7] bg-white p-6 shadow-card-soft transition hover:-translate-y-0.5 hover:shadow-card-hover">
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${m.bar}`}
                  />
                  <p className="font-display text-4xl font-bold tracking-tight text-[#031430]">
                    <AnimatedMetric value={m.value} suffix={m.suffix} />
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-[#031430]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748b]">
                    {m.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE CAPABILITIES BENTO GRID */}
      <section className="border-t border-[#eef3fa] bg-[#fafcff]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionBadge label="Core Engineering Capabilities" />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
                End-to-end electronics, firmware &amp; mechanicals.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0264E2] transition hover:text-[#662CF9]"
            >
              View full service matrix
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.05}>
                <Link
                  href={cap.href}
                  className="group flex h-full flex-col rounded-3xl border border-[#e3ebf7] bg-white p-7 shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFFF]/45 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cap.accent} text-white shadow-sm transition-transform duration-300 group-hover:scale-105`}
                    >
                      <cap.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#e5edf7] bg-[#f7faff] px-3 py-1 font-mono text-[11px] font-medium text-[#475871]">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-[#031430] transition-colors group-hover:text-[#0264E2]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#516178]">
                    {cap.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0264E2]">
                    Explore specification
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SCROLL-LINKED FULL-STACK HARDWARE ARCHITECTURE */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <SectionBadge label="Unified Product Stack" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              Four layers. One accountable{" "}
              <span className="text-brand-gradient">engineering team.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#516178]">
              Most hardware delays happen in the seam between electrical,
              mechanical, and firmware vendors. Involtrix engineers every layer
              in lockstep so tolerances, thermal paths, and RF keep-outs fit the
              very first time.
            </p>
          </Reveal>

          <ExplodedStackShowcase />
        </div>
      </section>

      {/* 6. SELECTED HARDWARE PROGRAMS */}
      <section className="border-t border-[#eef3fa] bg-[#f8fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionBadge label="Representative Programs" />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
                Built for demanding real-world environments.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#516178]">
              Representative architecture blueprints showcasing the rigor we
              bring to industrial, edge-AI, and wearable products.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CASE_SNAPSHOTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e2eaf5] bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div
                    className={`h-1.5 w-full bg-gradient-to-r ${item.accent}`}
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0264E2]">
                        {item.category}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white`}
                      >
                        <item.icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#031430]">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#516178]">
                      {item.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-[#e3ebf7] bg-[#f7faff] px-3 py-1 font-mono text-[11px] font-medium text-[#3a4a63]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DELIVERY PROCESS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionBadge label="How We Deliver" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              From requirements brief to factory floor.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="relative h-full rounded-2xl border border-[#e3ebf7] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-brand-gradient">
                      {item.step}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4ecf7] bg-[#f8fbff] text-[#0264E2]">
                      <item.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#031430]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#516178]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-[#dbe7f6] bg-[radial-gradient(ellipse_70%_80%_at_10%_10%,rgba(6,242,255,0.14),transparent_55%),radial-gradient(ellipse_70%_80%_at_92%_90%,rgba(121,5,194,0.13),transparent_55%),#ffffff] px-6 py-14 text-center shadow-[0_28px_70px_-34px_rgba(2,100,226,0.22)] sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute inset-0 bg-pcb-grid opacity-35" />
              <div className="relative z-10 mx-auto max-w-2xl">
                <SectionBadge label="Start Your Build" />
                <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-5xl">
                  Ready to turn your hardware idea into real silicon &amp; steel?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4b5c75]">
                  Share your project goals, target timeline, or existing
                  schematics. Our lead engineers respond within one business day
                  with a clear technical path forward.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105 active:scale-[0.98]"
                  >
                    Book Engineering Review
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/about#team"
                    className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f2] bg-white px-7 py-4 text-sm font-semibold text-[#031430] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
                  >
                    Meet Our Team
                  </Link>
                </div>
                <p className="mt-7 font-mono text-[11px] text-[#64748b]">
                  <a href="mailto:involtrixtechnology@gmail.com" className="hover:text-[#0264E2]">
                    involtrixtechnology@gmail.com
                  </a>
                  {" · "}
                  <a href="tel:9486310312" className="tabular-nums hover:text-[#0264E2]">9486310312</a>
                  {" / "}
                  <a href="tel:8825632501" className="tabular-nums hover:text-[#0264E2]">8825632501</a>
                  {" · Chennai, Tamilnadu"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
