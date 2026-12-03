import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { About, Products } from "@/components/sections/AboutProducts";
import { Services, Impact } from "@/components/sections/ServicesImpact";
import { Academy, WhyMakizi } from "@/components/sections/AcademyWhy";
import { Testimonials, Gallery, Blog } from "@/components/sections/Proof";
import { CallToAction, Footer } from "@/components/sections/Footer";

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <Impact />
        <Academy />
        <WhyMakizi />
        <Testimonials />
        <Gallery />
        <Blog />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
