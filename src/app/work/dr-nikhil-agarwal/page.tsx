import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { NikhilStudy } from "@/components/case-study/NikhilStudy";
import { nikhil } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${nikhil.name} case study · CODA`,
  description: nikhil.summary,
  alternates: { canonical: "/work/dr-nikhil-agarwal" },
  openGraph: {
    url: "/work/dr-nikhil-agarwal",
    siteName: site.name,
    type: "article",
    title: `${nikhil.name} · a CODA case study`,
    description: nikhil.tagline,
    images: [{ url: nikhil.shots.hero.src, width: nikhil.shots.hero.w, height: nikhil.shots.hero.h }],
  },
  twitter: { card: "summary_large_image", title: `${nikhil.name} · a CODA case study`, description: nikhil.tagline },
};

export default function NikhilPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "dr-nikhil-agarwal", name: nikhil.name, description: nikhil.summary, image: nikhil.shots.hero.src })} />
      <NikhilStudy />
    </>
  );
}
