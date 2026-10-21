import type { Metadata } from "next";
import { StickAroundStudy } from "@/components/case-study/StickAroundStudy";
import { stickaround } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${stickaround.name} case study · CODA`,
  description: stickaround.summary,
  openGraph: {
    title: `${stickaround.name} · a CODA case study`,
    description: stickaround.tagline,
    images: [{ url: stickaround.shots.logo.src, width: stickaround.shots.logo.w, height: stickaround.shots.logo.h }],
  },
};

export default function StickAroundPage() {
  return <StickAroundStudy />;
}
