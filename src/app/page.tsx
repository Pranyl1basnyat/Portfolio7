import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import About from "@/components/About";
import Skills from "@/components/Skills";
import FeaturedProject from "@/components/FeaturedProject";
import Projects from "@/components/Projects";
import Engineering from "@/components/Engineering";
import Experience from "@/components/Experience";
import GitHubSection from "@/components/GitHubSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <Engineering />
        <Experience />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}