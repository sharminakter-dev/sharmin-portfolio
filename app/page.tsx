import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PulseDivider from "@/components/PulseDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PulseDivider />
        <About />
        <PulseDivider />
        <Skills />
        <PulseDivider />
        <Education />
        <PulseDivider />
        <Projects />
        <PulseDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
