import type { Metadata } from "next";
import { SwastikStudy } from "@/components/case-study/SwastikStudy";
import { swastik } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${swastik.name} case study · CODA`,
  description: swastik.summary,
  openGraph: {
    title: `${swastik.name} · a CODA case study`,
    description: swastik.tagline,
    images: [{ url: swastik.shots.landing.src, width: swastik.shots.landing.w, height: swastik.shots.landing.h }],
  },
};

export default function SwastikPage() {
  return <SwastikStudy />;
}
