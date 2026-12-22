import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Involtrix Technology — Precision Hardware Engineering Agency",
    template: "%s | Involtrix Technology",
  },
  description:
    "Involtrix Technology is a full-stack hardware engineering agency delivering custom PCB design, embedded systems, IoT product engineering, CNC enclosures, prototyping, and manufacturing readiness.",
  keywords: [
    "hardware engineering agency",
    "PCB design",
    "embedded systems",
    "IoT development",
    "firmware engineering",
    "industrial enclosure CAD",
    "prototyping",
    "DFM",
    "Involtrix Technology",
  ],
  openGraph: {
    title: "Involtrix Technology — Precision Hardware Engineering Agency",
    description:
      "From schematic and multi-layer PCB layout to embedded firmware, enclosure CAD, and production readiness.",
    type: "website",
    siteName: "Involtrix Technology",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#031430] antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
