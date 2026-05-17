import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import CinematicSection from '../sections/CinematicSection';
import PrecisionSection from '../sections/PrecisionSection';
import ProductsSection from '../sections/ProductsSection';
import WhyUsSection from '../sections/WhyUsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <CinematicSection />
      <PrecisionSection />
      <ProductsSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
