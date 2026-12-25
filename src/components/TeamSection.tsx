"use client";

import Image from "next/image";
import { Linkedin, Users } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import { Reveal, SectionBadge } from "./Reveal";

export function TeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-24 border-t border-[#eef3fa] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionBadge label="Our Leadership & Team" icon={Users} />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#031430] sm:text-4xl">
              The engineers &amp; builders behind{" "}
              <span className="text-brand-gradient">Involtrix Technology.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#516178]">
            Eight specialists uniting hardware architecture, mechanical design,
            R&amp;D, software systems, and growth under one roof in Chennai.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {TEAM_MEMBERS.map((member, idx) => {
            const hasLinkedIn = member.linkedinUrl.trim().length > 0;
            return (
              <Reveal key={member.id} delay={idx * 0.04} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e3ebf7] bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#00AFFF]/45 hover:shadow-card-hover sm:rounded-3xl">
                  {/* Accent hairline */}
                  <div
                    className={`h-1 w-full bg-gradient-to-r ${member.accent}`}
                  />

                  {/* Portrait */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f8ff]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className={`object-cover ${member.objectPosition ?? "object-top"} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>

                  {/* Card details */}
                  <div className="flex flex-1 items-start justify-between gap-2 p-3 sm:gap-3 sm:p-5">
                    <div className="min-w-0">
                      <h3 className="font-display text-[12.5px] font-bold leading-tight tracking-tight text-[#031430] sm:text-base">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-[10.5px] font-medium leading-snug text-[#516178] sm:text-xs">
                        {member.role}
                      </p>
                    </div>

                    {hasLinkedIn ? (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        title={`${member.name} on LinkedIn`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#dbe7f6] bg-[#f7faff] text-[#0264E2] transition hover:border-transparent hover:bg-brand-gradient hover:text-white hover:shadow-sm sm:h-9 sm:w-9 sm:rounded-xl"
                      >
                        <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </a>
                    ) : (
                      <span
                        role="link"
                        data-linkedin-placeholder={member.id}
                        aria-disabled="true"
                        aria-label={`${member.name} LinkedIn (link coming soon)`}
                        title="LinkedIn profile link coming soon"
                        className="inline-flex h-7 w-7 shrink-0 cursor-default items-center justify-center rounded-lg border border-[#e5edf7] bg-[#f8fbff] text-[#94a3b8] transition hover:border-[#cfe0f5] hover:text-[#0264E2] sm:h-9 sm:w-9 sm:rounded-xl"
                      >
                        <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
