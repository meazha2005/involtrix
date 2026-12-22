import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-spectrum-wash px-5 text-center">
      <BrandMark size="lg" />
      <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0264E2]">
        Error 404 · Signal Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#031430] sm:text-5xl">
        Page off the schematic.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#516178]">
        The route you requested doesn&apos;t exist or has been relocated.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
}
