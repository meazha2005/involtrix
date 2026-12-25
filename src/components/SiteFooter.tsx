import Link from "next/link";
import { ArrowUpRight, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#e2eaf5] bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <BrandMark size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#516178]">
              Full-stack hardware engineering agency turning ambitious product
              ideas into production-ready electronics, embedded firmware,
              connected IoT systems, and precision enclosures.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e0ebfa] bg-[#f7faff] px-3.5 py-1.5 text-xs font-medium text-[#0264E2]">
              <span className="h-2 w-2 rounded-full bg-[#06F2FF] shadow-[0_0_8px_#06F2FF]" />
              Accepting Q1 / Q2 Hardware Programs
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#031430]">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#516178]">
                <li>
                  <Link href="/" className="transition hover:text-[#0264E2]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition hover:text-[#0264E2]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition hover:text-[#0264E2]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-[#0264E2]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#031430]">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#516178]">
                <li>
                  <Link
                    href="/services#pcb-design"
                    className="transition hover:text-[#0264E2]"
                  >
                    PCB Design &amp; Layout
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#embedded-firmware"
                    className="transition hover:text-[#0264E2]"
                  >
                    Embedded Firmware
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#iot-systems"
                    className="transition hover:text-[#0264E2]"
                  >
                    IoT Engineering
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#enclosure-cad"
                    className="transition hover:text-[#0264E2]"
                  >
                    Enclosure &amp; CAD
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#031430]">
                Portal
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#516178]">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 transition hover:text-[#0264E2]"
                  >
                    Submit Enquiry
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#031430]">
              Engineering Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#516178]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00AFFF]" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition hover:text-[#0264E2]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0264E2]" />
                <span className="flex flex-wrap gap-x-2 gap-y-0.5">
                  {BRAND.phones.map((num, idx) => (
                    <span key={num} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:${num}`}
                        className="tabular-nums transition hover:text-[#0264E2]"
                      >
                        {num}
                      </a>
                      {idx < BRAND.phones.length - 1 && (
                        <span className="text-[#cbd5e1]">/</span>
                      )}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#662CF9]" />
                <span>{BRAND.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7905C2]" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#e9eff8] pt-6 text-xs text-[#64748b] sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-[#7c8da6]">
            IPC-A-610 · DFM/DFA · EMBEDDED &amp; RF SYSTEMS
          </p>
        </div>
      </div>

      {/* Signature logo spectrum bottom edge */}
      <div className="h-1 w-full bg-brand-gradient-h" aria-hidden="true" />
    </footer>
  );
}
