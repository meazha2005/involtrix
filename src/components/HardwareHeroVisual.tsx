"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Layers, Radio, ShieldCheck, Zap } from "lucide-react";

type LayerId = "all" | "pcb" | "rf" | "power" | "thermal";

interface StackLayerSpec {
  id: LayerId;
  label: string;
  title: string;
  spec: string;
  metric: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LAYERS: StackLayerSpec[] = [
  {
    id: "all",
    label: "All Layers",
    title: "Integrated Hardware Stack",
    spec: "8-Layer HDI · IP67 CNC Shell · RTOS",
    metric: "±0.02 mm",
    accent: "from-[#06F2FF] via-[#0264E2] to-[#7905C2]",
    icon: Layers,
  },
  {
    id: "pcb",
    label: "PCB Core",
    title: "High-Speed Multi-Layer PCB",
    spec: "Impedance-matched 50 Ω / 90 Ω diff pairs",
    metric: "8L · ENIG",
    accent: "from-[#06F2FF] to-[#00AFFF]",
    icon: Cpu,
  },
  {
    id: "rf",
    label: "RF & MCU",
    title: "Dual-Core SoC & Wireless Front-End",
    spec: "BLE 5.4 · Wi-Fi 6 · Sub-GHz · Secure Boot",
    metric: "2.4 / 5 GHz",
    accent: "from-[#00AFFF] to-[#0264E2]",
    icon: Radio,
  },
  {
    id: "power",
    label: "Power",
    title: "Ultra-Clean Power Distribution",
    spec: "Multi-rail Buck/LDO · TVS · ESD IEC 61000",
    metric: "94% Eff.",
    accent: "from-[#0264E2] to-[#662CF9]",
    icon: Zap,
  },
  {
    id: "thermal",
    label: "Enclosure",
    title: "CNC Anodized Thermal Chassis",
    spec: "6061-T6 aluminum · Silicone gasket · EMI cage",
    metric: "IP67 Rated",
    accent: "from-[#662CF9] to-[#7905C2]",
    icon: ShieldCheck,
  },
];

export function HardwareHeroVisual() {
  const [activeLayer, setActiveLayer] = useState<LayerId>("all");
  const [animateSignals, setAnimateSignals] = useState(false);
  const current = LAYERS.find((l) => l.id === activeLayer) ?? LAYERS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setAnimateSignals(finePointer && !reduced && window.innerWidth >= 1024);
  }, []);

  const layerOffset = (target: Exclude<LayerId, "all">, baseY: number) => {
    if (activeLayer === "all") return baseY;
    if (activeLayer === target) return baseY - 10;
    const order: Record<string, number> = {
      thermal: 0,
      rf: 1,
      pcb: 2,
      power: 3,
    };
    return order[target] < order[activeLayer] ? baseY - 26 : baseY + 26;
  };

  const layerOpacity = (target: Exclude<LayerId, "all">) =>
    activeLayer === "all" || activeLayer === target ? 1 : 0.28;

  return (
    <div className="relative mx-auto w-full max-w-[min(100%,540px)]">
      {/* Soft ambient spectrum halo behind visual (pure radial gradient, zero CSS blur cost) */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[44px] bg-[radial-gradient(circle_at_25%_25%,rgba(6,242,255,0.14),transparent_60%),radial-gradient(circle_at_78%_75%,rgba(121,5,194,0.12),transparent_62%)] sm:-inset-6"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[22px] border border-[#dfe8f6] bg-white p-3.5 shadow-[0_24px_56px_-32px_rgba(3,20,48,0.2)] sm:rounded-[28px] sm:p-5">
        {/* Top instrument strip */}
        <div className="mb-2.5 flex items-center justify-between gap-2 sm:mb-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#06F2FF] shadow-[0_0_8px_rgba(6,242,255,0.9)] sm:h-2.5 sm:w-2.5" />
            <span className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#3a4a63] sm:text-[11px]">
              IVX-NODE · REV 4.2
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-[#dce8f8] bg-[#f7faff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0264E2] sm:py-1">
            {current.metric}
          </span>
        </div>

        {/* Interactive Isometric SVG Hardware Stack */}
        <div className="relative h-[clamp(185px,33svh,290px)] w-full rounded-xl border border-[#edf2f9] bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f9ff_100%)] sm:h-[clamp(240px,38svh,320px)] sm:rounded-2xl lg:h-[clamp(220px,41svh,365px)]">
          {/* Subtle coordinate grid */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl opacity-60 bg-pcb-grid sm:rounded-2xl"
            aria-hidden="true"
          />

          <svg
            viewBox="0 -8 500 416"
            preserveAspectRatio="xMidYMid meet"
            className="relative z-10 h-full w-full"
            role="img"
            aria-label="Interactive isometric multi-layer hardware architecture diagram"
          >
            <defs>
              <linearGradient id="ivx-grad-cyan-violet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06F2FF" />
                <stop offset="30%" stopColor="#00AFFF" />
                <stop offset="60%" stopColor="#0264E2" />
                <stop offset="85%" stopColor="#662CF9" />
                <stop offset="100%" stopColor="#7905C2" />
              </linearGradient>
              <linearGradient id="ivx-plate-white" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#EEF4FC" />
              </linearGradient>
              <linearGradient id="ivx-plate-navy" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0A224A" />
                <stop offset="100%" stopColor="#031430" />
              </linearGradient>
              <linearGradient id="ivx-plate-power" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5F3FF" />
                <stop offset="100%" stopColor="#E6EEFF" />
              </linearGradient>
              <linearGradient id="ivx-shell-top" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#EBF2FA" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            {/* Outer hexagonal orbital guide (echoing the Involtrix emblem) */}
            <polygon
              points="250,24 414,118 414,282 250,376 86,282 86,118"
              fill="none"
              stroke="url(#ivx-grad-cyan-violet)"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            {[
              [250, 24, "#00AFFF"],
              [414, 118, "#0264E2"],
              [414, 282, "#7905C2"],
              [250, 376, "#662CF9"],
              [86, 282, "#0264E2"],
              [86, 118, "#06F2FF"],
            ].map(([cx, cy, fill], i) => (
              <g key={i}>
                <circle
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="4.5"
                  fill="#ffffff"
                  stroke={String(fill)}
                  strokeWidth="2.2"
                />
                <circle
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="1.6"
                  fill={String(fill)}
                />
              </g>
            ))}

            {/* Layer 4 (Bottom): Power Distribution & Thermal Base */}
            <motion.g
              animate={{
                y: layerOffset("power", 46),
                opacity: layerOpacity("power"),
              }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              onClick={() => setActiveLayer("power")}
              className="cursor-pointer will-change-transform"
            >
              <polygon
                points="250,174 386,240 250,308 114,240"
                fill="#031430"
                fillOpacity="0.065"
              />
              <polygon
                points="250,152 384,218 250,284 116,218"
                fill="url(#ivx-plate-power)"
                stroke="#662CF9"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <polygon
                points="116,218 250,284 250,298 116,232"
                fill="#D7DDF8"
              />
              <polygon
                points="250,284 384,218 384,232 250,298"
                fill="#C4CBF0"
              />
              {/* Power inductor & copper planes */}
              <polygon
                points="210,195 250,175 292,195 250,216"
                fill="#662CF9"
                fillOpacity="0.14"
                stroke="#662CF9"
                strokeWidth="1"
              />
              <line x1="168" y1="218" x2="220" y2="244" stroke="#662CF9" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.6" />
              <line x1="278" y1="244" x2="332" y2="218" stroke="#7905C2" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.6" />
              <rect x="285" y="198" width="22" height="14" rx="2" transform="skewY(26) translate(-96, -5)" fill="#031430" fillOpacity="0.82" />
            </motion.g>

            {/* Layer 3: 8-Layer High-Speed PCB Core */}
            <motion.g
              animate={{
                y: layerOffset("pcb", 2),
                opacity: layerOpacity("pcb"),
              }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              onClick={() => setActiveLayer("pcb")}
              className="cursor-pointer will-change-transform"
            >
              <polygon
                points="250,156 382,222 250,288 118,222"
                fill="#031430"
                fillOpacity="0.07"
              />
              <polygon
                points="250,136 384,202 250,268 116,202"
                fill="url(#ivx-plate-navy)"
                stroke="url(#ivx-grad-cyan-violet)"
                strokeWidth="1.8"
              />
              <polygon
                points="116,202 250,268 250,280 116,214"
                fill="#020D22"
              />
              <polygon
                points="250,268 384,202 384,214 250,280"
                fill="#061D44"
              />

              {/* Copper high-speed differential routing traces */}
              <path
                d="M150,202 L202,176 L248,199 L298,175 L350,202"
                fill="none"
                stroke="#06F2FF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <path
                d="M168,214 L218,238 L250,222 L288,240 L334,216"
                fill="none"
                stroke="#00AFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeOpacity="0.78"
              />
              <path
                d="M198,186 L250,160 L314,192"
                fill="none"
                stroke="#662CF9"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />

              {/* Animated signal packets (desktop fine-pointer only; zero idle repaint on mobile/tablet) */}
              {animateSignals ? (
                <>
                  <g>
                    <circle r="6" fill="#06F2FF" fillOpacity="0.24" />
                    <circle r="3" fill="#06F2FF" />
                    <animateMotion
                      dur="3.4s"
                      repeatCount="indefinite"
                      path="M150,202 L202,176 L248,199 L298,175 L350,202"
                    />
                  </g>
                  <g>
                    <circle r="5.5" fill="#00AFFF" fillOpacity="0.24" />
                    <circle r="2.8" fill="#00AFFF" />
                    <animateMotion
                      dur="4.1s"
                      repeatCount="indefinite"
                      path="M334,216 L288,240 L250,222 L218,238 L168,214"
                    />
                  </g>
                </>
              ) : (
                <>
                  <circle cx="248" cy="199" r="5" fill="#06F2FF" fillOpacity="0.25" />
                  <circle cx="248" cy="199" r="2.5" fill="#06F2FF" />
                  <circle cx="288" cy="240" r="4.5" fill="#00AFFF" fillOpacity="0.25" />
                  <circle cx="288" cy="240" r="2.3" fill="#00AFFF" />
                </>
              )}

              {/* Gold ENIG edge pads */}
              {[0, 1, 2, 3, 4].map((idx) => (
                <circle
                  key={`pad-l-${idx}`}
                  cx={146 + idx * 20}
                  cy={214 + idx * 9.8}
                  r="2.1"
                  fill="#06F2FF"
                  fillOpacity="0.85"
                />
              ))}
              {[0, 1, 2, 3, 4].map((idx) => (
                <circle
                  key={`pad-r-${idx}`}
                  cx={274 + idx * 20}
                  cy={253 - idx * 9.8}
                  r="2.1"
                  fill="#8B5CF6"
                  fillOpacity="0.9"
                />
              ))}

              {/* Center SoC Die Package */}
              <polygon
                points="250,174 294,196 250,218 206,196"
                fill="#0D2C5D"
                stroke="#06F2FF"
                strokeWidth="1.2"
              />
              <polygon
                points="250,182 280,197 250,212 220,197"
                fill="url(#ivx-grad-cyan-violet)"
                fillOpacity="0.32"
                stroke="#ffffff"
                strokeOpacity="0.4"
                strokeWidth="0.8"
              />
            </motion.g>

            {/* Layer 2: RF Shield & Compute Interconnect */}
            <motion.g
              animate={{
                y: layerOffset("rf", -40),
                opacity: layerOpacity("rf"),
              }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              onClick={() => setActiveLayer("rf")}
              className="cursor-pointer will-change-transform"
            >
              <polygon
                points="250,148 372,210 250,272 128,210"
                fill="#031430"
                fillOpacity="0.06"
              />
              <polygon
                points="250,132 374,194 250,256 126,194"
                fill="url(#ivx-plate-white)"
                fillOpacity="0.92"
                stroke="#00AFFF"
                strokeOpacity="0.7"
                strokeWidth="1.4"
              />
              {/* Metallic RF shield can */}
              <polygon
                points="250,152 316,184 250,216 184,184"
                fill="#F0F5FC"
                stroke="#0264E2"
                strokeWidth="1.1"
              />
              <polygon
                points="184,184 250,216 250,224 184,192"
                fill="#D4E1F4"
              />
              <polygon
                points="250,216 316,184 316,192 250,224"
                fill="#BCCDE8"
              />
              {/* Concentric wireless antenna rings */}
              <ellipse
                cx="250"
                cy="184"
                rx="22"
                ry="11"
                fill="none"
                stroke="#00AFFF"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <ellipse
                cx="250"
                cy="184"
                rx="10"
                ry="5"
                fill="url(#ivx-grad-cyan-violet)"
              />
              <circle cx="326" cy="202" r="3" fill="#06F2FF" />
              <circle cx="174" cy="202" r="3" fill="#0264E2" />
            </motion.g>

            {/* Layer 1 (Top): CNC Anodized Glass-Aluminum Enclosure */}
            <motion.g
              animate={{
                y: layerOffset("thermal", -80),
                opacity: layerOpacity("thermal"),
              }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              onClick={() => setActiveLayer("thermal")}
              className="cursor-pointer will-change-transform"
            >
              <polygon
                points="250,142 376,206 250,270 124,206"
                fill="#031430"
                fillOpacity="0.06"
              />
              <polygon
                points="250,126 378,190 250,254 122,190"
                fill="url(#ivx-shell-top)"
                stroke="url(#ivx-grad-cyan-violet)"
                strokeWidth="1.6"
              />
              <polygon
                points="122,190 250,254 250,262 122,198"
                fill="#DDE7F4"
                fillOpacity="0.92"
              />
              <polygon
                points="250,254 378,190 378,198 250,262"
                fill="#CBD9EE"
                fillOpacity="0.92"
              />
              {/* Precision chamfer bevel inner frame */}
              <polygon
                points="250,142 350,190 250,238 150,190"
                fill="none"
                stroke="#031430"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
              {/* Center optical logo lens window */}
              <polygon
                points="250,164 294,186 250,208 206,186"
                fill="url(#ivx-grad-cyan-violet)"
                fillOpacity="0.12"
                stroke="url(#ivx-grad-cyan-violet)"
                strokeWidth="1.3"
              />
              {/* Micro-machined status LED strip */}
              <line
                x1="234"
                y1="224"
                x2="266"
                y2="224"
                stroke="url(#ivx-grad-cyan-violet)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-pulse-trace"
              />
              {/* Corner CNC hex fastener dots */}
              {[
                [250, 136],
                [362, 190],
                [250, 244],
                [138, 190],
              ].map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="2.4"
                  fill="#ffffff"
                  stroke="#031430"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))}
            </motion.g>
          </svg>
        </div>

        {/* Active Layer Detail Caption */}
        <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#e7eef8] bg-[#f8fbff] px-3 py-2.5 sm:mt-3.5 sm:rounded-2xl sm:px-4 sm:py-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex min-w-0 items-center gap-2.5 sm:gap-3"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${current.accent} text-white shadow-sm sm:h-9 sm:w-9 sm:rounded-xl`}
              >
                <current.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[13px] font-semibold text-[#031430] sm:text-sm">
                  {current.title}
                </p>
                <p className="truncate text-[11px] text-[#516178] sm:text-xs">{current.spec}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Layer Switcher Pills */}
        <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">
          {LAYERS.map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveLayer(layer.id)}
                className={`relative rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition sm:px-3 sm:py-1.5 sm:text-[11px] ${
                  active
                    ? "text-white"
                    : "border border-[#e2eaf5] bg-white text-[#516178] hover:border-[#00AFFF]/50 hover:text-[#0264E2]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-layer-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${layer.accent}`}
                  />
                )}
                <span className="relative z-10">{layer.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
