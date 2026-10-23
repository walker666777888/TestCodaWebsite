import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { SwastikStudy } from "@/components/case-study/SwastikStudy";
import { swastik } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${swastik.name} case study · CODA`,
  description: swastik.summary,
  alternates: { canonical: "/work/swastik-clinic-assistant" },
  openGraph: {
    url: "/work/swastik-clinic-assistant",
    siteName: site.name,
    type: "article",
    title: `${swastik.name} · a CODA case study`,
    description: swastik.tagline,
    images: [{ url: swastik.shots.landing.src, width: swastik.shots.landing.w, height: swastik.shots.landing.h }],
  },
  twitter: { card: "summary_large_image", title: `${swastik.name} · a CODA case study`, description: swastik.tagline },
};

export default function SwastikPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "swastik-clinic-assistant", name: swastik.name, description: swastik.summary, image: swastik.shots.landing.src })} />
      <SwastikStudy />
    </>
  );
}
