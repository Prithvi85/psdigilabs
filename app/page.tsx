import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Website Development, Android Apps & QA Studio in India",
  description:
    "PSDigiLabs is a Kolkata-based digital product engineering studio in India building custom Next.js websites, native Kotlin Android apps, automated QA suites, and workflow automation.",
  path: "/",
});

export default function Home() { return <HomePage />; }