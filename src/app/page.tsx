import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { faqJsonLd, homeFaqs, organizationJsonLd } from "@/lib/seo";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Lines } from "@/components/Lines";
import { Work } from "@/components/Work";
import { Clients } from "@/components/Clients";
import { Philosophy } from "@/components/Philosophy";
import { People } from "@/components/People";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Cursor } from "@/components/Cursor";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[...organizationJsonLd(), faqJsonLd(homeFaqs)]} />
      <SmoothScroll />
      <Loader />
      <Nav />
      <ContactModal />
      <main id="main">
        <Hero />
        <Marquee />
        <Lines />
        <Work />
        <Philosophy />
        <People />
        <Clients />
        <Faq faqs={homeFaqs} />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
