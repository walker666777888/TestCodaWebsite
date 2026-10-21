import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { tari } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${tari.name} case study · CODA`,
  description: tari.summary,
  openGraph: {
    title: `${tari.name} · a CODA case study`,
    description: tari.tagline,
    images: [{ url: tari.shots.dashboard.src, width: tari.shots.dashboard.w, height: tari.shots.dashboard.h }],
  },
};

export default function TariEthicsPage() {
  return <CaseStudy />;
}
