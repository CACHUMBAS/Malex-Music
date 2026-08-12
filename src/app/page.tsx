import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Authority from "@/components/sections/Authority";
import ClassesHub from "@/components/sections/ClassesHub";
import ValueProposition from "@/components/sections/ValueProposition";
import Methodology from "@/components/sections/Methodology";
import Services from "@/components/sections/Services";
import Story from "@/components/sections/Story";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FinalCTA from "@/components/sections/FinalCTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Authority />
        <ClassesHub />
        <ValueProposition />
        <Methodology />
        <Services />
        <Story />
        <Testimonials />
        <Gallery />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
