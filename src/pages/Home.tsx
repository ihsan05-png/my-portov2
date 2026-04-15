import Hero from "../sections/Hero";
import TechStack from "../sections/TechStack";
import Experience from "../sections/Experience";
import Education from "../sections/Education";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 overflow-hidden">
      <Hero />
      <TechStack />
      <Experience />
      <Education />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
