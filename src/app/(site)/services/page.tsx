import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore PCB design, embedded firmware, IoT product engineering, CNC enclosure CAD, prototyping, and DFM compliance services at Involtrix Technology.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
