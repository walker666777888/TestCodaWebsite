import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { StickAroundStudy } from "@/components/case-study/StickAroundStudy";
import { stickaround } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${stickaround.name} case study · CODA`,
  description: stickaround.summary,
  alternates: { canonical: "/work/stickaround" },
  openGraph: {
    url: "/work/stickaround",
    siteName: site.name,
    type: "article",
    title: `${stickaround.name} · a CODA case study`,
    description: stickaround.tagline,
    images: [{ url: stickaround.shots.logo.src, width: stickaround.shots.logo.w, height: stickaround.shots.logo.h }],
  },
  twitter: { card: "summary_large_image", title: `${stickaround.name} · a CODA case study`, description: stickaround.tagline },
};

export default function StickAroundPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "stickaround", name: stickaround.name, description: stickaround.summary, image: stickaround.shots.logo.src })} />
      <StickAroundStudy />
    </>
  );
}
