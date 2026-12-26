"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronDown,
  CircuitBoard,
  Cpu,
  Factory,
  Microscope,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { Reveal, SectionBadge } from "./Reveal";
import { SaravananServicesSection } from "./SaravananServicesSection";

const SERVICES = [
  {
    id: "pcb-design",
    serviceOption: "PCB Design & Layout",
    number: "01",
    title: "PCB Design & High-Speed Layout",
    tagline: "Zero-compromise schematics and multi-layer signal integrity.",
    description:
      "We architect mixed-signal, high-density, and rigid-flex circuit boards built around strict impedance targets, thermal relief, and clean return paths—ready for automated SMT assembly on the first spin.",
    deliverables: [
      "Complete schematic capture & component derating",
      "2–16 layer HDI & rigid-flex stack-up engineering",
      "Controlled impedance DDR, USB-C, MIPI & Ethernet routing",
      "Gerber X2, ODB++, centroid pick-and-place & BOM packages",
    ],
    tools: ["Altium Designer", "KiCad 8", "IPC-2221 / 2152", "SI/PI Review"],
    timeline: "2–5 weeks",
    icon: CircuitBoard,
    accent: "from-[#06F2FF] to-[#00AFFF]",
  },
  {
    id: "embedded-firmware",
    serviceOption: "Embedded Systems & Firmware",
    number: "02",
    title: "Embedded Systems & Firmware",
    tagline: "Deterministic real-time software crafted close to the metal.",
    description:
      "Reliable hardware demands disciplined firmware. We write maintainable, test-covered embedded code engineered for ultra-low power consumption, cryptographic security, and years of uninterrupted field uptime.",
    deliverables: [
      "Board Support Packages (BSP), drivers & hardware abstraction",
      "FreeRTOS, Zephyr & bare-metal C/C++ or Rust architecture",
      "Secure bootloaders, signed OTA updates & fleet diagnostics",
      "Automated hardware-in-the-loop (HIL) validation scripts",
    ],
    tools: ["STM32", "nRF52 / nRF53", "ESP32-S3", "Embedded Linux"],
    timeline: "3–8 weeks",
    icon: Cpu,
    accent: "from-[#00AFFF] to-[#0264E2]",
  },
  {
    id: "iot-systems",
    serviceOption: "IoT Product Engineering",
    number: "03",
    title: "IoT Product Engineering & RF",
    tagline: "Resilient wireless products from sensor node to cloud API.",
    description:
      "From battery-powered industrial sensors to multi-radio edge gateways, we design antenna keep-outs, wireless certification readiness, power budgets, and encrypted cloud ingestion pipelines as one cohesive system.",
    deliverables: [
      "BLE 5.4, Wi-Fi 6, LoRaWAN, Thread & LTE-M / NB-IoT integration",
      "Custom PCB trace antenna layout & VNA matching networks",
      "MQTT / HTTPS telemetry provisioning & device identity keys",
      "Multi-year battery sizing & energy harvesting feasibility",
    ],
    tools: ["Sub-GHz", "BLE / Wi-Fi 6", "LTE-M", "AWS / Azure IoT"],
    timeline: "4–10 weeks",
    icon: Wifi,
    accent: "from-[#0264E2] to-[#4F46E5]",
  },
  {
    id: "enclosure-cad",
    serviceOption: "Industrial Enclosure & CAD",
    number: "04",
    title: "Industrial Enclosure & Mechanical CAD",
    tagline: "Precision housings engineered for both touch and tooling.",
    description:
      "Every millimeter matters when electronics, antennas, thermal pads, and weather seals converge. We co-design mechanical enclosures alongside PCB geometry to avoid late-stage clearance surprises.",
    deliverables: [
      "Parametric 3D assemblies in SolidWorks / STEP AP242",
      "CNC 6061 aluminum, sheet metal & injection-mold DFM",
      "IP65 / IP67 gasket compression & drop-test reinforcement",
      "Thermal dissipation fins, vents & cosmetic CM drawings",
    ],
    tools: ["SolidWorks", "STEP AP242", "GD&T Drawings", "DFM / DFA"],
    timeline: "2–6 weeks",
    icon: Box,
    accent: "from-[#3B5BDB] to-[#662CF9]",
  },
  {
    id: "prototyping",
    serviceOption: "Prototyping & Bring-Up",
    number: "05",
    title: "Prototyping, Bring-Up & Debug",
    tagline: "Hands-on lab validation that proves performance fast.",
    description:
      "We coordinate quick-turn PCB fabrication and SMT assembly, run systematic rail-by-rail power bring-up, capture oscilloscope signal integrity waveforms, and resolve bottlenecks before DVT scaling.",
    deliverables: [
      "Rapid PCB fab, kitting & PCBA vendor coordination",
      "Bench bring-up checklist, power sequencing & thermal maps",
      "Root-cause debug of existing legacy or failing hardware",
      "Comprehensive EVT/DVT engineering verification reports",
    ],
    tools: ["EVT / DVT", "Oscilloscope", "Thermal IR", "Power Logger"],
    timeline: "2–4 weeks",
    icon: Microscope,
    accent: "from-[#662CF9] to-[#7905C2]",
  },
  {
    id: "dfm-manufacturing",
    serviceOption: "DFM, Compliance & Manufacturing",
    number: "06",
    title: "DFM, Compliance & Production Transfer",
    tagline: "Turn lab wins into repeatable, certified factory output.",
    description:
      "Scaling from 10 prototypes to 10,000+ units requires rigorous supply-chain hygiene, EMC hardening, and automated test tooling. We guide your product cleanly through pilot runs and factory sign-off.",
    deliverables: [
      "BOM lifecycle audit, cost-down & second-source alternates",
      "FCC / CE / RoHS / UL pre-compliance hardening reviews",
      "Factory pogo-pin test jigs & automated flashing software",
      "Contract manufacturer (CM) RFQ support & Golden Samples",
    ],
    tools: ["FCC / CE", "RoHS / REACH", "Test Jigs", "PVT → MP"],
    timeline: "3–6 weeks",
    icon: Factory,
    accent: "from-[#7905C2] to-[#0264E2]",
  },
];

const ENGAGEMENTS = [
  {
    name: "Fixed-Scope Sprint",
    subtitle: "Ideal for schematic reviews, PCB revisions & enclosures",
    points: [
      "Defined deliverables & milestone dates",
      "Upfront fixed engineering quote",
      "Weekly review checkpoints",
      "Complete native file delivery",
    ],
    highlighted: false,
  },
  {
    name: "Turnkey Product Build",
    subtitle: "End-to-end hardware from concept to pilot production",
    points: [
      "Integrated EE, Firmware, CAD & DFM pod",
      "EVT, DVT & PVT readiness gates",
      "Prototype fab & bring-up management",
      "CM transfer & production test jigs",
    ],
    highlighted: true,
  },
  {
    name: "Embedded Engineering Pod",
    subtitle: "Ongoing monthly capacity alongside internal teams",
    points: [
      "Dedicated senior hardware engineers",
      "Flexible backlog across boards & FW",
      "Rapid sustaining & cost-down cycles",
      "Direct Slack / issue-tracker integration",
    ],
    highlighted: false,
  },
];

const FAQS = [
  {
    q: "Do we retain 100% ownership of the designs and source files?",
    a: "Yes. Every schematic, PCB project, BOM, Gerber, STEP enclosure assembly, firmware repository, and test utility belongs exclusively to your organization upon milestone completion.",
  },
  {
    q: "Can you sign a mutual NDA before we share our concept?",
    a: "Absolutely. Most engagements begin with a straightforward mutual NDA prior to reviewing block diagrams, target specs, or existing Altium/KiCad repositories.",
  },
  {
    q: "Can Involtrix take over or fix an existing hardware design?",
    a: "Yes. We frequently run Hardware Audits & Rescue sprints—diagnosing EMI/RF failures, power noise, thermal issues, or obsolete silicon—and producing a hardened revision ready for manufacturing.",
  },
  {
    q: "How quickly can we get an initial project estimate?",
    a: "Once you submit your brief via the Contact page, a senior hardware engineer responds within 1 business day to clarify constraints and share a structured scope, timeline, and estimate.",
  },
];

export function ServicesClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-spectrum-wash pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-lines opacity-35 lg:opacity-55 lg:[mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <SectionBadge label="Hardware Engineering Services" icon={ShieldCheck} />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#031430] sm:text-5xl"
            >
              Everything required to take hardware{" "}
              <span className="text-brand-gradient">from spec to shelf.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-base leading-relaxed text-[#475871] sm:text-lg"
            >
              Engage Involtrix for a single specialized discipline—or combine
              PCB layout, firmware, IoT RF, mechanical CAD, and production
              transfer under one accountable engineering roof.
            </motion.p>

            {/* Quick anchor pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap justify-center gap-2"
            >
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full border border-[#dce7f6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3a4a63] shadow-2xs transition hover:border-[#00AFFF] hover:text-[#0264E2]"
                >
                  {s.number} · {s.title.split(" & ")[0]}
                </a>
              ))}
              <a
                href="#digital-solutions-saravanan"
                className="rounded-full bg-brand-gradient px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                Digital Solutions by Saravanan
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Services Matrix */}
      <section className="border-t border-[#e8eff8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={0.04}>
              <article
                id={service.id}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#e2eaf5] bg-white shadow-card-soft transition hover:border-[#00AFFF]/40 hover:shadow-card-hover"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${service.accent}`} />
                <div
                  className={`grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center ${
                    idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Narrative column */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-white shadow-sm`}
                      >
                        <service.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0264E2]">
                          Discipline {service.number} · Typical {service.timeline}
                        </p>
                        <h2 className="font-display text-2xl font-bold text-[#031430]">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 font-display text-base font-medium text-[#0f2547]">
                      {service.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#516178]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#e2eaf5] bg-[#f7faff] px-3 py-1 font-mono text-[11px] font-medium text-[#3a4a63]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.serviceOption)}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-[#d6e3f5] bg-white px-5 py-2.5 text-xs font-semibold text-[#0264E2] transition hover:border-transparent hover:bg-brand-gradient hover:text-white hover:shadow-brand-glow"
                      >
                        Request quote for {service.serviceOption}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Deliverables panel */}
                  <div className="rounded-2xl border border-[#e8eff8] bg-[#f8fbff] p-6 lg:col-span-5">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#031430]">
                      Key Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-sm text-[#3a4a63]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00AFFF]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Personal Services – Saravanan A. */}
      <SaravananServicesSection />

      {/* Engagement Models */}
      <section className="border-t border-[#eef3fa] bg-[#fafcff] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionBadge label="Engagement Models" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              Flexible collaboration built around milestones.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENTS.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 0.07}>
                <div
                  className={`flex h-full flex-col rounded-3xl p-8 transition ${
                    tier.highlighted
                      ? "relative border-2 border-transparent bg-white shadow-[0_24px_60px_-24px_rgba(2,100,226,0.28)] ring-2 ring-[#0264E2]/30"
                      : "border border-[#e2eaf5] bg-white shadow-card-soft"
                  }`}
                >
                  {tier.highlighted && (
                    <span className="mb-4 inline-flex w-fit rounded-full bg-brand-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold text-[#031430]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#516178]">{tier.subtitle}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-[#edf2f9] pt-6">
                    {tier.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#3a4a63]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0264E2]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                      tier.highlighted
                        ? "bg-brand-gradient text-white shadow-brand-glow hover:brightness-105"
                        : "border border-[#d8e3f2] bg-white text-[#031430] hover:border-[#00AFFF] hover:text-[#0264E2]"
                    }`}
                  >
                    Discuss Scope
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="text-center">
            <SectionBadge label="Technical FAQ" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430]">
              Common questions from hardware teams.
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[#e2eaf5] bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-semibold text-[#031430]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0264E2] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#f0f4fa] px-6 pb-5 pt-4 text-sm leading-relaxed text-[#516178]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
