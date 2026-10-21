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

export default function Home() {
  return (
    <>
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
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
