import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Public_Sans } from "next/font/google";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { tari } from "@/lib/caseStudies";

// TARI's own typefaces, used only where the case study shows its design system
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-public", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: `${tari.name} case study · CODA`,
  description: tari.summary,
  openGraph: {
    title: `${tari.name} · a CODA case study`,
    description: tari.tagline,
    images: [{ url: tari.shots.dashboard.src, width: tari.shots.dashboard.w, height: tari.shots.dashboard.h }],
  },
};

export default function TariEthicsPage() {
  return (
    <div className={`${archivo.variable} ${publicSans.variable} ${jetbrains.variable}`}>
      <CaseStudy />
    </div>
  );
}
