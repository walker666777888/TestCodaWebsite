import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { FloraParkStudy } from "@/components/case-study/FloraParkStudy";
import { florapark } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${florapark.name} case study · CODA`,
  description: florapark.summary,
  alternates: { canonical: "/work/florapark" },
  openGraph: {
    url: "/work/florapark",
    siteName: site.name,
    type: "article",
    title: `${florapark.name} · a CODA case study`,
    description: florapark.tagline,
    images: [{ url: florapark.shots.logo.src, width: florapark.shots.logo.w, height: florapark.shots.logo.h }],
  },
  twitter: { card: "summary_large_image", title: `${florapark.name} · a CODA case study`, description: florapark.tagline },
};

export default function FloraParkPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "florapark", name: florapark.name, description: florapark.summary, image: florapark.shots.logo.src })} />
      <FloraParkStudy />
    </>
  );
}
