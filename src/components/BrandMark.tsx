"use client";

import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandMark({
  href = "/",
  size = "md",
  showSubtitle = true,
  className = "",
}: BrandMarkProps) {
  const iconDims =
    size === "sm" ? 30 : size === "lg" ? 44 : 36;
  const wordSize =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
      ? "text-[23px]"
      : "text-[19px]";
  const subSize =
    size === "sm"
      ? "text-[7px] tracking-[0.3em]"
      : size === "lg"
      ? "text-[9px] tracking-[0.34em]"
      : "text-[8px] tracking-[0.32em]";

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: iconDims, height: iconDims }}
      >
        <Image
          src="/images/involtrix-mark.png"
          alt="Involtrix Technology emblem"
          width={iconDims}
          height={iconDims}
          priority
          className="h-full w-full object-contain lg:drop-shadow-[0_2px_6px_rgba(2,100,226,0.16)]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] text-[#031430] ${wordSize}`}
        >
          IN
          <span className="bg-[linear-gradient(155deg,#06F2FF_0%,#00AFFF_45%,#0264E2_100%)] bg-clip-text text-transparent">
            V
          </span>
          OLTRIX
        </span>
        {showSubtitle && (
          <span className="mt-1 flex items-center gap-1.5">
            <span className="h-[1.5px] w-3 rounded-full bg-gradient-to-r from-[#06F2FF] to-[#0264E2]" />
            <span className={`font-display font-semibold text-[#0f2547]/80 ${subSize}`}>
              TECHNOLOGY
            </span>
            <span className="h-[1.5px] w-3 rounded-full bg-gradient-to-r from-[#0264E2] to-[#7905C2]" />
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;
  return (
    <Link
      href={href}
      className="group inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AFFF]"
      aria-label="Involtrix Technology Home"
    >
      {content}
    </Link>
  );
}
