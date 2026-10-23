import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { tari } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${tari.name} case study · CODA`,
  description: tari.summary,
  alternates: { canonical: "/work/tari-ethics" },
  openGraph: {
    url: "/work/tari-ethics",
    siteName: site.name,
    type: "article",
    title: `${tari.name} · a CODA case study`,
    description: tari.tagline,
    images: [{ url: tari.shots.dashboard.src, width: tari.shots.dashboard.w, height: tari.shots.dashboard.h }],
  },
  twitter: { card: "summary_large_image", title: `${tari.name} · a CODA case study`, description: tari.tagline },
};

export default function TariEthicsPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "tari-ethics", name: tari.name, description: tari.summary, image: tari.shots.dashboard.src })} />
      <CaseStudy />
    </>
  );
}
