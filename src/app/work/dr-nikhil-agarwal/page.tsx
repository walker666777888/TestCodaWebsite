import type { Metadata } from "next";
import { NikhilStudy } from "@/components/case-study/NikhilStudy";
import { nikhil } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: `${nikhil.name} case study · CODA`,
  description: nikhil.summary,
  openGraph: {
    title: `${nikhil.name} · a CODA case study`,
    description: nikhil.tagline,
    images: [{ url: nikhil.shots.hero.src, width: nikhil.shots.hero.w, height: nikhil.shots.hero.h }],
  },
};

export default function NikhilPage() {
  return <NikhilStudy />;
}
