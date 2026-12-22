import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Involtrix Technology's multidisciplinary hardware engineering philosophy, R&D lab instrumentation, and operating principles.",
};

export default function AboutPage() {
  return <AboutClient />;
}
