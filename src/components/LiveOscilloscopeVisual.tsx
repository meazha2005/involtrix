"use client";

import { motion } from "framer-motion";

export function LiveOscilloscopeVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#e2eaf5] bg-white p-6 shadow-card-soft">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00AFFF] shadow-[0_0_8px_#06F2FF]" />
          <span className="font-mono text-xs font-semibold text-[#031430]">
            SIGNAL INTEGRITY BENCH · 400 MHz
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#0264E2]">
            <span className="h-2 w-2 rounded-full bg-[#00AFFF]" /> CH1: 3.3V CLK
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#662CF9]">
            <span className="h-2 w-2 rounded-full bg-[#662CF9]" /> CH2: RF ENV
          </span>
        </div>
      </div>

      <div className="relative rounded-2xl border border-[#edf2f9] bg-[#fafcff] p-2">
        <svg
          viewBox="0 0 600 220"
          className="h-auto w-full"
          role="img"
          aria-label="Dual channel signal integrity oscilloscope waveform"
        >
          <defs>
            <linearGradient id="osc-ch1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06F2FF" />
              <stop offset="50%" stopColor="#00AFFF" />
              <stop offset="100%" stopColor="#0264E2" />
            </linearGradient>
            <linearGradient id="osc-ch2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0264E2" />
              <stop offset="55%" stopColor="#662CF9" />
              <stop offset="100%" stopColor="#7905C2" />
            </linearGradient>
            <linearGradient id="osc-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00AFFF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#00AFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[40, 80, 120, 160, 200].map((y) => (
            <line
              key={`h-${y}`}
              x1="0"
              y1={y}
              x2="600"
              y2={y}
              stroke="#dbe6f5"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}
          {[75, 150, 225, 300, 375, 450, 525].map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="220"
              stroke="#dbe6f5"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          {/* CH1 Square-ish clean clock waveform with subtle fill */}
          <motion.path
            d="M0,130 L40,130 L44,62 L105,62 L109,130 L170,130 L174,62 L235,62 L239,130 L300,130 L304,62 L365,62 L369,130 L430,130 L434,62 L495,62 L499,130 L560,130 L564,62 L600,62 L600,130 L0,130 Z"
            fill="url(#osc-fill)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9 }}
          />
          <motion.path
            d="M0,130 L40,130 L44,62 L105,62 L109,130 L170,130 L174,62 L235,62 L239,130 L300,130 L304,62 L365,62 L369,130 L430,130 L434,62 L495,62 L499,130 L560,130 L564,62 L600,62"
            fill="none"
            stroke="url(#osc-ch1)"
            strokeWidth="2.6"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />

          {/* CH2 Smooth RF carrier envelope */}
          <motion.path
            d="M0,165 C45,165 65,100 110,115 C155,130 175,180 220,160 C265,140 285,88 330,108 C375,128 395,184 440,162 C485,140 505,94 550,118 C575,131 588,150 600,152"
            fill="none"
            stroke="url(#osc-ch2)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.6, delay: 0.2, ease: "easeInOut" }}
          />

          {/* Measurement markers */}
          <circle cx="174" cy="62" r="4" fill="#ffffff" stroke="#00AFFF" strokeWidth="2.2" />
          <circle cx="330" cy="108" r="4" fill="#ffffff" stroke="#662CF9" strokeWidth="2.2" />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: "Rise Time", val: "1.4 ns", color: "text-[#0264E2]" },
          { label: "Jitter RMS", val: "18 ps", color: "text-[#662CF9]" },
          { label: "EMI Margin", val: "-7.2 dB", color: "text-[#031430]" },
        ].map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-[#ebf1f9] bg-[#f8fbff] px-3 py-2.5 text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
              {m.label}
            </p>
            <p className={`mt-0.5 font-display text-sm font-bold ${m.color}`}>
              {m.val}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
