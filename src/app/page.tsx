import { Contact } from "@/components/krinova/contact";
import { Header } from "@/components/krinova/header";
import { SoundDock } from "@/components/krinova/sound-dock";
import { Experience, Footer, Hero, Testimonials } from "@/components/krinova/sections";
import { Intro } from "@/components/krinova/intro";
import { introScript } from "@/components/krinova/intro-script";
import { ScrollReveal } from "@/components/krinova/scroll-reveal";
import { Skills } from "@/components/krinova/skills";
import { Work } from "@/components/krinova/work";
import { structuredData } from "@/content/structured-data";

export default function HomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Intro />
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <SoundDock />
      <ScrollReveal />
    </>
  );
}
