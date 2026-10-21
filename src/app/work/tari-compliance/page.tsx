import type { Metadata } from "next";
import { ComplianceStudy } from "@/components/case-study/ComplianceStudy";
import { compliance } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${compliance.name} case study · CODA`,
  description: compliance.summary,
  openGraph: {
    title: `${compliance.name} · a CODA case study`,
    description: compliance.tagline,
    images: [{ url: compliance.shots.dashboard.src, width: compliance.shots.dashboard.w, height: compliance.shots.dashboard.h }],
  },
};

export default function TariCompliancePage() {
  return <ComplianceStudy />;
}
