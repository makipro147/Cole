import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionIndicator } from '@/components/layout/SectionIndicator';
import { HeroSection } from '@/components/sections/HeroSection';
import { HistoriaSection } from '@/components/sections/HistoriaSection';
import { PropuestaSection } from '@/components/sections/PropuestaSection';
import { GaleriaSection } from '@/components/sections/GaleriaSection';
import { TestimonialesSection } from '@/components/sections/TestimonialesSection';
import { NivelesSection } from '@/components/sections/NivelesSection';
import { ContactoSection } from '@/components/sections/ContactoSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <SectionIndicator />

      <main>
        <HeroSection />
        <HistoriaSection />
        <PropuestaSection />
        <GaleriaSection />
        <TestimonialesSection />
        <NivelesSection />
        <ContactoSection />
      </main>

      <Footer />
    </>
  );
}
