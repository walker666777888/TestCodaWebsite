import type { Metadata } from "next";
import { FolioStudy } from "@/components/case-study/FolioStudy";
import { folio } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${folio.name} case study · CODA`,
  description: folio.summary,
  openGraph: {
    title: `${folio.name} · a CODA case study`,
    description: folio.tagline,
    images: [{ url: folio.shots.directory.src, width: folio.shots.directory.w, height: folio.shots.directory.h }],
  },
};

export default function FolioOsPage() {
  return <FolioStudy />;
}
