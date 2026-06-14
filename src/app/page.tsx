import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/ui/PageLoader";
import { Hero } from "@/components/sections/Hero";
import { Collections } from "@/components/sections/Collections";
import { StoneFinder } from "@/components/sections/StoneFinder";
import { Craft } from "@/components/sections/Craft";
import { Bespoke } from "@/components/sections/Bespoke";
import { Testimonials } from "@/components/sections/Testimonials";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <StoneFinder />
        <Craft />
        <Bespoke />
        <Testimonials />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
