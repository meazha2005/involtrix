"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Settings,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import { BRAND } from "@/lib/constants";
import { Reveal, SectionBadge } from "./Reveal";

const SARAVANAN_PROFILE = TEAM_MEMBERS.find((m) => m.id === "saravanan-a");

const DIGITAL_SERVICES = [
  {
    number: "01",
    title: "Website Development",
    serviceOption: "Website Development",
    icon: Globe,
    accent: "from-[#06F2FF] to-[#00AFFF]",
    items: [
      "Business & Company Websites",
      "Portfolio Websites",
      "E-commerce Websites",
      "Landing Pages",
      "Educational & Institutional Websites",
      "Custom Web Applications",
    ],
  },
  {
    number: "02",
    title: "Full-Stack Development",
    serviceOption: "Full-Stack Development",
    icon: Layers,
    accent: "from-[#00AFFF] to-[#0264E2]",
    items: [
      "Frontend Development",
      "Backend Development",
      "Database Integration",
      "API Development & Integration",
      "Admin Dashboards",
      "Authentication & User Management",
    ],
  },
  {
    number: "03",
    title: "Mobile Application Development",
    serviceOption: "Mobile Application Development",
    icon: Smartphone,
    accent: "from-[#0264E2] to-[#4F46E5]",
    items: [
      "Android Application Development",
      "Business Applications",
      "Custom Mobile Applications",
      "User-Friendly App Interfaces",
    ],
  },
  {
    number: "04",
    title: "E-Commerce Solutions",
    serviceOption: "E-Commerce Solutions",
    icon: ShoppingCart,
    accent: "from-[#3B5BDB] to-[#662CF9]",
    items: [
      "Online Shopping Websites",
      "Product & Category Management",
      "Shopping Cart & Wishlist",
      "Order Management",
      "Payment Gateway Integration",
      "Admin & Seller Dashboards",
    ],
  },
  {
    number: "05",
    title: "Custom Software Development",
    serviceOption: "Custom Software Development",
    icon: Settings,
    accent: "from-[#662CF9] to-[#7905C2]",
    items: [
      "Business Management Systems",
      "Billing & Inventory Management Software",
      "Customer Management Systems",
      "Automation Solutions",
      "Custom Software Based on Business Requirements",
    ],
  },
  {
    number: "06",
    title: "UI/UX Design",
    serviceOption: "UI/UX Design",
    icon: Palette,
    accent: "from-[#7905C2] to-[#0264E2]",
    items: [
      "Modern Website UI Design",
      "Responsive Layouts",
      "Mobile-Friendly Interfaces",
      "User Experience Optimization",
    ],
  },
];

const TECH_STACK = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    category: "Backend",
    icon: Terminal,
    items: ["Node.js", "Python"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["MySQL", "PostgreSQL", "Supabase"],
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
  {
    category: "Design",
    icon: Palette,
    items: ["Figma"],
  },
];

const APPROACH_STEPS = [
  { step: "01", title: "Understanding Client Requirements" },
  { step: "02", title: "Planning & Designing" },
  { step: "03", title: "Development & Implementation" },
  { step: "04", title: "Testing & Quality Assurance" },
  { step: "05", title: "Deployment & Delivery" },
  { step: "06", title: "Maintenance & Support" },
];

export function SaravananServicesSection() {
  const hasLinkedIn = Boolean(SARAVANAN_PROFILE?.linkedinUrl.trim());

  return (
    <section
      id="digital-solutions-saravanan"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#e2eaf5] bg-spectrum-wash py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-lines opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {/* Intro Header + Developer Card */}
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionBadge
                label="Personal Services – Saravanan A."
                icon={Sparkles}
              />
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#031430] sm:text-5xl">
                Digital Solutions by{" "}
                <span className="text-brand-gradient">Saravanan</span>
              </h2>
              <p className="mt-3 font-display text-lg font-medium text-[#0264E2] sm:text-xl">
                Turning Ideas into Powerful Digital Experiences.
              </p>
              <div className="mt-5 max-w-2xl rounded-2xl border border-[#e0ebfa] bg-white/90 p-5 shadow-card-soft backdrop-blur-sm">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                  About My Services
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475871] sm:text-[15px]">
                  I provide professional digital development services, helping
                  individuals, startups, and businesses transform their ideas
                  into fully functional digital products with modern technology,
                  creative design, and user-friendly experiences.
                </p>
              </div>
            </div>

            {/* Developer profile card */}
            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-3xl border border-[#dfe8f6] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(3,20,48,0.2)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-h" />
                <div className="flex items-center gap-4">
                  {SARAVANAN_PROFILE && (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#dce8f8] bg-[#f4f8ff]">
                      <Image
                        src={SARAVANAN_PROFILE.image}
                        alt="Saravanan A. — Full Stack Developer"
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0264E2]">
                      Developer
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#031430]">
                      Saravanan A.
                    </h3>
                    <p className="text-xs font-medium text-[#516178]">
                      Full Stack Developer
                    </p>
                    <p className="text-xs text-[#64748b]">
                      Involtrix Technologies
                    </p>
                  </div>
                  {hasLinkedIn && SARAVANAN_PROFILE ? (
                    <a
                      href={SARAVANAN_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Saravanan A. on LinkedIn"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#dbe7f6] bg-[#f7faff] text-[#0264E2] transition hover:border-transparent hover:bg-brand-gradient hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      role="link"
                      aria-disabled="true"
                      aria-label="Saravanan A. LinkedIn (link coming soon)"
                      title="LinkedIn profile link coming soon"
                      className="inline-flex h-9 w-9 shrink-0 cursor-default items-center justify-center rounded-xl border border-[#e5edf7] bg-[#f8fbff] text-[#94a3b8]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#eef3fa] pt-4 text-xs text-[#475871]">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-2 transition hover:text-[#0264E2]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#00AFFF]" />
                    <span className="truncate">{BRAND.email}</span>
                  </a>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#0264E2]" />
                    <span className="tabular-nums">
                      <a
                        href={`tel:${BRAND.phones[0]}`}
                        className="hover:text-[#0264E2]"
                      >
                        {BRAND.phones[0]}
                      </a>
                      {" / "}
                      <a
                        href={`tel:${BRAND.phones[1]}`}
                        className="hover:text-[#0264E2]"
                      >
                        {BRAND.phones[1]}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#662CF9]" />
                    <span>{BRAND.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Services Offered Grid */}
        <div id="saravanan-offerings" className="mt-14 scroll-mt-24">
          <Reveal className="mb-8">
            <h3 className="font-display text-2xl font-bold text-[#031430] sm:text-3xl">
              Services Offered
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_SERVICES.map((svc, idx) => (
              <Reveal key={svc.title} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e3ebf7] bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFFF]/45 hover:shadow-card-hover">
                  <div
                    className={`h-1 w-full bg-gradient-to-r ${svc.accent}`}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${svc.accent} text-white shadow-sm`}
                      >
                        <svc.icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#94a3b8]">
                        {svc.number}
                      </span>
                    </div>

                    <h4 className="mt-5 font-display text-xl font-bold text-[#031430]">
                      {svc.title}
                    </h4>

                    <ul className="mt-4 flex-1 space-y-2.5">
                      {svc.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#475871]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00AFFF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-[#eef3fa] pt-4">
                      <Link
                        href={`/contact?service=${encodeURIComponent(svc.serviceOption)}`}
                        className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#0264E2] transition hover:text-[#662CF9]"
                      >
                        Enquire about {svc.title}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Technologies & Tools + Development Approach */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Technologies & Tools */}
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-[#e2eaf5] bg-white p-7 shadow-card-soft">
              <h3 className="font-display text-2xl font-bold text-[#031430]">
                Technologies &amp; Tools
              </h3>
              <div className="mt-6 space-y-4">
                {TECH_STACK.map((group) => (
                  <div
                    key={group.category}
                    className="flex flex-col gap-2 rounded-2xl border border-[#edf2f9] bg-[#f8fbff] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#0264E2] ring-1 ring-[#dce8f8]">
                        <group.icon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-sm font-bold text-[#031430]">
                        {group.category}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#dbe7f6] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#3a4a63]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* My Development Approach */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-[#e2eaf5] bg-white p-7 shadow-card-soft">
              <h3 className="font-display text-2xl font-bold text-[#031430]">
                My Development Approach
              </h3>
              <ol className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {APPROACH_STEPS.map((s) => (
                  <li
                    key={s.step}
                    className="flex flex-col justify-between rounded-2xl border border-[#edf2f9] bg-[#f8fbff] p-4 transition hover:border-[#00AFFF]/45 hover:bg-white"
                  >
                    <span className="font-mono text-lg font-bold text-brand-gradient">
                      {s.step}
                    </span>
                    <p className="mt-3 font-display text-sm font-semibold leading-snug text-[#031430]">
                      {s.title}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Call To Action */}
        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[32px] border border-[#dbe7f6] bg-white px-6 py-12 text-center shadow-[0_24px_64px_-32px_rgba(2,100,226,0.22)] sm:px-12 sm:py-16">
            <div className="h-1 inset-x-0 top-0 absolute bg-brand-gradient-h" />
            <div className="pointer-events-none absolute inset-0 bg-pcb-grid opacity-30" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <SectionBadge label="Personal Services – Saravanan A." />
              <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
                Have an Idea? Let&apos;s Build It Together.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4b5c75] sm:text-base">
                Whether you need a professional website, a mobile application,
                or custom business software, I&apos;m ready to turn your vision
                into reality.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact?service=Full-Stack%20Development"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105 active:scale-[0.98]"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent("Digital Solutions Enquiry – Saravanan A.")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f2] bg-white px-6 py-3.5 text-sm font-semibold text-[#031430] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
                >
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
                <a
                  href="#saravanan-offerings"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f2] bg-[#f8fbff] px-6 py-3.5 text-sm font-semibold text-[#0264E2] transition hover:border-[#00AFFF] hover:bg-white"
                >
                  View My Work
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#eef3fa] pt-6 text-xs text-[#516178]">
                <span>
                  <strong className="text-[#031430]">Developer:</strong>{" "}
                  Saravanan A.
                </span>
                <span>
                  <strong className="text-[#031430]">Role:</strong> Full Stack
                  Developer
                </span>
                <span>
                  <strong className="text-[#031430]">Company:</strong> Involtrix
                  Technologies
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
