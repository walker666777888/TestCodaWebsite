import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { FolioStudy } from "@/components/case-study/FolioStudy";
import { folio } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${folio.name} case study · CODA`,
  description: folio.summary,
  alternates: { canonical: "/work/folio-os" },
  openGraph: {
    url: "/work/folio-os",
    siteName: site.name,
    type: "article",
    title: `${folio.name} · a CODA case study`,
    description: folio.tagline,
    images: [{ url: folio.shots.directory.src, width: folio.shots.directory.w, height: folio.shots.directory.h }],
  },
  twitter: { card: "summary_large_image", title: `${folio.name} · a CODA case study`, description: folio.tagline },
};

export default function FolioOsPage() {
  return (
    <>
      <JsonLd data={caseStudyJsonLd({ slug: "folio-os", name: folio.name, description: folio.summary, image: folio.shots.directory.src })} />
      <FolioStudy />
    </>
  );
}
