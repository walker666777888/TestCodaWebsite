import type { Metadata } from "next";
import { FloraParkStudy } from "@/components/case-study/FloraParkStudy";
import { florapark } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${florapark.name} case study · CODA`,
  description: florapark.summary,
  openGraph: {
    title: `${florapark.name} · a CODA case study`,
    description: florapark.tagline,
    images: [{ url: florapark.shots.logo.src, width: florapark.shots.logo.w, height: florapark.shots.logo.h }],
  },
};

export default function FloraParkPage() {
  return <FloraParkStudy />;
}
