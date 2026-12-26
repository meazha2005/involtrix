"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Award,
  Cpu,
  Gauge,
  KeyRound,
  Layers,
  Microscope,
  Radio,
  ShieldCheck,
  Target,
  Thermometer,
  Users,
  Wrench,
} from "lucide-react";
import { LiveOscilloscopeVisual } from "./LiveOscilloscopeVisual";
import { Reveal, SectionBadge } from "./Reveal";
import { TeamSection } from "./TeamSection";

const VALUES = [
  {
    title: "First-Pass Rigor",
    desc: "We validate power trees, impedance targets, thermal budgets, and mechanical clearances before releasing Gerber or STEP files.",
    icon: Target,
    accent: "from-[#06F2FF] to-[#00AFFF]",
  },
  {
    title: "Supply-Chain Resilient BOMs",
    desc: "Every schematic specifies lifecycle-verified silicon with pre-qualified pin-compatible alternates so production never stalls.",
    icon: Layers,
    accent: "from-[#00AFFF] to-[#0264E2]",
  },
  {
    title: "Security by Silicon",
    desc: "Hardware roots of trust, signed firmware updates, encrypted flash, and tamper-aware PCB design built in from revision A.",
    icon: ShieldCheck,
    accent: "from-[#0264E2] to-[#662CF9]",
  },
  {
    title: "Unconditional IP Transfer",
    desc: "Upon milestone sign-off you own every native schematic, PCB project, CAD assembly, firmware repository, and test script.",
    icon: KeyRound,
    accent: "from-[#662CF9] to-[#7905C2]",
  },
];

const LAB_BENCHES = [
  {
    title: "Signal Integrity & Debug",
    desc: "High-bandwidth mixed-signal oscilloscopes, logic analyzers, and differential probing for high-speed buses.",
    icon: Activity,
  },
  {
    title: "RF & Wireless Tuning",
    desc: "VNA impedance matching, antenna VSWR sweeps, spectrum analysis, and BLE/Wi-Fi/LoRaWAN link profiling.",
    icon: Radio,
  },
  {
    title: "SMT Rework & Bring-Up",
    desc: "Hot-air rework, fine-pitch BGA/QFN inspection microscopes, programmable power rails, and stencil fixtures.",
    icon: Microscope,
  },
  {
    title: "Thermal & Mechanical Test",
    desc: "IR thermal imaging, enclosure fit-check gauges, ingress seal validation, and continuous load soak testing.",
    icon: Thermometer,
  },
  {
    title: "Power Profiling",
    desc: "Sub-microamp sleep current loggers, DC electronic loads, surge/ESD testing, and battery life modeling.",
    icon: Gauge,
  },
  {
    title: "Automated Test Jigs",
    desc: "Custom pogo-pin bed-of-nails fixtures, boundary-scan flashing scripts, and serial calibration utilities.",
    icon: Wrench,
  },
];

const POD_ROLES = [
  {
    role: "Electrical & PCB Leads",
    focus: "Mixed-signal schematics, HDI routing, power electronics, SI/PI analysis",
    icon: Cpu,
  },
  {
    role: "Embedded & RF Engineers",
    focus: "Zephyr/FreeRTOS firmware, DSP, secure bootloaders, BLE/Sub-GHz/LTE stacks",
    icon: Radio,
  },
  {
    role: "Industrial & Mechanical CAD",
    focus: "CNC & molded housings, thermal fins, IP-rated gaskets, DFM tolerance stacks",
    icon: Layers,
  },
  {
    role: "Manufacturing & QA Specialists",
    focus: "BOM lifecycle audits, test fixtures, FCC/CE readiness, CM production support",
    icon: Award,
  },
];

export function AboutClient() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-spectrum-wash pb-20 pt-12 sm:pb-24 sm:pt-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-lines opacity-35 lg:opacity-55 lg:[mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <SectionBadge label="About Involtrix Technology" icon={Users} />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#031430] sm:text-5xl"
              >
                Precision engineering for teams building{" "}
                <span className="text-brand-gradient">real-world hardware.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-[#475871]"
              >
                Involtrix Technology was founded on a straightforward conviction:
                shipping reliable physical products requires electrical,
                mechanical, firmware, and manufacturing engineers working at the
                same bench—not separated across slow disconnected vendors.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-8 flex flex-wrap gap-3.5"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105"
                >
                  Talk to an Engineer
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d8e3f2] bg-white px-6 py-3 text-sm font-semibold text-[#031430] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
                >
                  Explore Capabilities
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <LiveOscilloscopeVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Identity & Mission */}
      <section className="border-t border-[#e8eff8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#e2eaf5] bg-white p-10 text-center shadow-card-soft">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,242,255,0.12),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(121,5,194,0.12),transparent_55%)]" />
                <div className="relative z-10 flex flex-col items-center">
                  <Image
                    src="/images/involtrix-logo.jpg"
                    alt="Involtrix Technology full brand emblem"
                    width={320}
                    height={320}
                    className="h-auto w-full max-w-[270px] rounded-2xl object-contain"
                  />
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748b]">
                    Hexagonal Node · Connected Silicon &amp; Mechanics
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionBadge label="Our Mission" />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
                Shorten the path from breakthrough prototype to dependable mass production.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475871]">
                Hardware startups and industrial OEMs often lose months to board
                respins, noisy RF layouts, enclosure interference, and obsolete
                components. Our engineering methodology eliminates avoidable
                re-work through disciplined simulation, transparent documentation,
                and early manufacturing collaboration.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475871]">
                Whether you need a single ultra-compact PCB revision, a complete
                connected IoT product with firmware and molded housing, or an
                independent pre-production design audit, we embed cleanly with
                your team and deliver source artifacts ready for factory scale.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { k: "EVT → MP", v: "Lifecycle Coverage" },
                  { k: "Weekly", v: "Live Design Reviews" },
                  { k: "Zero Lock-In", v: "Full Native Files" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-2xl border border-[#e3ebf7] bg-[#f8fbff] p-4"
                  >
                    <p className="font-display text-lg font-bold text-[#0264E2]">
                      {stat.k}
                    </p>
                    <p className="mt-0.5 text-xs text-[#516178]">{stat.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-[#eef3fa] bg-[#fafcff] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionBadge label="Operating Principles" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              How every Involtrix board earns its sign-off.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VALUES.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 0.06}>
                <div className="flex h-full gap-5 rounded-3xl border border-[#e3ebf7] bg-white p-7 shadow-card-soft transition hover:-translate-y-0.5 hover:shadow-card-hover">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${v.accent} text-white`}
                  >
                    <v.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#031430]">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#516178]">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team (8 members from public/images/peoples) */}
      <TeamSection />

      {/* Multidisciplinary Pods */}
      <section className="border-t border-[#eef3fa] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionBadge label="Multidisciplinary Team" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              Dedicated pods tailored to your product roadmap.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {POD_ROLES.map((p, idx) => (
              <Reveal key={p.role} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#e3ebf7] bg-white p-6 shadow-card-soft">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce8f8] bg-[#f7faff] text-[#0264E2]">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-[#031430]">
                    {p.role}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#516178]">
                    {p.focus}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Capabilities */}
      <section className="border-t border-[#eef3fa] bg-[#f8fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <SectionBadge label="R&D Lab Infrastructure" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              Equipped to measure, break, harden, and verify.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LAB_BENCHES.map((bench, idx) => (
              <Reveal key={bench.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#e2eaf5] bg-white p-6 transition hover:border-[#00AFFF]/45 hover:shadow-card-soft">
                  <bench.icon className="h-5 w-5 text-[#0264E2]" />
                  <h3 className="mt-4 font-display text-base font-semibold text-[#031430]">
                    {bench.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#516178]">
                    {bench.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105"
            >
              Schedule a Technical Discovery Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
