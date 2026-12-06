import Header from "../components/Header";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="ambient relative pb-20">
      <Header />
      <main id="top" className="max-w-6xl mx-auto px-6 md:px-8">
        <Hero />
        <Journey />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="max-w-6xl mx-auto px-6 md:px-8 py-8 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-outline">
        <p>© {new Date().getFullYear()} Ceyda Ateşoğlu</p>
        <span className="font-mono text-xs">Türkiye</span>
      </footer>
    </div>
  );
}
