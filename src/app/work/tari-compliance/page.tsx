import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { ComplianceStudy } from "@/components/case-study/ComplianceStudy";
import { compliance } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${compliance.name} case study · CODA`,
  description: compliance.summary,
  alternates: { canonical: "/work/tari-compliance" },
  openGraph: {
    url: "/work/tari-compliance",
    siteName: site.name,
    type: "article",
    title: `${compliance.name} · a CODA case study`,
    description: compliance.tagline,
    images: [{ url: compliance.shots.dashboard.src, width: compliance.shots.dashboard.w, height: compliance.shots.dashboard.h }],
  },
  twitter: { card: "summary_large_image", title: `${compliance.name} · a CODA case study`, description: compliance.tagline },
};

export default function TariCompliancePage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "tari-compliance", name: compliance.name, description: compliance.summary, image: compliance.shots.dashboard.src })} />
      <ComplianceStudy />
    </>
  );
}
