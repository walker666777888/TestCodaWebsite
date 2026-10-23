import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ServicePage } from "@/components/ServicePage";
import { breadcrumbJsonLd, faqJsonLd, serviceFor, serviceJsonLd, services } from "@/lib/seo";
import { lines, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sv = serviceFor(slug);
  if (!sv) return {};
  const path = `/services/${sv.slug}`;
  return {
    title: { absolute: sv.metaTitle },
    description: sv.metaDescription,
    keywords: sv.keywords,
    alternates: { canonical: path },
    openGraph: { title: sv.metaTitle, description: sv.metaDescription, url: path, siteName: site.name, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: sv.metaTitle, description: sv.metaDescription, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sv = serviceFor(slug);
  if (!sv) notFound();
  const line = lines.find((l) => l.id === sv.line)!;
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(sv),
          faqJsonLd(sv.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/#lines" },
            { name: line.name, path: `/services/${sv.slug}` },
          ]),
        ]}
      />
      <ServicePage service={sv} />
    </>
  );
}
