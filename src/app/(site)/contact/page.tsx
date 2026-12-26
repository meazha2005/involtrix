import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SectionBadge } from "@/components/SectionBadge";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start your hardware engineering project with Involtrix Technology. Request a quote for PCB layout, embedded firmware, IoT engineering, or enclosure CAD.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-spectrum-wash pb-24 pt-12 sm:pt-16">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-lines opacity-35 lg:opacity-55 lg:[mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <SectionBadge label="Contact Engineering Desk" icon={MessageSquare} />
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#031430] sm:text-5xl">
              Let&apos;s engineer your{" "}
              <span className="text-brand-gradient">next hardware build.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475871]">
              Send us your requirements, target timeline, or existing files
              overview. Every enquiry goes straight to our engineering leads.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Rail */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#e2eaf5] bg-white p-7 shadow-card-soft">
                <h2 className="font-display text-lg font-bold text-[#031430]">
                  Direct Channels
                </h2>
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06F2FF] to-[#00AFFF] text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="text-sm font-semibold text-[#031430] transition hover:text-[#0264E2]"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00AFFF] to-[#0264E2] text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Phone
                      </p>
                      <div className="flex flex-col gap-0.5">
                        {BRAND.phones.map((num) => (
                          <a
                            key={num}
                            href={`tel:${num}`}
                            className="text-sm font-semibold tabular-nums text-[#031430] transition hover:text-[#0264E2]"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0264E2] to-[#662CF9] text-white">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Studio
                      </p>
                      <p className="text-sm font-semibold text-[#031430]">
                        {BRAND.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#662CF9] to-[#7905C2] text-white">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Response Window
                      </p>
                      <p className="text-sm font-semibold text-[#031430]">
                        Within 1 business day · {BRAND.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#e2eaf5] bg-white p-7 shadow-card-soft">
                <h2 className="font-display text-lg font-bold text-[#031430]">
                  What happens next?
                </h2>
                <ol className="mt-4 space-y-3.5 text-sm text-[#475871]">
                  {[
                    "Our engineering lead reviews your technical brief and generates a tracking reference ID.",
                    "If needed, we execute a mutual NDA before reviewing schematics, STEP files, or BOMs.",
                    "You receive a concise milestone roadmap, deliverables matrix, and transparent estimate.",
                  ].map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] font-mono text-[11px] font-bold text-[#0264E2]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#e0ebfa] bg-[#f7faff] px-3.5 py-2.5 text-xs font-medium text-[#0264E2]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#00AFFF]" />
                  Mutual NDA available on every enquiry
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs font-medium text-[#516178]">
                {["Zero Spam Guarantee", "Direct Engineer Review", "Global Shipping Support"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e2eaf5] bg-white px-3 py-1.5"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00AFFF]" />
                      {tag}
                    </span>
                  )
                )}
              </div>
            </Reveal>

            {/* Right Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[540px] animate-pulse rounded-3xl border border-[#e2eaf5] bg-white" />
                }
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
